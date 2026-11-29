"use strict";(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zl="170";var sp=0,gu=1,rp=2;var Fd=1,$l=2,$n=3,zn=0,Gt=1,Lt=2,Mi=0,Ts=1,Uo=2,xu=3,yu=4,op=5,Gi=100,ap=101,cp=102,lp=103,hp=104,up=200,dp=201,fp=202,pp=203,Pc=204,Ic=205,mp=206,gp=207,xp=208,yp=209,_p=210,vp=211,Mp=212,Ep=213,Sp=214,Lc=0,Dc=1,Nc=2,Cs=3,Uc=4,Oc=5,Bc=6,Fc=7,zd=0,bp=1,Tp=2,Ei=0,wp=1,Ap=2,Rp=3,Cp=4,Pp=5,Ip=6,Jl=7,_u="attached",Lp="detached",Hd=300,Ps=301,Is=302,zc=303,Hc=304,xa=306,$t=1e3,vn=1001,Mr=1002,Ft=1003,jl=1004;var Es=1005;var Yt=1006,mr=1007;var Fn=1008;var ei=1009,kd=1010,Gd=1011,Er=1012,Ql=1013,ti=1014,Nn=1015,Ii=1016,eh=1017,th=1018,Ls=1020,Vd=35902,Wd=1021,Xd=1022,Mn=1023,Yd=1024,qd=1025,ws=1026,Ds=1027,nh=1028,ih=1029,Kd=1030,sh=1031;var rh=1033,Po=33776,Io=33777,Lo=33778,Do=33779,kc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,Yc=37492,qc=37496,Kc=37808,Zc=37809,$c=37810,Jc=37811,jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,No=36492,cl=36494,ll=36495,Zd=36283,hl=36284,ul=36285,dl=36286;var Ns=2300,Us=2301,Za=2302,vu=2400,Mu=2401,Eu=2402,Dp=2500;var $d=0,ya=1,Br=2,Np=3200,Up=3201;var Jd=0,Op=1,_n="",Qe="srgb",jt="srgb-linear",_a="linear",mt="srgb";var as=7680;var Su=519,Bp=512,Fp=513,zp=514,jd=515,Hp=516,kp=517,Gp=518,Vp=519,fl=35044;var bu="300 es",jn=2e3,Oo=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,gr=Math.PI/180,Os=180/Math.PI;function En(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Ot(s,e,t){return Math.max(e,Math.min(t,s))}function oh(s,e){return(s%e+e)%e}function Wp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xp(s,e,t){return s!==e?(t-s)/(e-s):0}function xr(s,e,t){return(1-t)*s+t*e}function Yp(s,e,t,n){return xr(s,e,1-Math.exp(-t*n))}function qp(s,e=1){return e-Math.abs(oh(s,e*2)-e)}function Kp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Zp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $p(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Jp(s,e){return s+Math.random()*(e-s)}function jp(s){return s*(.5-Math.random())}function Qp(s){s!==void 0&&(Tu=s);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(s){return s*gr}function tm(s){return s*Os}function nm(s){return(s&s-1)===0&&s!==0}function im(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ce={DEG2RAD:gr,RAD2DEG:Os,generateUUID:En,clamp:Ot,euclideanModulo:oh,mapLinear:Wp,inverseLerp:Xp,lerp:xr,damp:Yp,pingpong:qp,smoothstep:Kp,smootherstep:Zp,randInt:$p,randFloat:Jp,randFloatSpread:jp,seededRandom:Qp,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:rm,normalize:ft,denormalize:Dn},q=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],S=i[1],E=i[4],y=i[7],P=i[2],T=i[5],b=i[8];return r[0]=o*x+a*S+c*P,r[3]=o*m+a*E+c*T,r[6]=o*g+a*y+c*b,r[1]=l*x+h*S+u*P,r[4]=l*m+h*E+u*T,r[7]=l*g+h*y+u*b,r[2]=d*x+f*S+p*P,r[5]=d*m+f*E+p*T,r[8]=d*g+f*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new $e;function Qd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function om(){let s=Sr("canvas");return s.style.display="block",s}var wu={};function fr(s){s in wu||(wu[s]=!0,console.warn(s))}function am(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rt={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_n?_a:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Au=[.64,.33,.3,.6,.15,.06],Ru=[.2126,.7152,.0722],Cu=[.3127,.329],Pu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[jt]:{primaries:Au,whitePoint:Cu,transfer:_a,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:Ru,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Au,whitePoint:Cu,transfer:mt,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:Ru,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var cs,pl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=Sr("canvas")),cs.width=e.width,cs.height=e.height;let n=cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ja(i[o].image)):r.push(Ja(i[o]))}else r=Ja(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,Vt=class s extends bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vn,i=vn,r=Yt,o=Fn,a=Mn,c=ei,l=s.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=En(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Hd;Vt.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(f+1)/2,P=(g+1)/2,T=(h+d)/4,b=(u+x)/4,v=(p+m)/4;return E>y&&E>P?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=T/n,r=b/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=v/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=b/r,i=v/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==p){let m=1-a,g=c*d+l*f+h*p+u*x,S=g>=0?1:-1,E=1-g*g;if(E>Number.EPSILON){let P=Math.sqrt(E),T=Math.atan2(P,g*S);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let y=a*S;if(c=c*m+d*y,l=l*m+f*y,h=h*m+p*y,u=u*m+x*y,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new C,Lu=new Ct,Sn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),eo.subVectors(this.max,rr),ls.subVectors(e.a,rr),hs.subVectors(e.b,rr),us.subVectors(e.c,rr),pi.subVectors(hs,ls),mi.subVectors(us,hs),Ui.subVectors(ls,us);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ui.z,Ui.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ui.z,0,-Ui.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ui.y,Ui.x,0];return!Qa(t,ls,hs,us,eo)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,ls,hs,us,eo))?!1:(to.crossVectors(pi,mi),t=[to.x,to.y,to.z],Qa(t,ls,hs,us,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new C,new C,new C,new C,new C,new C,new C,new C],Pn=new C,Qr=new Sn,ls=new C,hs=new C,us=new C,pi=new C,mi=new C,Ui=new C,rr=new C,eo=new C,to=new C,Oi=new C;function Qa(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Oi.fromArray(s,r);let a=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dm=new Sn,or=new C,ec=new C,dn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(ec)),this.expandByPoint(or.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new C,tc=new C,no=new C,gi=new C,nc=new C,io=new C,ic=new C,Bs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tc.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(no),a=gi.dot(this.direction),c=-gi.dot(no),l=gi.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(tc).addScaledVector(no,d),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,i,r){nc.subVectors(t,e),io.subVectors(n,e),ic.crossVectors(nc,io);let o=this.direction.dot(ic),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);let c=a*this.direction.dot(io.crossVectors(gi,io));if(c<0)return null;let l=a*this.direction.dot(nc.cross(gi));if(l<0||c+l>o)return null;let h=-a*gi.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,p,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(n,ln),xi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(n,ln)),xi.normalize(),so.crossVectors(ln,xi),i[0]=xi.x,i[4]=so.x,i[8]=ln.x,i[1]=xi.y,i[5]=so.y,i[9]=ln.y,i[2]=xi.z,i[6]=so.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],S=n[3],E=n[7],y=n[11],P=n[15],T=i[0],b=i[4],v=i[8],_=i[12],M=i[1],w=i[5],L=i[9],D=i[13],U=i[2],F=i[6],B=i[10],X=i[14],k=i[3],Q=i[7],ae=i[11],ie=i[15];return r[0]=o*T+a*M+c*U+l*k,r[4]=o*b+a*w+c*F+l*Q,r[8]=o*v+a*L+c*B+l*ae,r[12]=o*_+a*D+c*X+l*ie,r[1]=h*T+u*M+d*U+f*k,r[5]=h*b+u*w+d*F+f*Q,r[9]=h*v+u*L+d*B+f*ae,r[13]=h*_+u*D+d*X+f*ie,r[2]=p*T+x*M+m*U+g*k,r[6]=p*b+x*w+m*F+g*Q,r[10]=p*v+x*L+m*B+g*ae,r[14]=p*_+x*D+m*X+g*ie,r[3]=S*T+E*M+y*U+P*k,r[7]=S*b+E*w+y*F+P*Q,r[11]=S*v+E*L+y*B+P*ae,r[15]=S*_+E*D+y*X+P*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],S=u*m*l-x*d*l+x*c*f-a*m*f-u*c*g+a*d*g,E=p*d*l-h*m*l-p*c*f+o*m*f+h*c*g-o*d*g,y=h*x*l-p*u*l+p*a*f-o*x*f-h*a*g+o*u*g,P=p*u*c-h*x*c-p*a*d+o*x*d+h*a*m-o*u*m,T=t*S+n*E+i*y+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=S*b,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*g-n*d*g)*b,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*g+n*c*g)*b,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*b,e[4]=E*b,e[5]=(h*m*r-p*d*r+p*i*f-t*m*f-h*i*g+t*d*g)*b,e[6]=(p*c*r-o*m*r-p*i*l+t*m*l+o*i*g-t*c*g)*b,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*b,e[8]=y*b,e[9]=(p*u*r-h*x*r-p*n*f+t*x*f+h*n*g-t*u*g)*b,e[10]=(o*x*r-p*a*r+p*n*l-t*x*l-o*n*g+t*a*g)*b,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*b,e[12]=P*b,e[13]=(h*x*i-p*u*i+p*n*d-t*x*d-h*n*m+t*u*m)*b,e[14]=(p*a*i-o*x*i-p*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,S=c*l,E=c*h,y=c*u,P=n.x,T=n.y,b=n.z;return i[0]=(1-(x+g))*P,i[1]=(f+y)*P,i[2]=(p-E)*P,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+g))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(p+E)*b,i[9]=(m-S)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ds.set(i[0],i[1],i[2]).length(),o=ds.set(i[4],i[5],i[6]).length(),a=ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let l=1/r,h=1/o,u=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=jn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(a===jn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Oo)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=jn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,p,x;if(a===jn)p=(o+r)*u,x=-2*u;else if(a===Oo)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ds=new C,In=new He,fm=new C(0,0,0),pm=new C(1,1,1),xi=new C,so=new C,ln=new C,Du=new He,Nu=new Ct,rn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,Uu=new C,fs=new Ct,Yn=new He,ro=new C,ar=new C,gm=new C,xm=new Ct,Ou=new C(1,0,0),Bu=new C(0,1,0),Fu=new C(0,0,1),zu={type:"added"},ym={type:"removed"},ps={type:"childadded",child:null},sc={type:"childremoved",child:null},At=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new rn,n=new Ct,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new $e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ar,ro,this.up):Yn.lookAt(ro,ar,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(Yn),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new C,qn=new C,rc=new C,Kn=new C,ms=new C,gs=new C,Hu=new C,oc=new C,ac=new C,cc=new C,lc=new ot,hc=new ot,uc=new ot,Vi=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ln.subVectors(i,t),qn.subVectors(n,t),rc.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(qn),c=Ln.dot(rc),l=qn.dot(qn),h=qn.dot(rc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return lc.setScalar(0),hc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),qn.subVectors(e,t),Ln.cross(qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Ln.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ms.subVectors(i,n),gs.subVectors(r,n),oc.subVectors(e,n);let c=ms.dot(oc),l=gs.dot(oc);if(c<=0&&l<=0)return t.copy(n);ac.subVectors(e,i);let h=ms.dot(ac),u=gs.dot(ac);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ms,o);cc.subVectors(e,r);let f=ms.dot(cc),p=gs.dot(cc);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(gs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Hu.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Hu,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function dc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=oh(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return rt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Ot(Zt.r*255,0,255))*65536+Math.round(Ot(Zt.g*255,0,255))*256+Math.round(Ot(Zt.b*255,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,r=Zt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Qe){rt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(oo);let n=xr(yi.h,oo.h,t),i=xr(yi.s,oo.s,t),r=xr(yi.l,oo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ue;ue.NAMES=ef;var _m=0,fn=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=En(),this.name="",this.blending=Ts,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends fn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new C,ao=new q,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var Ho=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ko=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=0,yn=new He,fc=new At,xs=new C,hn=new Sn,cr=new Sn,kt=new C,gt=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?ko:Ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(hn.min,cr.min),hn.expandByPoint(kt),kt.addVectors(hn.max,cr.max),hn.expandByPoint(kt)):(hn.expandByPoint(cr.min),hn.expandByPoint(cr.max))}hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&(xs.fromBufferAttribute(e,l),kt.add(xs)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new C,c[v]=new C;let l=new C,h=new C,u=new C,d=new q,f=new q,p=new q,x=new C,m=new C;function g(v,_,M){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,_),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(w),a[v].add(x),a[_].add(x),a[M].add(x),c[v].add(m),c[_].add(m),c[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,_=S.length;v<_;++v){let M=S[v],w=M.start,L=M.count;for(let D=w,U=w+L;D<U;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let E=new C,y=new C,P=new C,T=new C;function b(v){P.fromBufferAttribute(i,v),T.copy(P);let _=a[v];E.copy(_),E.sub(P.multiplyScalar(P.dot(_))).normalize(),y.crossVectors(T,_);let w=y.dot(c[v])<0?-1:1;o.setXYZW(v,E.x,E.y,E.z,w)}for(let v=0,_=S.length;v<_;++v){let M=S[v],w=M.start,L=M.count;for(let D=w,U=w+L;D<U;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new He,Bi=new Bs,co=new dn,Gu=new C,lo=new C,ho=new C,uo=new C,pc=new C,fo=new C,Vu=new C,po=new C,Te=class extends At{constructor(e=new gt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(pc.fromBufferAttribute(u,e),o?fo.addScaledVector(pc,h):fo.addScaledVector(pc.sub(t),h))}t.add(fo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(co.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(co,Gu)===null||Bi.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(ku.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(ku),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,P=E;y<P;y+=3){let T=a.getX(y),b=a.getX(y+1),v=a.getX(y+2);i=mo(this,g,e,n,l,h,u,T,b,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);i=mo(this,o,e,n,l,h,u,S,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,P=E;y<P;y+=3){let T=y,b=y+1,v=y+2;i=mo(this,g,e,n,l,h,u,T,b,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=m,E=m+1,y=m+2;i=mo(this,o,e,n,l,h,u,S,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Mm(s,e,t,n,i,r,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===zn,a),c===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(po);return l<t.near||l>t.far?null:{distance:l,point:po.clone(),object:s}}function mo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,lo),s.getVertexPosition(c,ho),s.getVertexPosition(l,uo);let h=Mm(s,e,t,n,lo,ho,uo,Vu);if(h){let u=new C;Vi.getBarycoord(Vu,lo,ho,uo,u),i&&(h.uv=Vi.getInterpolatedAttribute(i,a,c,l,u,new q)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,c,l,u,new q)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};Vi.getNormal(lo,ho,uo,d.normal),h.face=d,h.barycoord=u}return h}var ze=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function p(x,m,g,S,E,y,P,T,b,v,_){let M=y/b,w=P/v,L=y/2,D=P/2,U=T/2,F=b+1,B=v+1,X=0,k=0,Q=new C;for(let ae=0;ae<B;ae++){let ie=ae*w-D;for(let Pe=0;Pe<F;Pe++){let it=Pe*M-L;Q[x]=it*S,Q[m]=ie*E,Q[g]=U,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[g]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Pe/b),u.push(1-ae/v),X+=1}}for(let ae=0;ae<v;ae++)for(let ie=0;ie<b;ie++){let Pe=d+ie+F*ae,it=d+ie+F*(ae+1),K=d+(ie+1)+F*(ae+1),ee=d+(ie+1)+F*ae;c.push(Pe,it,ee),c.push(it,K,ee),k+=6}a.addGroup(f,k,_),f+=k,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=Fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Em(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function tf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Sm={clone:Fs,merge:en},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends fn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Go=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new C,Wu=new q,Xu=new q,Bt=class extends Go{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,_s=1,xl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(ys,_s,e,t);i.layers=this.layers,this.add(i);let r=new Bt(ys,_s,e,t);r.layers=this.layers,this.add(r);let o=new Bt(ys,_s,e,t);o.layers=this.layers,this.add(o);let a=new Bt(ys,_s,e,t);a.layers=this.layers,this.add(a);let c=new Bt(ys,_s,e,t);c.layers=this.layers,this.add(c);let l=new Bt(ys,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vo=class extends Vt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ze(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Mi});r.uniforms.tEquirect.value=t;let o=new Te(i,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Yt),new xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},mc=new C,wm=new C,Am=new $e,Jn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mc.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Am.getNormalMatrix(e),i=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new dn,go=new C,br=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],m=i[11],g=i[12],S=i[13],E=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-g).normalize(),n[1].setComponents(c+r,d+l,m+f,y+g).normalize(),n[2].setComponents(c+o,d+h,m+p,y+S).normalize(),n[3].setComponents(c-o,d-h,m-p,y-S).normalize(),n[4].setComponents(c-a,d-u,m-x,y-E).normalize(),t===jn)n[5].setComponents(c+a,d+u,m+x,y+E).normalize();else if(t===Oo)n[5].setComponents(a,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Rm(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var et=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-o;for(let E=0;E<l;E++){let y=E*u-r;p.push(y,-S,0),x.push(0,0,1),m.push(E/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<a;S++){let E=S+l*g,y=S+l*(g+1),P=S+1+l*(g+1),T=S+1+l*g;f.push(E,y,T),f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Im,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:Fm,begin_vertex:zm,beginnormal_vertex:Hm,bsdfs:km,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:qm,color_fragment:Km,color_pars_fragment:Zm,color_pars_vertex:$m,color_vertex:Jm,common:jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:o0,envmap_fragment:a0,envmap_common_pars_fragment:c0,envmap_pars_fragment:l0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:d0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:E0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:T0,lights_physical_fragment:w0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:F0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:k0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:Y0,normal_fragment_maps:q0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:$0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:cg,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:dg,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:yg,specularmap_pars_fragment:_g,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:Eg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Tg,uv_vertex:wg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Pg,backgroundCube_frag:Ig,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distanceRGBA_vert:Og,distanceRGBA_frag:Bg,equirect_vert:Fg,equirect_frag:zg,linedashed_vert:Hg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:qg,meshnormal_vert:Kg,meshnormal_frag:Zg,meshphong_vert:$g,meshphong_frag:Jg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},de={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Bn={basic:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ue(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:en([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:en([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ue(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:en([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:en([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:en([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:en([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:en([de.common,de.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:en([de.lights,de.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Bn.physical={uniforms:en([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xo={r:0,b:0,g:0},zi=new rn,cx=new He;function lx(s,e,t,n,i,r,o){let a=new ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function x(S){let E=!1,y=p(S);y===null?g(a,c):y&&y.isColor&&(g(y,1),E=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,E){let y=p(E);y&&(y.isCubeTexture||y.mapping===xa)?(h===void 0&&(h=new Te(new ze(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Fs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zi.copy(E.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(zi)),h.material.toneMapped=rt.getTransfer(y.colorSpace)!==mt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Te(new et(2,2),new Jt({name:"BackgroundMaterial",uniforms:Fs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=rt.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,E){S.getRGB(xo,tf(s)),n.buffers.color.setClear(xo.r,xo.g,xo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),c=E,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:x,addToRenderList:m}}function hx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,w,L,D,U){let F=!1,B=u(D,L,w);r!==B&&(r=B,l(r.object)),F=f(M,D,L,U),F&&p(M,D,L,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(M,w,L,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,w,L){let D=L.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let F=U[w.id];F===void 0&&(F={},U[w.id]=F);let B=F[D];return B===void 0&&(B=d(c()),F[D]=B),B}function d(M){let w=[],L=[],D=[];for(let U=0;U<t;U++)w[U]=0,L[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,w,L,D){let U=r.attributes,F=w.attributes,B=0,X=L.getAttributes();for(let k in X)if(X[k].location>=0){let ae=U[k],ie=F[k];if(ie===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ae===void 0||ae.attribute!==ie||ie&&ae.data!==ie.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(M,w,L,D){let U={},F=w.attributes,B=0,X=L.getAttributes();for(let k in X)if(X[k].location>=0){let ae=F[k];ae===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let ie={};ie.attribute=ae,ae&&ae.data&&(ie.data=ae.data),U[k]=ie,B++}r.attributes=U,r.attributesNum=B,r.index=D}function x(){let M=r.newAttributes;for(let w=0,L=M.length;w<L;w++)M[w]=0}function m(M){g(M,0)}function g(M,w){let L=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;L[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),U[M]!==w&&(s.vertexAttribDivisor(M,w),U[M]=w)}function S(){let M=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==M[L]&&(s.disableVertexAttribArray(L),w[L]=0)}function E(M,w,L,D,U,F,B){B===!0?s.vertexAttribIPointer(M,w,L,U,F):s.vertexAttribPointer(M,w,L,D,U,F)}function y(M,w,L,D){x();let U=D.attributes,F=L.getAttributes(),B=w.defaultAttributeValues;for(let X in F){let k=F[X];if(k.location>=0){let Q=U[X];if(Q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let ae=Q.normalized,ie=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;let it=Pe.buffer,K=Pe.type,ee=Pe.bytesPerElement,ce=K===s.INT||K===s.UNSIGNED_INT||Q.gpuType===Ql;if(Q.isInterleavedBufferAttribute){let ne=Q.data,ye=ne.stride,Oe=Q.offset;if(ne.isInstancedInterleavedBuffer){for(let Re=0;Re<k.locationSize;Re++)g(k.location+Re,ne.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<k.locationSize;Re++)m(k.location+Re);s.bindBuffer(s.ARRAY_BUFFER,it);for(let Re=0;Re<k.locationSize;Re++)E(k.location+Re,ie/k.locationSize,K,ae,ye*ee,(Oe+ie/k.locationSize*Re)*ee,ce)}else{if(Q.isInstancedBufferAttribute){for(let ne=0;ne<k.locationSize;ne++)g(k.location+ne,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<k.locationSize;ne++)m(k.location+ne);s.bindBuffer(s.ARRAY_BUFFER,it);for(let ne=0;ne<k.locationSize;ne++)E(k.location+ne,ie/k.locationSize,K,ae,ie*ee,ie/k.locationSize*ne*ee,ce)}}else if(B!==void 0){let ae=B[X];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(k.location,ae);break;case 3:s.vertexAttrib3fv(k.location,ae);break;case 4:s.vertexAttrib4fv(k.location,ae);break;default:s.vertexAttrib1fv(k.location,ae)}}}}S()}function P(){v();for(let M in n){let w=n[M];for(let L in w){let D=w[L];for(let U in D)h(D[U].object),delete D[U];delete w[L]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let L in w){let D=w[L];for(let U in D)h(D[U].object),delete D[U];delete w[L]}delete n[M.id]}function b(M){for(let w in n){let L=n[w];if(L[M.id]===void 0)continue;let D=L[M.id];for(let U in D)h(D[U].object),delete D[U];delete L[M.id]}}function v(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:v,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function ux(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Mn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let v=b===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ei&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Nn&&!v)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function fx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,E=S*4,y=g.clippingState||null;c.value=y,y=h(p,d,E,f);for(let P=0;P!==E;++P)y[P]=t[P];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=f;E!==x;++E,y+=4)o.copy(u[E]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function px(s){let e=new WeakMap;function t(o,a){return a===zc?o.mapping=Ps:a===Hc&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zc||a===Hc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ti=class extends Go{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=4,Yu=[.125,.215,.35,.446,.526,.582],Wi=20,gc=new Ti,qu=new ue,xc=null,yc=0,_c=0,vc=!1,ki=(1+Math.sqrt(5))/2,vs=1/ki,Ku=[new C(-ki,vs,0),new C(ki,vs,0),new C(-vs,0,ki),new C(vs,0,ki),new C(0,ki,-vs),new C(0,ki,vs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,yc,_c),this._renderer.xr.enabled=vc,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ii,format:Mn,colorSpace:jt,depthBuffer:!1},i=Zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,e,t)}return i}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,i){let a=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qu),h.toneMapping=Ei,h.autoClear=!1;let f=new xt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),p=new Te(new ze,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(qu),x=!0);for(let g=0;g<6;g++){let S=g%3;S===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):S===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let E=this._cubeSize;yo(i,S*E,g>2?E:0,E,E),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ps||e.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;yo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ku[(i-r-1)%Ku.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let g=[],S=0;for(let b=0;b<Wi;++b){let v=b/x,_=Math.exp(-v*v/2);g.push(_),b===0?S+=_:b<m&&(S+=2*_)}for(let b=0;b<g.length;b++)g[b]=g[b]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=p,d.mipInt.value=E-n;let y=this._sizeLods[i],P=3*y*(i>E-Ss?i-E+Ss:0),T=4*(this._cubeSize-y);yo(t,P,T,3*y,2*y),c.setRenderTarget(t),c.render(u,gc)}};function mx(s){let e=[],t=[],n=[],i=s,r=s-Ss+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ss?c=Yu[o-s+Ss-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,S=new Float32Array(x*p*f),E=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let T=0;T<f;T++){let b=T%3*2/3-1,v=T>2?0:-1,_=[b,v,0,b+2/3,v,0,b+2/3,v+1,0,b,v,0,b+2/3,v+1,0,b,v+1,0];S.set(_,x*p*T),E.set(d,m*p*T);let M=[T,T,T,T,T,T];y.set(M,g*p*T)}let P=new gt;P.setAttribute("position",new bt(S,x)),P.setAttribute("uv",new bt(E,m)),P.setAttribute("faceIndex",new bt(y,g)),e.push(P),i>Ss&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zu(s,e,t){let n=new un(s,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function gx(s,e,t){let n=new Float32Array(Wi),i=new C(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function $u(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ju(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function xx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===zc||c===Hc,h=c===Ps||c===Is;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new zs(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new zs(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _x(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let m=0,g=x.length;m<g;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let E=0,y=S.length;E<y;E+=3){let P=S[E+0],T=S[E+1],b=S[E+2];d.push(P,T,T,b,b,P)}}else if(p!==void 0){let S=p.array;x=p.version;for(let E=0,y=S.length/3-1;E<y;E+=3){let P=E+0,T=E+1,b=E+2;d.push(P,T,T,b,b,P)}}else return;let m=new(Qd(d)?ko:Ho)(d,1);m.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function vx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function u(d,f,p,x){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let g=0;for(let S=0;S<p;S++)g+=f[S]*x[S];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ex(s,e,t){let n=new WeakMap,i=new ot;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*P*4*u),b=new Fo(T,y,P,u);b.type=Nn,b.needsUpdate=!0;let v=E*4;for(let M=0;M<u;M++){let w=m[M],L=g[M],D=S[M],U=y*P*4*M;for(let F=0;F<w.count;F++){let B=F*v;f===!0&&(i.fromBufferAttribute(w,F),T[U+B+0]=i.x,T[U+B+1]=i.y,T[U+B+2]=i.z,T[U+B+3]=0),p===!0&&(i.fromBufferAttribute(L,F),T[U+B+4]=i.x,T[U+B+5]=i.y,T[U+B+6]=i.z,T[U+B+7]=0),x===!0&&(i.fromBufferAttribute(D,F),T[U+B+8]=i.x,T[U+B+9]=i.y,T[U+B+10]=i.z,T[U+B+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new q(y,P)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Hs=class extends Vt{constructor(e,t,n,i,r,o,a,c,l,h=ws){if(h!==ws&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=ti),n===void 0&&h===Ds&&(n=Ls),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ft,this.minFilter=c!==void 0?c:Ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sf=new Vt,ju=new Hs(1,1),rf=new Fo,of=new gl,af=new Vo,Qu=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Qu[i];if(r===void 0&&(r=new Float32Array(i),Qu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function va(s,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function Ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function Rx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;id.set(n),s.uniformMatrix2fv(this.addr,!1,id),Ht(t,n)}}function Cx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;nd.set(n),s.uniformMatrix3fv(this.addr,!1,nd),Ht(t,n)}}function Px(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;td.set(n),s.uniformMatrix4fv(this.addr,!1,td),Ht(t,n)}}function Ix(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function Ux(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function zx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ju.compareFunction=jd,r=ju):r=sf,t.setTexture2D(e||r,i)}function Hx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||of,i)}function kx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||af,i)}function Gx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rf,i)}function Vx(s){switch(s){case 5126:return bx;case 35664:return Tx;case 35665:return wx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Ox;case 36295:return Bx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(s,e){s.uniform1fv(this.addr,e)}function Xx(s,e){let t=Ks(e,this.size,2);s.uniform2fv(this.addr,t)}function Yx(s,e){let t=Ks(e,this.size,3);s.uniform3fv(this.addr,t)}function qx(s,e){let t=Ks(e,this.size,4);s.uniform4fv(this.addr,t)}function Kx(s,e){let t=Ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Zx(s,e){let t=Ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $x(s,e){let t=Ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Jx(s,e){s.uniform1iv(this.addr,e)}function jx(s,e){s.uniform2iv(this.addr,e)}function Qx(s,e){s.uniform3iv(this.addr,e)}function ey(s,e){s.uniform4iv(this.addr,e)}function ty(s,e){s.uniform1uiv(this.addr,e)}function ny(s,e){s.uniform2uiv(this.addr,e)}function iy(s,e){s.uniform3uiv(this.addr,e)}function sy(s,e){s.uniform4uiv(this.addr,e)}function ry(s,e,t){let n=this.cache,i=e.length,r=va(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||sf,r[o])}function oy(s,e,t){let n=this.cache,i=e.length,r=va(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||of,r[o])}function ay(s,e,t){let n=this.cache,i=e.length,r=va(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||af,r[o])}function cy(s,e,t){let n=this.cache,i=e.length,r=va(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||rf,r[o])}function ly(s){switch(s){case 5126:return Wx;case 35664:return Xx;case 35665:return Yx;case 35666:return qx;case 35674:return Kx;case 35675:return Zx;case 35676:return $x;case 5124:case 35670:return Jx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},Ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function sd(s,e){s.seq.push(e),s.map[e.id]=e}function hy(s,e,t){let n=s.name,i=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),o=Mc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){sd(t,l===void 0?new _l(a,s,e):new vl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ml(a),sd(t,u)),t=u}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);hy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function rd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var uy=37297,dy=0;function fy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var od=new $e;function py(s){rt._getMatrix(od,rt.workingColorSpace,s);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case _a:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ad(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+fy(s.getShaderSource(e),o)}else return i}function my(s,e){let t=py(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gy(s,e){let t;switch(e){case wp:t="Linear";break;case Ap:t="Reinhard";break;case Rp:t="Cineon";break;case Cp:t="ACESFilmic";break;case Ip:t="AgX";break;case Jl:t="Neutral";break;case Pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _o=new C;function xy(){rt.getLuminanceCoefficients(_o);let s=_o.x.toFixed(4),e=_o.y.toFixed(4),t=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function _y(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function pr(s){return s!==""}function cd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(s){return s.replace(My,Sy)}var Ey=new Map;function Sy(s,e){let t=je[e];if(t===void 0){let n=Ey.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return El(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(s){return s.replace(by,Ty)}function Ty(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ud(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function wy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ry(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function Cy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zd:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Tp:e="ENVMAP_BLENDING_ADD";break}return e}function Py(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Iy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=wy(t),l=Ay(t),h=Ry(t),u=Cy(t),d=Py(t),f=yy(t),p=_y(r),x=i.createProgram(),m,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pr).join(`
`),g.length>0&&(g+=`
`)):(m=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),g=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?je.tonemapping_pars_fragment:"",t.toneMapping!==Ei?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=El(o),o=cd(o,t),o=ld(o,t),a=El(a),a=cd(a,t),a=ld(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=S+m+o,y=S+g+a,P=rd(i,i.VERTEX_SHADER,E),T=rd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,P),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(w){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(P).trim(),U=i.getShaderInfoLog(T).trim(),F=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,T);else{let X=ad(i,P,"vertex"),k=ad(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+X+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||U==="")&&(B=!1);B&&(w.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:g}})}i.deleteShader(P),i.deleteShader(T),v=new Rs(i,x),_=vy(i,x)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,uy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}var Ly=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bl(e),t.set(e,n)),n}},bl=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Dy(s,e,t,n,i,r,o){let a=new zo,c=new Sl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,w,L,D){let U=L.fog,F=D.geometry,B=_.isMeshStandardMaterial?L.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),k=X&&X.mapping===xa?X.image.height:null,Q=p[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ae=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=ae!==void 0?ae.length:0,Pe=0;F.morphAttributes.position!==void 0&&(Pe=1),F.morphAttributes.normal!==void 0&&(Pe=2),F.morphAttributes.color!==void 0&&(Pe=3);let it,K,ee,ce;if(Q){let dt=Bn[Q];it=dt.vertexShader,K=dt.fragmentShader}else it=_.vertexShader,K=_.fragmentShader,c.update(_),ee=c.getVertexShaderID(_),ce=c.getFragmentShaderID(_);let ne=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Oe=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,qe=!!_.map,J=!!_.matcap,re=!!X,N=!!_.aoMap,Ie=!!_.lightMap,se=!!_.bumpMap,Me=!!_.normalMap,he=!!_.displacementMap,ke=!!_.emissiveMap,Se=!!_.metalnessMap,I=!!_.roughnessMap,A=_.anisotropy>0,G=_.clearcoat>0,Z=_.dispersion>0,te=_.iridescence>0,$=_.sheen>0,Le=_.transmission>0,me=A&&!!_.anisotropyMap,be=G&&!!_.clearcoatMap,st=G&&!!_.clearcoatNormalMap,oe=G&&!!_.clearcoatRoughnessMap,we=te&&!!_.iridescenceMap,Ge=te&&!!_.iridescenceThicknessMap,We=$&&!!_.sheenColorMap,Ae=$&&!!_.sheenRoughnessMap,at=!!_.specularMap,Je=!!_.specularColorMap,yt=!!_.specularIntensityMap,O=Le&&!!_.transmissionMap,ge=Le&&!!_.thicknessMap,Y=!!_.gradientMap,j=!!_.alphaMap,Ee=_.alphaTest>0,_e=!!_.alphaHash,Ke=!!_.extensions,Rt=Ei;_.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let qt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:K,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&D.instanceColor!==null,instancingMorph:Oe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:jt,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:J,envMap:re,envMapMode:re&&X.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:Ie,bumpMap:se,normalMap:Me,displacementMap:d&&he,emissiveMap:ke,normalMapObjectSpace:Me&&_.normalMapType===Op,normalMapTangentSpace:Me&&_.normalMapType===Jd,metalnessMap:Se,roughnessMap:I,anisotropy:A,anisotropyMap:me,clearcoat:G,clearcoatMap:be,clearcoatNormalMap:st,clearcoatRoughnessMap:oe,dispersion:Z,iridescence:te,iridescenceMap:we,iridescenceThicknessMap:Ge,sheen:$,sheenColorMap:We,sheenRoughnessMap:Ae,specularMap:at,specularColorMap:Je,specularIntensityMap:yt,transmission:Le,transmissionMap:O,thicknessMap:ge,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:j,alphaTest:Ee,alphaHash:_e,combine:_.combine,mapUv:qe&&x(_.map.channel),aoMapUv:N&&x(_.aoMap.channel),lightMapUv:Ie&&x(_.lightMap.channel),bumpMapUv:se&&x(_.bumpMap.channel),normalMapUv:Me&&x(_.normalMap.channel),displacementMapUv:he&&x(_.displacementMap.channel),emissiveMapUv:ke&&x(_.emissiveMap.channel),metalnessMapUv:Se&&x(_.metalnessMap.channel),roughnessMapUv:I&&x(_.roughnessMap.channel),anisotropyMapUv:me&&x(_.anisotropyMap.channel),clearcoatMapUv:be&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(_.sheenRoughnessMap.channel),specularMapUv:at&&x(_.specularMap.channel),specularColorMapUv:Je&&x(_.specularColorMap.channel),specularIntensityMapUv:yt&&x(_.specularIntensityMap.channel),transmissionMapUv:O&&x(_.transmissionMap.channel),thicknessMapUv:ge&&x(_.thicknessMap.channel),alphaMapUv:j&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(qe||j),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function g(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)M.push(w),M.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(S(M,_),E(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function S(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function E(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=p[_.type],w;if(M){let L=Bn[M];w=Sm.clone(L.uniforms)}else w=_.uniforms;return w}function P(_,M){let w;for(let L=0,D=h.length;L<D;L++){let U=h[L];if(U.cacheKey===M){w=U,++w.usedTimes;break}}return w===void 0&&(w=new Iy(s,M,_,r),h.push(w)),w}function T(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function b(_){c.remove(_)}function v(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:v}}function Ny(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Uy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function dd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,m){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),e++,g}function a(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function c(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function l(u,d){t.length>1&&t.sort(u||Uy),n.length>1&&n.sort(d||dd),i.length>1&&i.sort(d||dd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Oy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new fd,s.set(n,[o])):i>=r.length?(o=new fd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function By(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ue};break;case"SpotLight":t={position:new C,direction:new C,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function Fy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var zy=0;function Hy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ky(s){let e=new By,t=Fy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new He,o=new He;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,S=0,E=0,y=0,P=0,T=0,b=0;l.sort(Hy);for(let _=0,M=l.length;_<M;_++){let w=l[_],L=w.color,D=w.intensity,U=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],D);b++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=B,f++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(L).multiplyScalar(D),B.distance=U,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[x]=B;let X=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,X.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=F,y++}x++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(L).multiplyScalar(D),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let X=w.shadow,k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=w.shadow.matrix,E++}n.point[p]=B,p++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[g]=B,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let v=n.hash;(v.directionalLength!==f||v.pointLength!==p||v.spotLength!==x||v.rectAreaLength!==m||v.hemiLength!==g||v.numDirectionalShadows!==S||v.numPointShadows!==E||v.numSpotShadows!==y||v.numSpotMaps!==P||v.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,v.directionalLength=f,v.pointLength=p,v.spotLength=x,v.rectAreaLength=m,v.hemiLength=g,v.numDirectionalShadows=S,v.numPointShadows=E,v.numSpotShadows=y,v.numSpotMaps=P,v.numLightProbes=b,n.version=zy++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,S=l.length;g<S;g++){let E=l[g];if(E.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(E.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function pd(s){let e=new ky(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new pd(s),e.set(i,[a])):r>=o.length?(a=new pd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tl=class extends fn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends fn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function Xy(s,e,t){let n=new br,i=new q,r=new q,o=new ot,a=new Tl({depthPacking:Up}),c=new wl,l={},h=t.maxTextureSize,u={[zn]:Gt,[Gt]:zn,[Lt]:Lt},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let g=this.type;this.render=function(T,b,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Mi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==$n&&this.type===$n,U=g===$n&&this.type!==$n;for(let F=0,B=T.length;F<B;F++){let X=T[F],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let Q=k.getFrameExtents();if(i.multiply(Q),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let ie=this.type!==$n?{minFilter:Ft,magFilter:Ft}:{};k.map!==null&&k.map.dispose(),k.map=new un(i.x,i.y,ie),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ae=k.getViewportCount();for(let ie=0;ie<ae;ie++){let Pe=k.getViewport(ie);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),L.viewport(o),k.updateMatrices(X,ie),n=k.getFrustum(),y(b,v,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===$n&&S(k,v),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,w)};function S(T,b){let v=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new un(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,v,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,v,f,x,null)}function E(T,b,v,_){let M=null,w=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)M=w;else if(M=v.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=M.uuid,D=b.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let F=U[D];F===void 0&&(F=M.clone(),U[D]=F,b.addEventListener("dispose",P)),M=F}if(M.visible=b.visible,M.wireframe=b.wireframe,_===$n?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=v}return M}function y(T,b,v,_,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let D=e.update(T),U=T.material;if(Array.isArray(U)){let F=D.groups;for(let B=0,X=F.length;B<X;B++){let k=F[B],Q=U[k.materialIndex];if(Q&&Q.visible){let ae=E(T,Q,_,M);T.onBeforeShadow(s,T,b,v,D,ae,k),s.renderBufferDirect(v,null,D,ae,T,k),T.onAfterShadow(s,T,b,v,D,ae,k)}}}else if(U.visible){let F=E(T,U,_,M);T.onBeforeShadow(s,T,b,v,D,F,null),s.renderBufferDirect(v,null,D,F,T,null),T.onAfterShadow(s,T,b,v,D,F,null)}}let L=T.children;for(let D=0,U=L.length;D<U;D++)y(L[D],b,v,_,M)}function P(T){T.target.removeEventListener("dispose",P);for(let v in l){let _=l[v],M=T.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var Yy={[Lc]:Dc,[Nc]:Bc,[Uc]:Fc,[Cs]:Oc,[Dc]:Lc,[Bc]:Nc,[Fc]:Uc,[Oc]:Cs};function qy(s,e){function t(){let O=!1,ge=new ot,Y=null,j=new ot(0,0,0,0);return{setMask:function(Ee){Y!==Ee&&!O&&(s.colorMask(Ee,Ee,Ee,Ee),Y=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,_e,Ke,Rt,qt){qt===!0&&(Ee*=Rt,_e*=Rt,Ke*=Rt),ge.set(Ee,_e,Ke,Rt),j.equals(ge)===!1&&(s.clearColor(Ee,_e,Ke,Rt),j.copy(ge))},reset:function(){O=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,Y=null,j=null,Ee=null;return{setReversed:function(_e){if(ge!==_e){let Ke=e.get("EXT_clip_control");ge?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Rt=Ee;Ee=null,this.setClear(Rt)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?ne(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(_e){Y!==_e&&!O&&(s.depthMask(_e),Y=_e)},setFunc:function(_e){if(ge&&(_e=Yy[_e]),j!==_e){switch(_e){case Lc:s.depthFunc(s.NEVER);break;case Dc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case Uc:s.depthFunc(s.EQUAL);break;case Oc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case Fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=_e}},setLocked:function(_e){O=_e},setClear:function(_e){Ee!==_e&&(ge&&(_e=1-_e),s.clearDepth(_e),Ee=_e)},reset:function(){O=!1,Y=null,j=null,Ee=null,ge=!1}}}function i(){let O=!1,ge=null,Y=null,j=null,Ee=null,_e=null,Ke=null,Rt=null,qt=null;return{setTest:function(dt){O||(dt?ne(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(dt){ge!==dt&&!O&&(s.stencilMask(dt),ge=dt)},setFunc:function(dt,Rn,Gn){(Y!==dt||j!==Rn||Ee!==Gn)&&(s.stencilFunc(dt,Rn,Gn),Y=dt,j=Rn,Ee=Gn)},setOp:function(dt,Rn,Gn){(_e!==dt||Ke!==Rn||Rt!==Gn)&&(s.stencilOp(dt,Rn,Gn),_e=dt,Ke=Rn,Rt=Gn)},setLocked:function(dt){O=dt},setClear:function(dt){qt!==dt&&(s.clearStencil(dt),qt=dt)},reset:function(){O=!1,ge=null,Y=null,j=null,Ee=null,_e=null,Ke=null,Rt=null,qt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,S=null,E=null,y=null,P=null,T=null,b=new ue(0,0,0),v=0,_=!1,M=null,w=null,L=null,D=null,U=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=X>=2);let Q=null,ae={},ie=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),it=new ot().fromArray(ie),K=new ot().fromArray(Pe);function ee(O,ge,Y,j){let Ee=new Uint8Array(4),_e=s.createTexture();s.bindTexture(O,_e),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<Y;Ke++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ge+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return _e}let ce={};ce[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),o.setFunc(Cs),se(!1),Me(gu),ne(s.CULL_FACE),N(Mi);function ne(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function ye(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Oe(O,ge){return u[O]!==ge?(s.bindFramebuffer(O,ge),u[O]=ge,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Re(O,ge){let Y=f,j=!1;if(O){Y=d.get(ge),Y===void 0&&(Y=[],d.set(ge,Y));let Ee=O.textures;if(Y.length!==Ee.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Ke=Ee.length;_e<Ke;_e++)Y[_e]=s.COLOR_ATTACHMENT0+_e;Y.length=Ee.length,j=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,j=!0);j&&s.drawBuffers(Y)}function qe(O){return p!==O?(s.useProgram(O),p=O,!0):!1}let J={[Gi]:s.FUNC_ADD,[ap]:s.FUNC_SUBTRACT,[cp]:s.FUNC_REVERSE_SUBTRACT};J[lp]=s.MIN,J[hp]=s.MAX;let re={[up]:s.ZERO,[dp]:s.ONE,[fp]:s.SRC_COLOR,[Pc]:s.SRC_ALPHA,[_p]:s.SRC_ALPHA_SATURATE,[xp]:s.DST_COLOR,[mp]:s.DST_ALPHA,[pp]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[yp]:s.ONE_MINUS_DST_COLOR,[gp]:s.ONE_MINUS_DST_ALPHA,[vp]:s.CONSTANT_COLOR,[Mp]:s.ONE_MINUS_CONSTANT_COLOR,[Ep]:s.CONSTANT_ALPHA,[Sp]:s.ONE_MINUS_CONSTANT_ALPHA};function N(O,ge,Y,j,Ee,_e,Ke,Rt,qt,dt){if(O===Mi){x===!0&&(ye(s.BLEND),x=!1);return}if(x===!1&&(ne(s.BLEND),x=!0),O!==op){if(O!==m||dt!==_){if((g!==Gi||y!==Gi)&&(s.blendEquation(s.FUNC_ADD),g=Gi,y=Gi),dt)switch(O){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uo:s.blendFunc(s.ONE,s.ONE);break;case xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,E=null,P=null,T=null,b.set(0,0,0),v=0,m=O,_=dt}return}Ee=Ee||ge,_e=_e||Y,Ke=Ke||j,(ge!==g||Ee!==y)&&(s.blendEquationSeparate(J[ge],J[Ee]),g=ge,y=Ee),(Y!==S||j!==E||_e!==P||Ke!==T)&&(s.blendFuncSeparate(re[Y],re[j],re[_e],re[Ke]),S=Y,E=j,P=_e,T=Ke),(Rt.equals(b)===!1||qt!==v)&&(s.blendColor(Rt.r,Rt.g,Rt.b,qt),b.copy(Rt),v=qt),m=O,_=!1}function Ie(O,ge){O.side===Lt?ye(s.CULL_FACE):ne(s.CULL_FACE);let Y=O.side===Gt;ge&&(Y=!Y),se(Y),O.blending===Ts&&O.transparent===!1?N(Mi):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let j=O.stencilWrite;a.setTest(j),j&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function Me(O){O!==sp?(ne(s.CULL_FACE),O!==w&&(O===gu?s.cullFace(s.BACK):O===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),w=O}function he(O){O!==L&&(B&&s.lineWidth(O),L=O)}function ke(O,ge,Y){O?(ne(s.POLYGON_OFFSET_FILL),(D!==ge||U!==Y)&&(s.polygonOffset(ge,Y),D=ge,U=Y)):ye(s.POLYGON_OFFSET_FILL)}function Se(O){O?ne(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function I(O){O===void 0&&(O=s.TEXTURE0+F-1),Q!==O&&(s.activeTexture(O),Q=O)}function A(O,ge,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+F-1:Y=Q);let j=ae[Y];j===void 0&&(j={type:void 0,texture:void 0},ae[Y]=j),(j.type!==O||j.texture!==ge)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(O,ge||ce[O]),j.type=O,j.texture=ge)}function G(){let O=ae[Q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(O){it.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),it.copy(O))}function Ae(O){K.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function at(O,ge){let Y=l.get(ge);Y===void 0&&(Y=new WeakMap,l.set(ge,Y));let j=Y.get(O);j===void 0&&(j=s.getUniformBlockIndex(ge,O.name),Y.set(O,j))}function Je(O,ge){let j=l.get(ge).get(O);c.get(ge)!==j&&(s.uniformBlockBinding(ge,j,O.__bindingPointIndex),c.set(ge,j))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,ae={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,S=null,E=null,y=null,P=null,T=null,b=new ue(0,0,0),v=0,_=!1,M=null,w=null,L=null,D=null,U=null,it.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ye,bindFramebuffer:Oe,drawBuffers:Re,useProgram:qe,setBlending:N,setMaterial:Ie,setFlipSided:se,setCullFace:Me,setLineWidth:he,setPolygonOffset:ke,setScissorTest:Se,activeTexture:I,bindTexture:A,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:we,texImage3D:Ge,updateUBOMapping:at,uniformBlockBinding:Je,texStorage2D:st,texStorage3D:oe,texSubImage2D:$,texSubImage3D:Le,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:We,viewport:Ae,reset:yt}}function md(s,e,t,n){let i=Ky(n);switch(t){case Wd:return s*e;case Yd:return s*e;case qd:return s*e*2;case nh:return s*e/i.components*i.byteLength;case ih:return s*e/i.components*i.byteLength;case Kd:return s*e*2/i.components*i.byteLength;case sh:return s*e*2/i.components*i.byteLength;case Xd:return s*e*3/i.components*i.byteLength;case Mn:return s*e*4/i.components*i.byteLength;case rh:return s*e*4/i.components*i.byteLength;case Po:case Io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(s,16)*Math.max(e,8)/4;case kc:case Vc:return Math.max(s,8)*Math.max(e,8)/2;case Xc:case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case No:case cl:case ll:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zd:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ky(s){switch(s){case ei:case kd:return{byteLength:1,components:1};case Er:case Gd:case Ii:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case ti:case Ql:case Nn:return{byteLength:4,components:1};case Vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Zy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return f?new OffscreenCanvas(I,A):Sr("canvas")}function x(I,A,G){let Z=1,te=Se(I);if((te.width>G||te.height>G)&&(Z=G/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Z*te.width),Le=Math.floor(Z*te.height);u===void 0&&(u=p($,Le));let me=A?p($,Le):u;return me.width=$,me.height=Le,me.getContext("2d").drawImage(I,0,0,$,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+$+"x"+Le+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(I,A,G,Z,te=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=A;if(A===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),A===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),A===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),A===s.RGBA){let Le=te?_a:rt.getTransfer(Z);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Le===mt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(I,A){let G;return I?A===null||A===ti||A===Ls?G=s.DEPTH24_STENCIL8:A===Nn?G=s.DEPTH32F_STENCIL8:A===Er&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ti||A===Ls?G=s.DEPTH_COMPONENT24:A===Nn?G=s.DEPTH_COMPONENT32F:A===Er&&(G=s.DEPTH_COMPONENT16),G}function P(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==Yt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),v(A),A.isVideoTexture&&h.delete(A)}function b(I){let A=I.target;A.removeEventListener("dispose",b),M(A)}function v(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,Z=d.get(G);if(Z){let te=Z[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(I),Object.keys(Z).length===0&&d.delete(G)}n.remove(I)}function _(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let G=I.source,Z=d.get(G);delete Z[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let te=0;te<A.__webglFramebuffer[Z].length;te++)s.deleteFramebuffer(A.__webglFramebuffer[Z][te]);else s.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)s.deleteFramebuffer(A.__webglFramebuffer[Z]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=I.textures;for(let Z=0,te=G.length;Z<te;Z++){let $=n.get(G[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(I)}let w=0;function L(){w=0}function D(){let I=w;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),w+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function F(I,A){let G=n.get(I);if(I.isVideoTexture&&he(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,I,A);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function B(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function X(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,A);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function k(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){ee(G,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let Q={[$t]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},ae={[Ft]:s.NEAREST,[jl]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},ie={[Bp]:s.NEVER,[Vp]:s.ALWAYS,[Fp]:s.LESS,[jd]:s.LEQUAL,[zp]:s.EQUAL,[Gp]:s.GEQUAL,[Hp]:s.GREATER,[kp]:s.NOTEQUAL};function Pe(I,A){if(A.type===Nn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yt||A.magFilter===mr||A.magFilter===Es||A.magFilter===Fn||A.minFilter===Yt||A.minFilter===mr||A.minFilter===Es||A.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Q[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Q[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Q[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ae[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ie[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ft||A.minFilter!==Es&&A.minFilter!==Fn||A.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function it(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let Z=A.source,te=d.get(Z);te===void 0&&(te={},d.set(Z,te));let $=U(A);if($!==I.__cacheKey){te[$]===void 0&&(te[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[$].usedTimes++;let Le=te[I.__cacheKey];Le!==void 0&&(te[I.__cacheKey].usedTimes--,Le.usedTimes===0&&_(A)),I.__cacheKey=$,I.__webglTexture=te[$].texture}return G}function K(I,A,G){let Z=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=s.TEXTURE_3D);let te=it(I,A),$=A.source;t.bindTexture(Z,I.__webglTexture,s.TEXTURE0+G);let Le=n.get($);if($.version!==Le.__version||te===!0){t.activeTexture(s.TEXTURE0+G);let me=rt.getPrimaries(rt.workingColorSpace),be=A.colorSpace===_n?null:rt.getPrimaries(A.colorSpace),st=A.colorSpace===_n||me===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let oe=x(A.image,!1,i.maxTextureSize);oe=ke(A,oe);let we=r.convert(A.format,A.colorSpace),Ge=r.convert(A.type),We=E(A.internalFormat,we,Ge,A.colorSpace,A.isVideoTexture);Pe(Z,A);let Ae,at=A.mipmaps,Je=A.isVideoTexture!==!0,yt=Le.__version===void 0||te===!0,O=$.dataReady,ge=P(A,oe);if(A.isDepthTexture)We=y(A.format===Ds,A.type),yt&&(Je?t.texStorage2D(s.TEXTURE_2D,1,We,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,We,oe.width,oe.height,0,we,Ge,null));else if(A.isDataTexture)if(at.length>0){Je&&yt&&t.texStorage2D(s.TEXTURE_2D,ge,We,at[0].width,at[0].height);for(let Y=0,j=at.length;Y<j;Y++)Ae=at[Y],Je?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,we,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,we,Ge,Ae.data);A.generateMipmaps=!1}else Je?(yt&&t.texStorage2D(s.TEXTURE_2D,ge,We,oe.width,oe.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,we,Ge,oe.data)):t.texImage2D(s.TEXTURE_2D,0,We,oe.width,oe.height,0,we,Ge,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,We,at[0].width,at[0].height,oe.depth);for(let Y=0,j=at.length;Y<j;Y++)if(Ae=at[Y],A.format!==Mn)if(we!==null)if(Je){if(O)if(A.layerUpdates.size>0){let Ee=md(Ae.width,Ae.height,A.format,A.type);for(let _e of A.layerUpdates){let Ke=Ae.data.subarray(_e*Ee/Ae.data.BYTES_PER_ELEMENT,(_e+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,_e,Ae.width,Ae.height,1,we,Ke)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,oe.depth,we,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,We,Ae.width,Ae.height,oe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,oe.depth,we,Ge,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,We,Ae.width,Ae.height,oe.depth,0,we,Ge,Ae.data)}else{Je&&yt&&t.texStorage2D(s.TEXTURE_2D,ge,We,at[0].width,at[0].height);for(let Y=0,j=at.length;Y<j;Y++)Ae=at[Y],A.format!==Mn?we!==null?Je?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,we,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,we,Ge,Ae.data)}else if(A.isDataArrayTexture)if(Je){if(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,We,oe.width,oe.height,oe.depth),O)if(A.layerUpdates.size>0){let Y=md(oe.width,oe.height,A.format,A.type);for(let j of A.layerUpdates){let Ee=oe.data.subarray(j*Y/oe.data.BYTES_PER_ELEMENT,(j+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,we,Ge,Ee)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Ge,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,oe.width,oe.height,oe.depth,0,we,Ge,oe.data);else if(A.isData3DTexture)Je?(yt&&t.texStorage3D(s.TEXTURE_3D,ge,We,oe.width,oe.height,oe.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Ge,oe.data)):t.texImage3D(s.TEXTURE_3D,0,We,oe.width,oe.height,oe.depth,0,we,Ge,oe.data);else if(A.isFramebufferTexture){if(yt)if(Je)t.texStorage2D(s.TEXTURE_2D,ge,We,oe.width,oe.height);else{let Y=oe.width,j=oe.height;for(let Ee=0;Ee<ge;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,We,Y,j,0,we,Ge,null),Y>>=1,j>>=1}}else if(at.length>0){if(Je&&yt){let Y=Se(at[0]);t.texStorage2D(s.TEXTURE_2D,ge,We,Y.width,Y.height)}for(let Y=0,j=at.length;Y<j;Y++)Ae=at[Y],Je?O&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,we,Ge,Ae):t.texImage2D(s.TEXTURE_2D,Y,We,we,Ge,Ae);A.generateMipmaps=!1}else if(Je){if(yt){let Y=Se(oe);t.texStorage2D(s.TEXTURE_2D,ge,We,Y.width,Y.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,Ge,oe)}else t.texImage2D(s.TEXTURE_2D,0,We,we,Ge,oe);m(A)&&g(Z),Le.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ee(I,A,G){if(A.image.length!==6)return;let Z=it(I,A),te=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let $=n.get(te);if(te.version!==$.__version||Z===!0){t.activeTexture(s.TEXTURE0+G);let Le=rt.getPrimaries(rt.workingColorSpace),me=A.colorSpace===_n?null:rt.getPrimaries(A.colorSpace),be=A.colorSpace===_n||Le===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,oe=A.image[0]&&A.image[0].isDataTexture,we=[];for(let j=0;j<6;j++)!st&&!oe?we[j]=x(A.image[j],!0,i.maxCubemapSize):we[j]=oe?A.image[j].image:A.image[j],we[j]=ke(A,we[j]);let Ge=we[0],We=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),at=E(A.internalFormat,We,Ae,A.colorSpace),Je=A.isVideoTexture!==!0,yt=$.__version===void 0||Z===!0,O=te.dataReady,ge=P(A,Ge);Pe(s.TEXTURE_CUBE_MAP,A);let Y;if(st){Je&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,at,Ge.width,Ge.height);for(let j=0;j<6;j++){Y=we[j].mipmaps;for(let Ee=0;Ee<Y.length;Ee++){let _e=Y[Ee];A.format!==Mn?We!==null?Je?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,_e.width,_e.height,We,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,at,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,_e.width,_e.height,We,Ae,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,at,_e.width,_e.height,0,We,Ae,_e.data)}}}else{if(Y=A.mipmaps,Je&&yt){Y.length>0&&ge++;let j=Se(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,at,j.width,j.height)}for(let j=0;j<6;j++)if(oe){Je?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we[j].width,we[j].height,We,Ae,we[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,at,we[j].width,we[j].height,0,We,Ae,we[j].data);for(let Ee=0;Ee<Y.length;Ee++){let Ke=Y[Ee].image[j].image;Je?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,Ke.width,Ke.height,We,Ae,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,at,Ke.width,Ke.height,0,We,Ae,Ke.data)}}else{Je?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,We,Ae,we[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,at,We,Ae,we[j]);for(let Ee=0;Ee<Y.length;Ee++){let _e=Y[Ee];Je?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,We,Ae,_e.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,at,We,Ae,_e.image[j])}}}m(A)&&g(s.TEXTURE_CUBE_MAP),$.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ce(I,A,G,Z,te,$){let Le=r.convert(G.format,G.colorSpace),me=r.convert(G.type),be=E(G.internalFormat,Le,me,G.colorSpace),st=n.get(A),oe=n.get(G);if(oe.__renderTarget=A,!st.__hasExternalTextures){let we=Math.max(1,A.width>>$),Ge=Math.max(1,A.height>>$);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,$,be,we,Ge,A.depth,0,Le,me,null):t.texImage2D(te,$,be,we,Ge,0,Le,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,te,oe.__webglTexture,0,se(A)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,te,oe.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(I,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let Z=A.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,$=y(A.stencilBuffer,te),Le=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=se(A);Me(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,$,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,$,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,$,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,I)}else{let Z=A.textures;for(let te=0;te<Z.length;te++){let $=Z[te],Le=r.convert($.format,$.colorSpace),me=r.convert($.type),be=E($.internalFormat,Le,me,$.colorSpace),st=se(A);G&&Me(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,be,A.width,A.height):Me(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,be,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let te=Z.__webglTexture,$=se(A);if(A.depthTexture.format===ws)Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(A.depthTexture.format===Ds)Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Oe(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=Z}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ye(A.__webglFramebuffer,I)}else if(G){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=s.createRenderbuffer(),ne(A.__webglDepthbuffer[Z],I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,$)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ne(A.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(I,A,G){let Z=n.get(I);A!==void 0&&ce(Z.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Oe(I)}function qe(I){let A=I.texture,G=n.get(I),Z=n.get(A);I.addEventListener("dispose",b);let te=I.textures,$=I.isWebGLCubeRenderTarget===!0,Le=te.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=A.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let be=0;be<A.mipmaps.length;be++)G.__webglFramebuffer[me][be]=s.createFramebuffer()}else G.__webglFramebuffer[me]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)G.__webglFramebuffer[me]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Le)for(let me=0,be=te.length;me<be;me++){let st=n.get(te[me]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Me(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<te.length;me++){let be=te[me];G.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[me]);let st=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),we=E(be.internalFormat,st,oe,be.colorSpace,I.isXRRenderTarget===!0),Ge=se(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,we,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,G.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)ce(G.__webglFramebuffer[me][be],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else ce(G.__webglFramebuffer[me],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(A)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,be=te.length;me<be;me++){let st=te[me],oe=n.get(st);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),Pe(s.TEXTURE_2D,st),ce(G.__webglFramebuffer,I,st,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),m(st)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Z.__webglTexture),Pe(me,A),A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)ce(G.__webglFramebuffer[be],I,A,s.COLOR_ATTACHMENT0,me,be);else ce(G.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,me,0);m(A)&&g(me),t.unbindTexture()}I.depthBuffer&&Oe(I)}function J(I){let A=I.textures;for(let G=0,Z=A.length;G<Z;G++){let te=A[G];if(m(te)){let $=S(I),Le=n.get(te).__webglTexture;t.bindTexture($,Le),g($),t.unbindTexture()}}}let re=[],N=[];function Ie(I){if(I.samples>0){if(Me(I)===!1){let A=I.textures,G=I.width,Z=I.height,te=s.COLOR_BUFFER_BIT,$=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(I),me=A.length>1;if(me)for(let be=0;be<A.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let be=0;be<A.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);let st=n.get(A[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,te,s.NEAREST),c===!0&&(re.length=0,N.length=0,re.push(s.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push($),N.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<A.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);let st=n.get(A[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,st,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function se(I){return Math.min(i.maxSamples,I.samples)}function Me(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function he(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ke(I,A){let G=I.colorSpace,Z=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==jt&&G!==_n&&(rt.getTransfer(G)===mt?(Z!==Mn||te!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Re,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Me}function $y(s,e){function t(n,i=_n){let r,o=rt.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===eh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===th)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kd)return s.BYTE;if(n===Gd)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Ii)return s.HALF_FLOAT;if(n===Wd)return s.ALPHA;if(n===Xd)return s.RGB;if(n===Mn)return s.RGBA;if(n===Yd)return s.LUMINANCE;if(n===qd)return s.LUMINANCE_ALPHA;if(n===ws)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===ih)return s.RED_INTEGER;if(n===Kd)return s.RG;if(n===sh)return s.RG_INTEGER;if(n===rh)return s.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Do)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Gc||n===Vc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===Yc||n===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===Yc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===cl||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zd||n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Al=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jy={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Vt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=new Rl,m=t.getContextAttributes(),g=null,S=null,E=[],y=[],P=new q,T=null,b=new Bt;b.viewport=new ot;let v=new Bt;v.viewport=new ot;let _=[b,v],M=new Al,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=E[K];return ee===void 0&&(ee=new yr,E[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=E[K];return ee===void 0&&(ee=new yr,E[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=E[K];return ee===void 0&&(ee=new yr,E[K]=ee),ee.getHandSpace()};function D(K){let ee=y.indexOf(K.inputSource);if(ee===-1)return;let ce=E[ee];ce!==void 0&&(ce.update(K.inputSource,K.frame,l||o),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",F);for(let K=0;K<E.length;K++){let ee=y[K];ee!==null&&(y[K]=null,E[K].disconnect(ee))}w=null,L=null,x.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,S=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new un(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ce=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ds:ws,ce=m.stencil?Ls:ti);let ye={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new un(d.textureWidth,d.textureHeight,{format:Mn,type:ei,depthTexture:new Hs(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(K){for(let ee=0;ee<K.removed.length;ee++){let ce=K.removed[ee],ne=y.indexOf(ce);ne>=0&&(y[ne]=null,E[ne].disconnect(ce))}for(let ee=0;ee<K.added.length;ee++){let ce=K.added[ee],ne=y.indexOf(ce);if(ne===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=y.length){y.push(ce),ne=Oe;break}else if(y[Oe]===null){y[Oe]=ce,ne=Oe;break}if(ne===-1)break}let ye=E[ne];ye&&ye.connect(ce)}}let B=new C,X=new C;function k(K,ee,ce){B.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(ce.matrixWorld);let ne=B.distanceTo(X),ye=ee.projectionMatrix.elements,Oe=ce.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),qe=ye[14]/(ye[10]+1),J=(ye[9]+1)/ye[5],re=(ye[9]-1)/ye[5],N=(ye[8]-1)/ye[0],Ie=(Oe[8]+1)/Oe[0],se=Re*N,Me=Re*Ie,he=ne/(-N+Ie),ke=he*-N;if(ee.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ke),K.translateZ(he),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ye[10]===-1)K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Se=Re+he,I=qe+he,A=se-ke,G=Me+(ne-ke),Z=J*qe/I*Se,te=re*qe/I*Se;K.projectionMatrix.makePerspective(A,G,Z,te,Se,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ee=K.near,ce=K.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),M.near=v.near=b.near=ee,M.far=v.far=b.far=ce,(w!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,L=M.far),b.layers.mask=K.layers.mask|2,v.layers.mask=K.layers.mask|4,M.layers.mask=b.layers.mask|v.layers.mask;let ne=K.parent,ye=M.cameras;Q(M,ne);for(let Oe=0;Oe<ye.length;Oe++)Q(ye[Oe],ne);ye.length===2?k(M,b,v):M.projectionMatrix.copy(b.projectionMatrix),ae(K,M,ne)};function ae(K,ee,ce){ce===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Os*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ie=null;function Pe(K,ee){if(h=ee.getViewerPose(l||o),p=ee,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ne=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,ne=!0);for(let Oe=0;Oe<ce.length;Oe++){let Re=ce[Oe],qe=null;if(f!==null)qe=f.getViewport(Re);else{let re=u.getViewSubImage(d,Re);qe=re.viewport,Oe===0&&(e.setRenderTargetTextures(S,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(S))}let J=_[Oe];J===void 0&&(J=new Bt,J.layers.enable(Oe),J.viewport=new ot,_[Oe]=J),J.matrix.fromArray(Re.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Re.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(qe.x,qe.y,qe.width,qe.height),Oe===0&&(M.matrix.copy(J.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ne===!0&&M.cameras.push(J)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Oe=u.getDepthInformation(ce[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(e,Oe,i.renderState)}}for(let ce=0;ce<E.length;ce++){let ne=y[ce],ye=E[ce];ne!==null&&ye!==void 0&&ye.update(ne,ee,l||o)}ie&&ie(K,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let it=new nf;it.setAnimationLoop(Pe),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},Hi=new rn,e_=new He;function t_(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,S,E,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,S,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),E=S.envMap,y=S.envMapRotation;E&&(m.envMap.value=E,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(Hi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){let y=E.program;n.uniformBlockBinding(S,y)}function l(S,E){let y=i[S.id];y===void 0&&(p(S),y=h(S),i[S.id]=y,S.addEventListener("dispose",m));let P=E.program;n.updateUBOMapping(S,P);let T=e.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let E=u();S.__bindingPointIndex=E;let y=s.createBuffer(),P=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let E=i[S.id],y=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let T=0,b=y.length;T<b;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,M=v.length;_<M;_++){let w=v[_];if(f(w,T,_,P)===!0){let L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],U=0;for(let F=0;F<D.length;F++){let B=D[F],X=x(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,L+U,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,E,y,P){let T=S.value,b=E+"_"+y;if(P[b]===void 0)return typeof T=="number"||typeof T=="boolean"?P[b]=T:P[b]=T.clone(),!0;{let v=P[b];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return P[b]=T,!0}else if(v.equals(T)===!1)return v.copy(T),!0}return!1}function p(S){let E=S.uniforms,y=0,P=16;for(let b=0,v=E.length;b<v;b++){let _=Array.isArray(E[b])?E[b]:[E[b]];for(let M=0,w=_.length;M<w;M++){let L=_[M],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,F=D.length;U<F;U++){let B=D[U],X=x(B),k=y%P,Q=k%X.boundary,ae=k+Q;y+=Q,ae!==0&&P-ae<X.storage&&(y+=P-ae),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=X.storage}}}let T=y%P;return T>0&&(y+=P-T),S.__size=y,S.__cache={},this}function x(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){let E=S.target;E.removeEventListener("dispose",m);let y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}var Wo=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=Ei,this.toneMappingExposure=1;let y=this,P=!1,T=0,b=0,v=null,_=-1,M=null,w=new ot,L=new ot,D=null,U=new ue(0),F=0,B=t.width,X=t.height,k=1,Q=null,ae=null,ie=new ot(0,0,B,X),Pe=new ot(0,0,B,X),it=!1,K=new br,ee=!1,ce=!1,ne=new He,ye=new He,Oe=new C,Re=new ot,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function re(){return v===null?k:1}let N=n;function Ie(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let z="webgl2";if(N=Ie(z,R),N===null)throw Ie(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Me,he,ke,Se,I,A,G,Z,te,$,Le,me,be,st,oe,we,Ge,We,Ae,at,Je,yt,O;function ge(){se=new yx(N),se.init(),Je=new $y(N,se),Me=new dx(N,se,e,Je),he=new qy(N,se),Me.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),ke=new Mx(N),Se=new Ny,I=new Zy(N,se,he,Se,Me,Je,ke),A=new px(y),G=new xx(y),Z=new Rm(N),yt=new hx(N,Z),te=new _x(N,Z,ke,yt),$=new Sx(N,te,Z,ke),We=new Ex(N,Me,I),oe=new fx(Se),Le=new Dy(y,A,G,se,Me,yt,oe),me=new t_(y,Se),be=new Oy,st=new Gy(se),Ge=new lx(y,A,G,he,$,f,c),we=new Xy(y,$,Me),O=new n_(N,ke,Me,he),Ae=new ux(N,se,ke),at=new vx(N,se,ke),ke.programs=Le.programs,y.capabilities=Me,y.extensions=se,y.properties=Se,y.renderLists=be,y.shadowMap=we,y.state=he,y.info=ke}ge();let Y=new Cl(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(B,X,!1))},this.getSize=function(R){return R.set(B,X)},this.setSize=function(R,z,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,X=z,t.width=Math.floor(R*k),t.height=Math.floor(z*k),V===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(B*k,X*k).floor()},this.setDrawingBufferSize=function(R,z,V){B=R,X=z,k=V,t.width=Math.floor(R*V),t.height=Math.floor(z*V),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(ie)},this.setViewport=function(R,z,V,W){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,z,V,W),he.viewport(w.copy(ie).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Pe)},this.setScissor=function(R,z,V,W){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,z,V,W),he.scissor(L.copy(Pe).multiplyScalar(k).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(R){he.setScissorTest(it=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){ae=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(R=!0,z=!0,V=!0){let W=0;if(R){let H=!1;if(v!==null){let le=v.texture.format;H=le===rh||le===sh||le===ih}if(H){let le=v.texture.type,ve=le===ei||le===ti||le===Er||le===Ls||le===eh||le===th,De=Ge.getClearColor(),Ne=Ge.getClearAlpha(),Xe=De.r,Ze=De.g,Ue=De.b;ve?(p[0]=Xe,p[1]=Ze,p[2]=Ue,p[3]=Ne,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Xe,x[1]=Ze,x[2]=Ue,x[3]=Ne,N.clearBufferiv(N.COLOR,0,x))}else W|=N.COLOR_BUFFER_BIT}z&&(W|=N.DEPTH_BUFFER_BIT),V&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),st.dispose(),Se.dispose(),A.dispose(),G.dispose(),$.dispose(),yt.dispose(),O.dispose(),Le.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",cu),Y.removeEventListener("sessionend",lu),Ni.stop()};function j(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=ke.autoReset,z=we.enabled,V=we.autoUpdate,W=we.needsUpdate,H=we.type;ge(),ke.autoReset=R,we.enabled=z,we.autoUpdate=V,we.needsUpdate=W,we.type=H}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ke(R){let z=R.target;z.removeEventListener("dispose",Ke),Rt(z)}function Rt(R){qt(R),Se.remove(R)}function qt(R){let z=Se.get(R).programs;z!==void 0&&(z.forEach(function(V){Le.releaseProgram(V)}),R.isShaderMaterial&&Le.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,V,W,H,le){z===null&&(z=qe);let ve=H.isMesh&&H.matrixWorld.determinant()<0,De=tp(R,z,V,W,H);he.setMaterial(W,ve);let Ne=V.index,Xe=1;if(W.wireframe===!0){if(Ne=te.getWireframeAttribute(V),Ne===void 0)return;Xe=2}let Ze=V.drawRange,Ue=V.attributes.position,lt=Ze.start*Xe,_t=(Ze.start+Ze.count)*Xe;le!==null&&(lt=Math.max(lt,le.start*Xe),_t=Math.min(_t,(le.start+le.count)*Xe)),Ne!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Ne.count)):Ue!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,Ue.count));let Mt=_t-lt;if(Mt<0||Mt===1/0)return;yt.setup(H,W,De,V,Ne);let sn,ht=Ae;if(Ne!==null&&(sn=Z.get(Ne),ht=at,ht.setIndex(sn)),H.isMesh)W.wireframe===!0?(he.setLineWidth(W.wireframeLinewidth*re()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(H.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),he.setLineWidth(Fe*re()),H.isLineSegments?ht.setMode(N.LINES):H.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else H.isPoints?ht.setMode(N.POINTS):H.isSprite&&ht.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ht.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Fe=H._multiDrawStarts,Vn=H._multiDrawCounts,ut=H._multiDrawCount,Cn=Ne?Z.get(Ne).bytesPerElement:1,os=Se.get(W).currentProgram.getUniforms();for(let cn=0;cn<ut;cn++)os.setValue(N,"_gl_DrawID",cn),ht.render(Fe[cn]/Cn,Vn[cn])}else if(H.isInstancedMesh)ht.renderInstances(lt,Mt,H.count);else if(V.isInstancedBufferGeometry){let Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Vn=Math.min(V.instanceCount,Fe);ht.renderInstances(lt,Mt,Vn)}else ht.render(lt,Mt)};function dt(R,z,V){R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,jr(R,z,V),R.side=zn,R.needsUpdate=!0,jr(R,z,V),R.side=Lt):jr(R,z,V)}this.compile=function(R,z,V=null){V===null&&(V=R),g=st.get(V),g.init(z),E.push(g),V.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),R!==V&&R.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();let W=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let le=H.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let De=le[ve];dt(De,V,H),W.add(De)}else dt(le,V,H),W.add(le)}),E.pop(),g=null,W},this.compileAsync=function(R,z,V=null){let W=this.compile(R,z,V);return new Promise(H=>{function le(){if(W.forEach(function(ve){Se.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){H(R);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Rn=null;function Gn(R){Rn&&Rn(R)}function cu(){Ni.stop()}function lu(){Ni.start()}let Ni=new nf;Ni.setAnimationLoop(Gn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){Rn=R,Y.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},Y.addEventListener("sessionstart",cu),Y.addEventListener("sessionend",lu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(z),z=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,z,v),g=st.get(R,E.length),g.init(z),E.push(g),ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(ye),ce=this.localClippingEnabled,ee=oe.init(this.clippingPlanes,ce),m=be.get(R,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&Ka(le,z,-1/0,y.sortObjects)}Ka(R,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,ae),J=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,J&&Ge.addToRenderList(m,R),this.info.render.frame++,ee===!0&&oe.beginShadows();let V=g.state.shadowsArray;we.render(V,R,z),ee===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,H=m.transmissive;if(g.setupLights(),z.isArrayCamera){let le=z.cameras;if(H.length>0)for(let ve=0,De=le.length;ve<De;ve++){let Ne=le[ve];uu(W,H,R,Ne)}J&&Ge.render(R);for(let ve=0,De=le.length;ve<De;ve++){let Ne=le[ve];hu(m,R,Ne,Ne.viewport)}}else H.length>0&&uu(W,H,R,z),J&&Ge.render(R),hu(m,R,z);v!==null&&(I.updateMultisampleRenderTarget(v),I.updateRenderTargetMipmap(v)),R.isScene===!0&&R.onAfterRender(y,R,z),yt.resetDefaultState(),_=-1,M=null,E.pop(),E.length>0?(g=E[E.length-1],ee===!0&&oe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ka(R,z,V,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){W&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ye);let ve=$.update(R),De=R.material;De.visible&&m.push(R,ve,De,V,Re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){let ve=$.update(R),De=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Re.copy(ve.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(ye)),Array.isArray(De)){let Ne=ve.groups;for(let Xe=0,Ze=Ne.length;Xe<Ze;Xe++){let Ue=Ne[Xe],lt=De[Ue.materialIndex];lt&&lt.visible&&m.push(R,ve,lt,V,Re.z,Ue)}}else De.visible&&m.push(R,ve,De,V,Re.z,null)}}let le=R.children;for(let ve=0,De=le.length;ve<De;ve++)Ka(le[ve],z,V,W)}function hu(R,z,V,W){let H=R.opaque,le=R.transmissive,ve=R.transparent;g.setupLightsView(V),ee===!0&&oe.setGlobalState(y.clippingPlanes,V),W&&he.viewport(w.copy(W)),H.length>0&&Jr(H,z,V),le.length>0&&Jr(le,z,V),ve.length>0&&Jr(ve,z,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function uu(R,z,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[W.id]===void 0&&(g.state.transmissionRenderTarget[W.id]=new un(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ii:ei,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let le=g.state.transmissionRenderTarget[W.id],ve=W.viewport||w;le.setSize(ve.z,ve.w);let De=y.getRenderTarget();y.setRenderTarget(le),y.getClearColor(U),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),J&&Ge.render(V);let Ne=y.toneMapping;y.toneMapping=Ei;let Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),g.setupLightsView(W),ee===!0&&oe.setGlobalState(y.clippingPlanes,W),Jr(R,V,W),I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ue=0,lt=z.length;Ue<lt;Ue++){let _t=z[Ue],Mt=_t.object,sn=_t.geometry,ht=_t.material,Fe=_t.group;if(ht.side===Lt&&Mt.layers.test(W.layers)){let Vn=ht.side;ht.side=Gt,ht.needsUpdate=!0,du(Mt,V,W,sn,ht,Fe),ht.side=Vn,ht.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le))}y.setRenderTarget(De),y.setClearColor(U,F),Xe!==void 0&&(W.viewport=Xe),y.toneMapping=Ne}function Jr(R,z,V){let W=z.isScene===!0?z.overrideMaterial:null;for(let H=0,le=R.length;H<le;H++){let ve=R[H],De=ve.object,Ne=ve.geometry,Xe=W===null?ve.material:W,Ze=ve.group;De.layers.test(V.layers)&&du(De,z,V,Ne,Xe,Ze)}}function du(R,z,V,W,H,le){R.onBeforeRender(y,z,V,W,H,le),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(y,z,V,W,R,le),H.transparent===!0&&H.side===Lt&&H.forceSinglePass===!1?(H.side=Gt,H.needsUpdate=!0,y.renderBufferDirect(V,z,W,H,R,le),H.side=zn,H.needsUpdate=!0,y.renderBufferDirect(V,z,W,H,R,le),H.side=Lt):y.renderBufferDirect(V,z,W,H,R,le),R.onAfterRender(y,z,V,W,H,le)}function jr(R,z,V){z.isScene!==!0&&(z=qe);let W=Se.get(R),H=g.state.lights,le=g.state.shadowsArray,ve=H.state.version,De=Le.getParameters(R,H.state,le,z,V),Ne=Le.getProgramCacheKey(De),Xe=W.programs;W.environment=R.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(R.isMeshStandardMaterial?G:A).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ke),Xe=new Map,W.programs=Xe);let Ze=Xe.get(Ne);if(Ze!==void 0){if(W.currentProgram===Ze&&W.lightsStateVersion===ve)return pu(R,De),Ze}else De.uniforms=Le.getUniforms(R),R.onBeforeCompile(De,y),Ze=Le.acquireProgram(De,Ne),Xe.set(Ne,Ze),W.uniforms=De.uniforms;let Ue=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),pu(R,De),W.needsLights=ip(R),W.lightsStateVersion=ve,W.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.lightProbe.value=H.state.probe,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.directionalShadowMap.value=H.state.directionalShadowMap,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotShadowMap.value=H.state.spotShadowMap,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMap.value=H.state.pointShadowMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=Ze,W.uniformsList=null,Ze}function fu(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Rs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function pu(R,z){let V=Se.get(R);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function tp(R,z,V,W,H){z.isScene!==!0&&(z=qe),I.resetTextureUnits();let le=z.fog,ve=W.isMeshStandardMaterial?z.environment:null,De=v===null?y.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:jt,Ne=(W.isMeshStandardMaterial?G:A).get(W.envMap||ve),Xe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ze=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,_t=!!V.morphAttributes.color,Mt=Ei;W.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Mt=y.toneMapping);let sn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=sn!==void 0?sn.length:0,Fe=Se.get(W),Vn=g.state.lights;if(ee===!0&&(ce===!0||R!==M)){let xn=R===M&&W.id===_;oe.setState(W,R,xn)}let ut=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Vn.state.version||Fe.outputColorSpace!==De||H.isBatchedMesh&&Fe.batching===!1||!H.isBatchedMesh&&Fe.batching===!0||H.isBatchedMesh&&Fe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Fe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Fe.instancing===!1||!H.isInstancedMesh&&Fe.instancing===!0||H.isSkinnedMesh&&Fe.skinning===!1||!H.isSkinnedMesh&&Fe.skinning===!0||H.isInstancedMesh&&Fe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Fe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Fe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Fe.instancingMorph===!1&&H.morphTexture!==null||Fe.envMap!==Ne||W.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==Ze||Fe.morphTargets!==Ue||Fe.morphNormals!==lt||Fe.morphColors!==_t||Fe.toneMapping!==Mt||Fe.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Fe.__version=W.version);let Cn=Fe.currentProgram;ut===!0&&(Cn=jr(W,z,H));let os=!1,cn=!1,ir=!1,Et=Cn.getUniforms(),On=Fe.uniforms;if(he.useProgram(Cn.program)&&(os=!0,cn=!0,ir=!0),W.id!==_&&(_=W.id,cn=!0),os||M!==R){he.buffers.depth.getReversed()?(ne.copy(R.projectionMatrix),cm(ne),lm(ne),Et.setValue(N,"projectionMatrix",ne)):Et.setValue(N,"projectionMatrix",R.projectionMatrix),Et.setValue(N,"viewMatrix",R.matrixWorldInverse);let di=Et.map.cameraPosition;di!==void 0&&di.setValue(N,Oe.setFromMatrixPosition(R.matrixWorld)),Me.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,cn=!0,ir=!0)}if(H.isSkinnedMesh){Et.setOptional(N,H,"bindMatrix"),Et.setOptional(N,H,"bindMatrixInverse");let xn=H.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Et.setValue(N,"boneTexture",xn.boneTexture,I))}H.isBatchedMesh&&(Et.setOptional(N,H,"batchingTexture"),Et.setValue(N,"batchingTexture",H._matricesTexture,I),Et.setOptional(N,H,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",H._indirectTexture,I),Et.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",H._colorsTexture,I));let sr=V.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&We.update(H,V,Cn),(cn||Fe.receiveShadow!==H.receiveShadow)&&(Fe.receiveShadow=H.receiveShadow,Et.setValue(N,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(On.envMap.value=Ne,On.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(On.envMapIntensity.value=z.environmentIntensity),cn&&(Et.setValue(N,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&np(On,ir),le&&W.fog===!0&&me.refreshFogUniforms(On,le),me.refreshMaterialUniforms(On,W,k,X,g.state.transmissionRenderTarget[R.id]),Rs.upload(N,fu(Fe),On,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Rs.upload(N,fu(Fe),On,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(N,"center",H.center),Et.setValue(N,"modelViewMatrix",H.modelViewMatrix),Et.setValue(N,"normalMatrix",H.normalMatrix),Et.setValue(N,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let xn=W.uniformsGroups;for(let di=0,fi=xn.length;di<fi;di++){let mu=xn[di];O.update(mu,Cn),O.bind(mu,Cn)}}return Cn}function np(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function ip(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(R,z,V){Se.get(R.texture).__webglTexture=z,Se.get(R.depthTexture).__webglTexture=V;let W=Se.get(R);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let V=Se.get(R);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,V=0){v=R,T=z,b=V;let W=!0,H=null,le=!1,ve=!1;if(R){let Ne=Se.get(R);if(Ne.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(Ne.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ne.__hasExternalTextures)I.rebindTextures(R,Se.get(R.texture).__webglTexture,Se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ue=R.depthTexture;if(Ne.__boundDepthTexture!==Ue){if(Ue!==null&&Se.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ve=!0);let Ze=Se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?H=Ze[z][V]:H=Ze[z],le=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?H=Se.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[V]:H=Ze,w.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else w.copy(ie).multiplyScalar(k).floor(),L.copy(Pe).multiplyScalar(k).floor(),D=it;if(he.bindFramebuffer(N.FRAMEBUFFER,H)&&W&&he.drawBuffers(R,H),he.viewport(w),he.scissor(L),he.setScissorTest(D),le){let Ne=Se.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ne.__webglTexture,V)}else if(ve){let Ne=Se.get(R.texture),Xe=z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.__webglTexture,V||0,Xe)}_=-1},this.readRenderTargetPixels=function(R,z,V,W,H,le,ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(De=De[ve]),De){he.bindFramebuffer(N.FRAMEBUFFER,De);try{let Ne=R.texture,Xe=Ne.format,Ze=Ne.type;if(!Me.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&V>=0&&V<=R.height-H&&N.readPixels(z,V,W,H,Je.convert(Xe),Je.convert(Ze),le)}finally{let Ne=v!==null?Se.get(v).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,z,V,W,H,le,ve){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(De=De[ve]),De){let Ne=R.texture,Xe=Ne.format,Ze=Ne.type;if(!Me.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-W&&V>=0&&V<=R.height-H){he.bindFramebuffer(N.FRAMEBUFFER,De);let Ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),N.readPixels(z,V,W,H,Je.convert(Xe),Je.convert(Ze),0);let lt=v!==null?Se.get(v).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,lt);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await am(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.deleteBuffer(Ue),N.deleteSync(_t),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,V=0){R.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let W=Math.pow(2,-V),H=Math.floor(R.image.width*W),le=Math.floor(R.image.height*W),ve=z!==null?z.x:0,De=z!==null?z.y:0;I.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,ve,De,H,le),he.unbindTexture()},this.copyTextureToTexture=function(R,z,V=null,W=null,H=0){R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1],z=arguments[2],H=arguments[3]||0,V=null);let le,ve,De,Ne,Xe,Ze,Ue,lt,_t,Mt=R.isCompressedTexture?R.mipmaps[H]:R.image;V!==null?(le=V.max.x-V.min.x,ve=V.max.y-V.min.y,De=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,Xe=V.min.y,Ze=V.isBox3?V.min.z:0):(le=Mt.width,ve=Mt.height,De=Mt.depth||1,Ne=0,Xe=0,Ze=0),W!==null?(Ue=W.x,lt=W.y,_t=W.z):(Ue=0,lt=0,_t=0);let sn=Je.convert(z.format),ht=Je.convert(z.type),Fe;z.isData3DTexture?(I.setTexture3D(z,0),Fe=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(I.setTexture2DArray(z,0),Fe=N.TEXTURE_2D_ARRAY):(I.setTexture2D(z,0),Fe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let Vn=N.getParameter(N.UNPACK_ROW_LENGTH),ut=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Cn=N.getParameter(N.UNPACK_SKIP_PIXELS),os=N.getParameter(N.UNPACK_SKIP_ROWS),cn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let ir=R.isDataArrayTexture||R.isData3DTexture,Et=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let On=Se.get(R),sr=Se.get(z),xn=Se.get(On.__renderTarget),di=Se.get(sr.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,xn.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<De;fi++)ir&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(R).__webglTexture,H,Ze+fi),R.isDepthTexture?(Et&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(z).__webglTexture,H,_t+fi),N.blitFramebuffer(Ne,Xe,le,ve,Ue,lt,le,ve,N.DEPTH_BUFFER_BIT,N.NEAREST)):Et?N.copyTexSubImage3D(Fe,H,Ue,lt,_t+fi,Ne,Xe,le,ve):N.copyTexSubImage2D(Fe,H,Ue,lt,_t+fi,Ne,Xe,le,ve);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Et?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Fe,H,Ue,lt,_t,le,ve,De,sn,ht,Mt.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Fe,H,Ue,lt,_t,le,ve,De,sn,Mt.data):N.texSubImage3D(Fe,H,Ue,lt,_t,le,ve,De,sn,ht,Mt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Ue,lt,le,ve,sn,ht,Mt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Ue,lt,Mt.width,Mt.height,sn,Mt.data):N.texSubImage2D(N.TEXTURE_2D,H,Ue,lt,le,ve,sn,ht,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,os),N.pixelStorei(N.UNPACK_SKIP_IMAGES,cn),H===0&&z.generateMipmaps&&N.generateMipmap(Fe),he.unbindTexture()},this.copyTextureToTexture3D=function(R,z,V=null,W=null,H=0){return R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,R=arguments[2],z=arguments[3],H=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,V,W,H)},this.initRenderTarget=function(R){Se.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){T=0,b=0,v=null,he.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},Xo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Tr=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new C,Ar=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var gd=new C,xd=new ot,yd=new ot,i_=new C,_d=new He,vo=new C,Ec=new dn,vd=new He,Sc=new Bs,Yo=class extends Te{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(i),e.ray.intersectsSphere(Ec)!==!1&&(vd.copy(i).invert(),Sc.copy(e.ray).applyMatrix4(vd),!(this.boundingBox!==null&&Sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xd.fromBufferAttribute(i.attributes.skinIndex,e),yd.fromBufferAttribute(i.attributes.skinWeight,e),gd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=yd.getComponent(r);if(o!==0){let a=xd.getComponent(r);_d.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(i_.copy(gd).applyMatrix4(_d),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},qo=class extends Vt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ft,h=Ft,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new He,s_=new He,Ko=class s{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:s_;Md.multiplyMatrices(a,t[r]),Md.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qo(t,e,e,Mn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Xi=class extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new He,Ed=new He,Mo=[],Sd=new Sn,r_=new He,lr=new Te,hr=new dn,Zo=class extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,r_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),Sd.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),hr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ms),Ed.multiplyMatrices(n,Ms),lr.matrixWorld=Ed,lr.raycast(e,Mo);for(let o=0,a=Mo.length;o<a;o++){let c=Mo[o];c.instanceId=r,c.object=this,t.push(c)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(i*this.count),i,this.count,nh,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends fn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new C,Jo=new C,bd=new He,ur=new Bs,Eo=new dn,bc=new C,Td=new C,ks=class extends At{constructor(e=new gt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$o.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Jo);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;bd.copy(i).invert(),ur.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=h.getX(x),S=h.getX(x+1),E=So(this,e,ur,c,g,S);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=So(this,e,ur,c,x,m);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=So(this,e,ur,c,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=So(this,e,ur,c,p-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(s,e,t,n,i,r){let o=s.geometry.attributes.position;if($o.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment($o,Jo,bc,Td)>n)return;bc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(bc);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var wd=new C,Ad=new C,jo=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wd.fromBufferAttribute(t,i),Ad.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wd.distanceTo(Ad);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends fn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rd=new He,Pl=new Bs,bo=new dn,To=new C,ea=class extends At{constructor(e=new gt,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Rd.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=l.getX(p);To.fromBufferAttribute(u,m),Cd(To,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)To.fromBufferAttribute(u,p),Cd(To,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cd(s,e,t,n,i,r,o){let a=Pl.distanceSqToPoint(s);if(a<t){let c=new C;Pl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Dt=class extends Vt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new q:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],r=[],o=[],a=new C,c=new He;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ot(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ot(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends bn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new q){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends Ir{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var wo=new C,Tc=new ch,wc=new ch,Ac=new ch,wi=class extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(wo.subVectors(i[0],i[1]).add(i[0]),l=wo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(wo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,m),wc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,m),Ac.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),wc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(c),wc.calc(c),Ac.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function o_(s,e){let t=1-s;return t*t*e}function a_(s,e){return 2*(1-s)*s*e}function c_(s,e){return s*s*e}function _r(s,e,t,n){return o_(s,e)+a_(s,t)+c_(s,n)}function l_(s,e){let t=1-s;return t*t*t*e}function h_(s,e){let t=1-s;return 3*t*t*s*e}function u_(s,e){return 3*(1-s)*s*s*e}function d_(s,e){return s*s*s*e}function vr(s,e,t,n,i){return l_(s,e)+h_(s,t)+u_(s,n)+d_(s,i)}var ta=class extends bn{constructor(e=new q,t=new q,n=new q,i=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new q){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,i.x,r.x,o.x,a.x),vr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends bn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,i.x,r.x,o.x,a.x),vr(e,i.y,r.y,o.y,a.y),vr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends bn{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends bn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends bn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,i.x,r.x,o.x),_r(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends bn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,i.x,r.x,o.x),_r(e,i.y,r.y,o.y),_r(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new q){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Pd(a,c.x,l.x,h.x,u.x),Pd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new q().fromArray(i))}return this}},oa=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:wi,CubicBezierCurve:ta,CubicBezierCurve3:Ll,EllipseCurve:Ir,LineCurve:na,LineCurve3:Dl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ra}),Nl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new oa[i.type]().fromJSON(i))}return this}},aa=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ia(this.currentPoint.clone(),new q(e,t),new q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ta(this.currentPoint.clone(),new q(e,t),new q(n,i),new q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Ir(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class s extends gt{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ot(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new C,d=new q,f=new C,p=new C,x=new C,m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let S=0;S<=t;S++){let E=n+S*h*i,y=Math.sin(E),P=Math.cos(E);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*P,o.push(u.x,u.y,u.z),d.x=S/t,d.y=T/(e.length-1),a.push(d.x,d.y);let b=c[3*T+0]*y,v=c[3*T+1],_=c[3*T+0]*P;l.push(b,v,_)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let y=E+S*e.length,P=y,T=y+e.length,b=y+e.length+1,v=y+1;r.push(P,T,v),r.push(b,v,T)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var tt=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function S(){let y=new C,P=new C,T=0,b=(t-e)/n;for(let v=0;v<=r;v++){let _=[],M=v/r,w=M*(t-e)+e;for(let L=0;L<=i;L++){let D=L/i,U=D*c+a,F=Math.sin(U),B=Math.cos(U);P.x=w*F,P.y=-M*n+m,P.z=w*B,u.push(P.x,P.y,P.z),y.set(F,b,B).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-M),_.push(p++)}x.push(_)}for(let v=0;v<i;v++)for(let _=0;_<r;_++){let M=x[_][v],w=x[_+1][v],L=x[_+1][v+1],D=x[_][v+1];(e>0||_!==0)&&(h.push(M,w,D),T+=3),(t>0||_!==r-1)&&(h.push(w,L,D),T+=3)}l.addGroup(g,T,0),g+=T}function E(y){let P=p,T=new q,b=new C,v=0,_=y===!0?e:t,M=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),p++;let w=p;for(let L=0;L<=i;L++){let U=L/i*c+a,F=Math.cos(U),B=Math.sin(U);b.x=_*B,b.y=m*M,b.z=_*F,u.push(b.x,b.y,b.z),d.push(0,M,0),T.x=F*.5+.5,T.y=B*.5*M+.5,f.push(T.x,T.y),p++}for(let L=0;L<i;L++){let D=P+L,U=w+L;y===!0?h.push(U,U+1,D):h.push(U+1,U,D),v+=3}l.addGroup(g,v,y===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ul=class s extends gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let E=new C,y=new C,P=new C;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],y),f(t[T+2],P),c(E,y,P,S)}function c(S,E,y,P){let T=P+1,b=[];for(let v=0;v<=T;v++){b[v]=[];let _=S.clone().lerp(y,v/T),M=E.clone().lerp(y,v/T),w=T-v;for(let L=0;L<=w;L++)L===0&&v===T?b[v][L]=_:b[v][L]=_.clone().lerp(M,L/w)}for(let v=0;v<T;v++)for(let _=0;_<2*(T-v)-1;_++){let M=Math.floor(_/2);_%2===0?(d(b[v][M+1]),d(b[v+1][M]),d(b[v][M])):(d(b[v][M+1]),d(b[v+1][M+1]),d(b[v+1][M]))}}function l(S){let E=new C;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let S=new C;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];let y=m(S)/2/Math.PI+.5,P=g(S)/Math.PI+.5;o.push(y,1-P)}p(),u()}function u(){for(let S=0;S<o.length;S+=6){let E=o[S+0],y=o[S+2],P=o[S+4],T=Math.max(E,y,P),b=Math.min(E,y,P);T>.9&&b<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,E){let y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){let S=new C,E=new C,y=new C,P=new C,T=new q,b=new q,v=new q;for(let _=0,M=0;_<r.length;_+=9,M+=6){S.set(r[_+0],r[_+1],r[_+2]),E.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),v.set(o[M+4],o[M+5]),P.copy(S).add(E).add(y).divideScalar(3);let w=m(P);x(T,M+0,S,w),x(b,M+2,E,w),x(v,M+4,y,w)}}function x(S,E,y,P){P<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Hn=class extends aa{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new aa().fromJSON(i))}return this}},f_={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=cf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=y_(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let p=t;p<i;p+=t)u=s[p],d=s[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Lr(r,o,t,a,c,f,0),o}};function cf(s,e,t,n,i){let r,o;if(i===C_(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Id(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Id(r,s[r],s[r+1],o);return o&&Ma(o,o.next)&&(Nr(o),o=o.next),o}function Yi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ma(t,t.next)||wt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&S_(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?m_(s,n,i,r):p_(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Nr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=g_(Yi(s),e,t),Lr(s,e,t,n,i,r,2)):o===2&&x_(s,e,t,n,i,r):Lr(Yi(s),e,t,n,i,r,1);break}}}function p_(s){let e=s.prev,t=s,n=s.next;if(wt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&bs(i,a,r,c,o,l,p.x,p.y)&&wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m_(s,e,t,n){let i=s.prev,r=s,o=s.next;if(wt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,g=Ol(f,p,e,t,n),S=Ol(x,m,e,t,n),E=s.prevZ,y=s.nextZ;for(;E&&E.z>=g&&y&&y.z<=S;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&bs(a,h,c,u,l,d,E.x,E.y)&&wt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&bs(a,h,c,u,l,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&bs(a,h,c,u,l,d,E.x,E.y)&&wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&bs(a,h,c,u,l,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g_(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Ma(i,r)&&lf(i,n,n.next,r)&&Dr(i,r)&&Dr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Nr(n),Nr(n.next),n=s=r),n=n.next}while(n!==s);return Yi(n)}function x_(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w_(o,a)){let c=hf(o,a);o=Yi(o,o.next),c=Yi(c,c.next),Lr(o,e,t,n,i,r,0),Lr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function y_(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=cf(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(T_(l));for(i.sort(__),r=0;r<i.length;r++)t=v_(i[r],t);return t}function __(s,e){return s.x-e.x}function v_(s,e){let t=M_(s,e);if(!t)return e;let n=hf(t,s);return Yi(n,n.next),Yi(t,t.next)}function M_(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&bs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Dr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&E_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function E_(s,e){return wt(s.prev,s,e.prev)<0&&wt(e.next,s,s.next)<0}function S_(s,e,t,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,b_(i)}function b_(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ol(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function T_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bs(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function w_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!A_(s,e)&&(Dr(s,e)&&Dr(e,s)&&R_(s,e)&&(wt(s.prev,s,e.prev)||wt(s,e.prev,e))||Ma(s,e)&&wt(s.prev,s,s.next)>0&&wt(e.prev,e,e.next)>0)}function wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ma(s,e){return s.x===e.x&&s.y===e.y}function lf(s,e,t,n){let i=Ro(wt(s,e,t)),r=Ro(wt(s,e,n)),o=Ro(wt(t,n,s)),a=Ro(wt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ao(s,t,e)||r===0&&Ao(s,n,e)||o===0&&Ao(t,s,n)||a===0&&Ao(t,e,n))}function Ao(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ro(s){return s>0?1:s<0?-1:0}function A_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&lf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Dr(s,e){return wt(s.prev,s,s.next)<0?wt(s,e,s.next)>=0&&wt(s,s.prev,e)>=0:wt(s,e,s.prev)<0||wt(s,s.next,e)<0}function R_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hf(s,e){let t=new Bl(s.i,s.x,s.y),n=new Bl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Id(s,e,t,n){let i=new Bl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function C_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Si=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ld(e),Dd(n,e);let o=e.length;t.forEach(Ld);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Dd(n,t[c]);let a=f_.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ld(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Dd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ca=class s extends gt{constructor(e=new Hn([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:P_,E,y=!1,P,T,b,v;g&&(E=g.getSpacedPoints(h),y=!0,d=!1,P=g.computeFrenetFrames(h,!1),T=new C,b=new C,v=new C),d||(m=0,f=0,p=0,x=0);let _=a.extractPoints(l),M=_.shape,w=_.holes;if(!Si.isClockWise(M)){M=M.reverse();for(let J=0,re=w.length;J<re;J++){let N=w[J];Si.isClockWise(N)&&(w[J]=N.reverse())}}let D=Si.triangulateShape(M,w),U=M;for(let J=0,re=w.length;J<re;J++){let N=w[J];M=M.concat(N)}function F(J,re,N){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(re,N)}let B=M.length,X=D.length;function k(J,re,N){let Ie,se,Me,he=J.x-re.x,ke=J.y-re.y,Se=N.x-J.x,I=N.y-J.y,A=he*he+ke*ke,G=he*I-ke*Se;if(Math.abs(G)>Number.EPSILON){let Z=Math.sqrt(A),te=Math.sqrt(Se*Se+I*I),$=re.x-ke/Z,Le=re.y+he/Z,me=N.x-I/te,be=N.y+Se/te,st=((me-$)*I-(be-Le)*Se)/(he*I-ke*Se);Ie=$+he*st-J.x,se=Le+ke*st-J.y;let oe=Ie*Ie+se*se;if(oe<=2)return new q(Ie,se);Me=Math.sqrt(oe/2)}else{let Z=!1;he>Number.EPSILON?Se>Number.EPSILON&&(Z=!0):he<-Number.EPSILON?Se<-Number.EPSILON&&(Z=!0):Math.sign(ke)===Math.sign(I)&&(Z=!0),Z?(Ie=-ke,se=he,Me=Math.sqrt(A)):(Ie=he,se=ke,Me=Math.sqrt(A/2))}return new q(Ie/Me,se/Me)}let Q=[];for(let J=0,re=U.length,N=re-1,Ie=J+1;J<re;J++,N++,Ie++)N===re&&(N=0),Ie===re&&(Ie=0),Q[J]=k(U[J],U[N],U[Ie]);let ae=[],ie,Pe=Q.concat();for(let J=0,re=w.length;J<re;J++){let N=w[J];ie=[];for(let Ie=0,se=N.length,Me=se-1,he=Ie+1;Ie<se;Ie++,Me++,he++)Me===se&&(Me=0),he===se&&(he=0),ie[Ie]=k(N[Ie],N[Me],N[he]);ae.push(ie),Pe=Pe.concat(ie)}for(let J=0;J<m;J++){let re=J/m,N=f*Math.cos(re*Math.PI/2),Ie=p*Math.sin(re*Math.PI/2)+x;for(let se=0,Me=U.length;se<Me;se++){let he=F(U[se],Q[se],Ie);ne(he.x,he.y,-N)}for(let se=0,Me=w.length;se<Me;se++){let he=w[se];ie=ae[se];for(let ke=0,Se=he.length;ke<Se;ke++){let I=F(he[ke],ie[ke],Ie);ne(I.x,I.y,-N)}}}let it=p+x;for(let J=0;J<B;J++){let re=d?F(M[J],Pe[J],it):M[J];y?(b.copy(P.normals[0]).multiplyScalar(re.x),T.copy(P.binormals[0]).multiplyScalar(re.y),v.copy(E[0]).add(b).add(T),ne(v.x,v.y,v.z)):ne(re.x,re.y,0)}for(let J=1;J<=h;J++)for(let re=0;re<B;re++){let N=d?F(M[re],Pe[re],it):M[re];y?(b.copy(P.normals[J]).multiplyScalar(N.x),T.copy(P.binormals[J]).multiplyScalar(N.y),v.copy(E[J]).add(b).add(T),ne(v.x,v.y,v.z)):ne(N.x,N.y,u/h*J)}for(let J=m-1;J>=0;J--){let re=J/m,N=f*Math.cos(re*Math.PI/2),Ie=p*Math.sin(re*Math.PI/2)+x;for(let se=0,Me=U.length;se<Me;se++){let he=F(U[se],Q[se],Ie);ne(he.x,he.y,u+N)}for(let se=0,Me=w.length;se<Me;se++){let he=w[se];ie=ae[se];for(let ke=0,Se=he.length;ke<Se;ke++){let I=F(he[ke],ie[ke],Ie);y?ne(I.x,I.y+E[h-1].y,E[h-1].x+N):ne(I.x,I.y,u+N)}}}K(),ee();function K(){let J=i.length/3;if(d){let re=0,N=B*re;for(let Ie=0;Ie<X;Ie++){let se=D[Ie];ye(se[2]+N,se[1]+N,se[0]+N)}re=h+m*2,N=B*re;for(let Ie=0;Ie<X;Ie++){let se=D[Ie];ye(se[0]+N,se[1]+N,se[2]+N)}}else{for(let re=0;re<X;re++){let N=D[re];ye(N[2],N[1],N[0])}for(let re=0;re<X;re++){let N=D[re];ye(N[0]+B*h,N[1]+B*h,N[2]+B*h)}}n.addGroup(J,i.length/3-J,0)}function ee(){let J=i.length/3,re=0;ce(U,re),re+=U.length;for(let N=0,Ie=w.length;N<Ie;N++){let se=w[N];ce(se,re),re+=se.length}n.addGroup(J,i.length/3-J,1)}function ce(J,re){let N=J.length;for(;--N>=0;){let Ie=N,se=N-1;se<0&&(se=J.length-1);for(let Me=0,he=h+m*2;Me<he;Me++){let ke=B*Me,Se=B*(Me+1),I=re+Ie+ke,A=re+se+ke,G=re+se+Se,Z=re+Ie+Se;Oe(I,A,G,Z)}}}function ne(J,re,N){c.push(J),c.push(re),c.push(N)}function ye(J,re,N){Re(J),Re(re),Re(N);let Ie=i.length/3,se=S.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);qe(se[0]),qe(se[1]),qe(se[2])}function Oe(J,re,N,Ie){Re(J),Re(re),Re(Ie),Re(re),Re(N),Re(Ie);let se=i.length/3,Me=S.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);qe(Me[0]),qe(Me[1]),qe(Me[3]),qe(Me[1]),qe(Me[2]),qe(Me[3])}function Re(J){i.push(c[J*3+0]),i.push(c[J*3+1]),i.push(c[J*3+2])}function qe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new oa[i.type]().fromJSON(i)),new s(n,e.options)}},P_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new q(r,o),new q(a,c),new q(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-u),new q(d,1-p),new q(x,1-g)]:[new q(a,1-c),new q(h,1-u),new q(f,1-p),new q(m,1-g)]}};function I_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var la=class s extends Ul{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ha=class s extends gt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new C,p=new q;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let S=g+m,E=S,y=S+n+1,P=S+n+2,T=S+1;a.push(E,y,T),a.push(y,P,T)}}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vs=class s extends gt{constructor(e=new Hn([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Si.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let S=p[m];Si.isClockWise(S)===!0&&(p[m]=S.reverse())}let x=Si.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let S=p[m];f=f.concat(S)}for(let m=0,g=f.length;m<g;m++){let S=f[m];i.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,g=x.length;m<g;m++){let S=x[m],E=S[0]+u,y=S[1]+u,P=S[2]+u;n.push(E,y,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function L_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var qi=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],E=g/n,y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let T=P/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+E*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+y,1-E),S.push(l++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let E=h[g][S+1],y=h[g][S],P=h[g+1][S],T=h[g+1][S+1];(g!==0||o>0)&&f.push(E,y,T),(g!==n-1||c<Math.PI)&&f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class s extends gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,S=(i+1)*f+p;o.push(x,m,S),o.push(m,g,S)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ws=class s extends gt{constructor(e=new sa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new q,h=new C,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function x(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),S(),g()}function m(E){h=e.getPointAt(E/t,h);let y=o.normals[E],P=o.binormals[E];for(let T=0;T<=i;T++){let b=T/i*Math.PI*2,v=Math.sin(b),_=-Math.cos(b);c.x=_*y.x+v*P.x,c.y=_*y.y+v*P.y,c.z=_*y.z+v*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let y=1;y<=i;y++){let P=(i+1)*(E-1)+(y-1),T=(i+1)*E+(y-1),b=(i+1)*E+y,v=(i+1)*(E-1)+y;p.push(P,T,v),p.push(T,b,v)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=i;y++)l.x=E/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new oa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var fe=class extends fn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jd,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ct=class extends fe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Co(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function D_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function N_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function uf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends Ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,a=2*t-n;break;case Eu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,c=2*n-t;break;case Eu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let P=0;P!==a;++P)r[P]=g*o[h+P]+S*o[l+P]+E*o[c+P]+y*o[u+P];return r}},zl=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Hl=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&D_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Us;var Ri=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ns;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Tn{};da.prototype.ValueTypeName="color";var ni=class extends Tn{};ni.prototype.ValueTypeName="number";var kl=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},ii=class extends Tn{InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ns;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Tn{};si.prototype.ValueTypeName="vector";var fa=class{constructor(e="",t=-1,n=[],i=Dp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=N_(c);c=Nd(c,1,h),l=Nd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,x){if(f.length!==0){let m=[],g=[];uf(f,m,g,p),m.length!==0&&x.push(new u(d,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let m=[],g=[];for(let S=0;S!==d[p].morphTargets.length;++S){let E=d[p];m.push(E.time),g.push(E.morphTarget===x?1:0)}i.push(new ni(".morphTargetInfluence["+x+"]",m,g))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(si,f+".position",d,"pos",i),n(ii,f+".quaternion",d,"rot",i),n(si,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function U_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return da;case"quaternion":return ii;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function O_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U_(s.type);if(s.times===void 0){let t=[],n=[];uf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Gl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},B_=new Gl,ri=class{constructor(e){this.manager=e!==void 0?e:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},Vl=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends ri{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Zn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){S();function S(){u.read().then(({done:E,value:y})=>{if(E)g.close();else{x+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let T=0,b=h.length;T<b;T++){let v=h[T];v.onProgress&&v.onProgress(P)}g.enqueue(y),S()}},E=>{g.error(E)})}}});return new Response(m)}else throw new Vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{vi.add(e,l);let h=Zn[e];delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Wl=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Sr("img");function c(){h(),vi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Xs=class extends ri{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,o=new Wl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ys=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pa=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rc=new He,Ud=new C,Od=new C,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xl=class extends Or{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ma=class extends Ys{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bd=new He,dr=new C,Cc=new C,Yl=class extends Or{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new q(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(dr),Cc.copy(n.position),Cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cc),n.updateMatrixWorld(),i.makeTranslation(-dr.x,-dr.y,-dr.z),Bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}},qs=class extends Ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ql=class extends Or{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ga=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),vi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(e,c),r.manager.itemStart(e)}};var lh="\\[\\]\\.:\\/",F_=new RegExp("["+lh+"]","g"),hh="[^"+lh+"]",z_="[^"+lh.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",hh),k_=/(WCOD+)?/.source.replace("WCOD",z_),G_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),W_=new RegExp("^"+H_+k_+G_+V_+"$"),X_=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(e){let t=W_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);X_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Kl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zl);function Ea(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new gt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=df(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function df(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new bt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function uh(s,e){if(e===$d)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Br||e===ya){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Br)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Sa=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Pi.extractUrlBase(e);o=Pi.resolveURL(l,this.path)}else o=Pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===xf){try{o[nt.KHR_BINARY_GLTF]=new Dh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new gh;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nh(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Uh;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Oh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Y_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mh=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ki(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qs(h),l.distance=u;break;case"spot":l=new ma(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gh=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Qe))}return Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new q(a,a)}return Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Qe)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ct}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ch=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ph=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ih=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Lh=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let x=new He,m=new C,g=new Ct,S=new C(1,1,1),E=new Zo(p.geometry,p.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),E.setMatrixAt(y,x.compose(m,g,S));for(let y in c)if(y==="_COLOR_0"){let P=c[y];E.instanceColor=new Xi(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);At.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},xf="glTF",Fr=12,ff={JSON:1313821514,BIN:5130562},Dh=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fr,r=new DataView(e,Fr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===ff.JSON){let l=new Uint8Array(e,Fr+o,a);this.content=n.decode(l)}else if(c===ff.BIN){let l=Fr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Fh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Fh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Zs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}u(f)},a,l,jt,d)})})}},Uh=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oh=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},ba=class extends Ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,x=p-l,m=-2*f+3*d,g=f-d,S=1-m,E=g-d+u;for(let y=0;y!==a;y++){let P=o[x+y+a],T=o[x+y+c]*h,b=o[p+y+a],v=o[p+y]*h;r[y]=S*P+E*T+m*b+g*v}return r}},q_=new Ct,Bh=class extends ba{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return q_.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pf={9728:Ft,9729:Yt,9984:jl,9985:mr,9986:Es,9987:Fn},mf={33071:vn,33648:Mr,10497:$t},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K_={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ns},fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),s.DefaultMaterial}function Zi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function J_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j_(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ph(t.attributes):e=s.indices+":"+ph(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ph(s.targets[n]);return e}function ph(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ev=new He,Hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Xs(this.options.manager):this.textureLoader=new ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Zi(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Pi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=dh[i.type],a=Zs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new bt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=dh[i.type],l=Zs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,E=t.cache.get(S);E||(x=new l(a,g*f,i.count*f/h),E=new wr(x,f/h),t.cache.add(S,E)),m=new Ar(E,c,d%f/h,p)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new bt(x,c,p);if(i.sparse!==void 0){let g=dh.SCALAR,S=Zs[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new S(o[1],E,i.sparse.count*g),T=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,v=P.length;b<v;b++){let _=P[b];if(m.setX(_,T[b*c]),c>=2&&m.setY(_,T[b*c+1]),c>=3&&m.setZ(_,T[b*c+2]),c>=4&&m.setW(_,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=pf[d.magFilter]||Yt,h.minFilter=pf[d.minFilter]||Fn,h.wrapS=mf[d.wrapS]||$t,h.wrapT=mf[d.wrapT]||$t,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==Yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let m=new Vt(x);m.needsUpdate=!0,d(m)}),t.load(Pi.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),oi(u,o),u.userData.mimeType=o.mimeType||Q_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Pr,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cr,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return fe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Qe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||fh.OPAQUE;if(h===fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new q(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==xt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qe)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Zi(i,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return gf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=j_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=gf(new gt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Z_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,S=l[f];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Yo(x,S):new Te(x,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?g.geometry=uh(g.geometry,ya):m.mode===wn.TRIANGLE_FAN&&(g.geometry=uh(g.geometry,Br));else if(m.mode===wn.LINES)g=new jo(x,S);else if(m.mode===wn.LINE_STRIP)g=new ks(x,S);else if(m.mode===wn.LINE_LOOP)g=new Qo(x,S);else if(m.mode===wn.POINTS)g=new ea(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&J_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),oi(g,r),m.extensions&&Zi(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Zi(i,u[0],r),u[0];let d=new St;r.extensions&&Zi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Ce.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ti(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ko(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,S=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",S)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let S=0,E=d.length;S<E;S++){let y=d[S],P=f[S],T=p[S],b=x[S],v=m[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let _=n._createAnimationTracks(y,P,T,b,v);if(_)for(let M=0;M<_.length;M++)g.push(_[M])}return new fa(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ev)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Rr:l.length>1?h=new St:l.length===1?h=l[0]:h=new At,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),oi(h,r),r.extensions&&Zi(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new St;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&Zi(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof fn||d instanceof Vt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Li[r.path]===Li.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Li[r.path]){case Li.weights:l=ni;break;case Li.rotation:l=ii;break;case Li.position:case Li.scale:l=si;break;default:switch(n.itemSize){case 1:l=ni;break;case 2:case 3:default:l=si;break}break}let h=i.interpolation!==void 0?K_[i.interpolation]:Us,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+Li[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?Bh:ba;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tv(s,e,t){let n=e.attributes,i=new Sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=zh(Zs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=zh(Zs[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function gf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Fh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),oi(s,e),tv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?$_(s,e.targets,t):s})}var on={electricYellow:"#F4FF00",electricYellowInt:16056064,emeraldGreen:"#00B878",emeraldGreenInt:47224,carbonBlack:"#101010",carbonBlackInt:1052688,industrialWhite:"#EBECE6",industrialWhiteInt:15461606,concreteGrey:"#D9D9D6",concreteGreyInt:14277078},tn=[{index:0,id:"01",slug:"can",name:"THE RECYCLERS",frenchSubtitle:"Canette Aluminium 330 mL",behaviorRule:"Trier les emballages en m\xE9tal, en plastique et en carton ainsi que les papiers dans le bac de tri.",citeoTip:"L\u2019aluminium se recycle \xE0 l\u2019infini : d\xE9posez la canette vid\xE9e en vrac dans le BAC JAUNE !",optimalPortal:"BAC_JAUNE",homeArena:"TRI OR DIE",colorHex:"#F4FF00",colorInt:16056064,modelFile:"assets/models/char_01_can_hero08.glb",heightMeters:1,widthMeters:.66,accessoryAttachY:1,accessoryScale:.84,materialSfx:"impact_alu",animStyle:{bounceFreq:11.5,bounceAmp:.085,tiltSharpness:13,squashAmount:.14,wobbleDecay:6.5},skinNames:["Officiel 330","Danger Stripes","Damier Racing","Split Athl\xE9tique"]},{index:1,id:"02",slug:"pump",name:"THE RELOADERS",frenchSubtitle:"Flacon Pompe Rechargeable",behaviorRule:"Recharger dans le m\xEAme emballage pour limiter le plastique.",citeoTip:"Privil\xE9giez l\u2019\xE9co-recharge dans le m\xEAme flacon ! En fin de vie : direction le BAC JAUNE.",optimalPortal:"REEMPLOI",homeArena:"RECHARGE RUSH",colorHex:"#1062FF",colorInt:1073919,modelFile:"assets/models/char_02_pump.glb",heightMeters:1.18,widthMeters:.63,accessoryAttachY:1.17,accessoryScale:.88,materialSfx:"impact_plastic",animStyle:{bounceFreq:10.2,bounceAmp:.105,tiltSharpness:9.5,squashAmount:.18,wobbleDecay:5.5},skinNames:["Officiel Infini","Damier Cobalt","Ondes Hydro","Split Blanc"]},{index:2,id:"03",slug:"bottle",name:"THE COMEBACKS",frenchSubtitle:"Bouteille Verre Consign\xE9e",behaviorRule:"Pr\xE9f\xE9rer les emballages consign\xE9s pour le r\xE9emploi.",citeoTip:"Rapportez chaque bouteille consign\xE9e dans un point de retour du dispositif. D\xE9posez les emballages en verre non consign\xE9s dans le conteneur \xE0 verre.",optimalPortal:"REEMPLOI",homeArena:"CONSIGNE CIRCUIT",colorHex:"#00B878",colorInt:47224,modelFile:"assets/models/char_03_bottle.glb",heightMeters:1.45,widthMeters:.62,accessoryAttachY:1.44,accessoryScale:.78,materialSfx:"impact_glass",animStyle:{bounceFreq:9.2,bounceAmp:.065,tiltSharpness:7.5,squashAmount:.07,wobbleDecay:4.2},skinNames:["Officiel Consigne","Rayures \xC9meraude","Topo Verre","Split Pro"]},{index:3,id:"04",slug:"jar",name:"THE BULKERS",frenchSubtitle:"Bocal Verre pour le Vrac",behaviorRule:"R\xE9utiliser son propre bocal pour les achats en vrac.",citeoTip:"R\xE9employez vos bocaux en verre pour le vrac : z\xE9ro emballage jetable ! (Verre = jamais au bac jaune).",optimalPortal:"REEMPLOI",homeArena:"VRAC ATTACK",colorHex:"#FF7E0C",colorInt:16743948,modelFile:"assets/models/char_04_jar.glb",heightMeters:1.24,widthMeters:.86,accessoryAttachY:1.24,accessoryScale:1.22,materialSfx:"impact_glass",animStyle:{bounceFreq:8.8,bounceAmp:.06,tiltSharpness:8.2,squashAmount:.08,wobbleDecay:5.8},skinNames:["Officiel Vrac","Damier Silo","Sillons Grain","Split Ambre"]},{index:4,id:"05",slug:"yogurt",name:"THE NAKED PACKS",frenchSubtitle:"Pot Individuel Sans Suremballage",behaviorRule:"Pr\xE9f\xE9rer un produit sans carton de suremballage inutile.",citeoTip:"\xC9vitez le suremballage carton ! Une fois vid\xE9, pot de yaourt et opercule vont s\xE9par\xE9ment au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"UNPACK ZONE",colorHex:"#FA58A8",colorInt:16406696,modelFile:"assets/models/char_05_yogurt.glb",heightMeters:.66,widthMeters:.69,accessoryAttachY:.64,accessoryScale:1.02,materialSfx:"impact_plastic",animStyle:{bounceFreq:13.8,bounceAmp:.115,tiltSharpness:14.5,squashAmount:.19,wobbleDecay:7.2},skinNames:["Officiel Nu","Rubans Pop","Trame Halftone","Split Carbone"]},{index:5,id:"06",slug:"xxl",name:"THE BIG ONES",frenchSubtitle:"Sachet Souple Grand Format XXL",behaviorRule:"Choisir les grands formats adapt\xE9s pour r\xE9duire la mati\xE8re par portion.",citeoTip:"Le grand format r\xE9duit le poids d\u2019emballage ! Tous les sachets et films souples vont d\xE9sormais au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"XXL RUN",colorHex:"#8838FF",colorInt:8927487,modelFile:"assets/models/char_06_xxl_bag.glb",heightMeters:1.65,widthMeters:1.1,accessoryAttachY:1.67,accessoryScale:1.04,materialSfx:"impact_foil_bag",animStyle:{bounceFreq:9.6,bounceAmp:.095,tiltSharpness:8.8,squashAmount:.26,wobbleDecay:4.8},skinNames:["Officiel XXL","\xC9clairs Ultra","Ondes Souples","Split Titan"]}],$i=[{id:"none",nodeName:null,label:"Aucun"},{id:"horns",nodeName:"acc_horns",label:"Cornes \xC9lectriques"},{id:"cap",nodeName:"acc_cap",label:"Casquette 3R"},{id:"headphones",nodeName:"acc_headphones",label:"Casque Pro"},{id:"crown",nodeName:"acc_crown",label:"Couronne Or"},{id:"tophat",nodeName:"acc_tophat",label:"Haut-de-Forme"},{id:"ribbon",nodeName:"acc_ribbon",label:"Bandeau Sport"},{id:"wings",nodeName:"acc_wings",label:"Ailes A\xE9ro"}],kh=[{callsign:"ALU_TURBO",profile:"AGGRESSIVE"},{callsign:"HYDRO_FLOW",profile:"BALANCED"},{callsign:"PUMP_PULSE",profile:"CAUTIOUS"},{callsign:"VERRE_VITESSE",profile:"RISK_TAKER"},{callsign:"RETOUR_PRO",profile:"BALANCED"},{callsign:"SILO_SPRINT",profile:"AGGRESSIVE"},{callsign:"GRAIN_FORCE",profile:"INCONSISTENT"},{callsign:"ZERO_CARTON",profile:"RISK_TAKER"},{callsign:"MINI_POT",profile:"BALANCED"},{callsign:"MAXI_PACK",profile:"CAUTIOUS"},{callsign:"ULTRA_SACHET",profile:"AGGRESSIVE"},{callsign:"TRI_CHAMP",profile:"BALANCED"}];var nv=["precast_color","precast_normal","precast_orm","powder_color","powder_normal","powder_orm","alloy_color","alloy_normal","alloy_orm","rubber_normal","rubber_orm"],yf=nv.map(s=>({key:`industrial_${s}`,file:`assets/textures/env/pass04/${s}.png`,linear:!s.endsWith("_color")}));function _f(s){function e(f){let p=`industrial_${f}`,x=s.get(p);if(!x)throw new Error(`Missing industrial surface texture ${p}`);return x}let t=e("precast_orm"),n=new fe({name:"Precast concrete",map:e("precast_color"),normalMap:e("precast_normal"),normalScale:new q(.62,.62),roughness:1,roughnessMap:t,aoMap:t,aoMapIntensity:.78,metalness:0,envMapIntensity:.9}),i=n.clone();i.name="Warm precast concrete",i.color.setHex(15656149);let r={map:e("powder_color"),normalMap:e("powder_normal"),roughnessMap:e("powder_orm"),metalness:.06,envMapIntensity:1.08},o=new fe({...r,name:"Textured charcoal powder coat",color:4411729,normalScale:new q(.68,.68),roughness:1}),a=new ct({...r,name:"Emerald machine enamel",color:on.emeraldGreenInt,normalScale:new q(.39,.39),roughness:.78,clearcoat:.34,clearcoatRoughness:.28}),c=new fe({...r,name:"Safety yellow powder coat",color:on.electricYellowInt,normalScale:new q(.34,.34),roughness:.76}),l=new ct({...r,name:"Industrial white folded cladding",color:14804191,normalScale:new q(.38,.38),roughness:.88,clearcoat:.19,clearcoatRoughness:.39}),h=new ct({name:"Directional brushed alloy",color:14804198,map:e("alloy_color"),normalMap:e("alloy_normal"),normalScale:new q(.46,.68),roughness:.85,roughnessMap:e("alloy_orm"),metalness:.92,anisotropy:.37,envMapIntensity:1.42}),u=new ct({name:"Solar-control industrial glazing",color:3560026,roughness:.175,ior:1.54,specularIntensity:1,clearcoat:.47,clearcoatRoughness:.145,envMapIntensity:1.56}),d=new fe({name:"Moulded industrial rubber",color:2436395,normalMap:e("rubber_normal"),normalScale:new q(.68,.68),roughness:1,roughnessMap:e("rubber_orm"),metalness:0,envMapIntensity:.58});return{concrete:n,concreteWarm:i,structure:o,enamel:a,safety:c,alloy:h,cladding:l,glass:u,rubber:d}}var iv=["Kit_Crate_Yellow","Kit_Crate_Emerald","Kit_Pipe_Cluster","Kit_Floodlight_Mast","Kit_Speaker_Mast","Kit_Conveyor_End","Kit_Curved_Viaduct_Arch"],Ta=class{gltfLoader=new Sa;texLoader=new Xs;async loadAll(e){let t=new Map,n=new Map,i=new Map,r=new Map,o=new Map,a=[...yf,{key:"start07_bounce_grid",file:"assets/textures/env/start07-bounce-grid.png",clampV:!0},{key:"start07_bounce_ramp",file:"assets/textures/env/start07-bounce-ramp.png",clampV:!0},{key:"concrete_track_norm",file:"assets/textures/env/concrete_track_norm.png",linear:!0},{key:"concrete_track_rough",file:"assets/textures/env/concrete_track_rough.png",linear:!0},{key:"concrete_wall",file:"assets/textures/env/concrete_wall.png"},{key:"concrete_wall_norm",file:"assets/textures/env/concrete_wall_norm.png",linear:!0},{key:"window_industrial_glow",file:"assets/textures/env/window_industrial_glow.png"},{key:"foil_crinkle_norm",file:"assets/textures/env/foil_crinkle_norm.png",linear:!0},{key:"sweeper_zone_decal",file:"assets/textures/env/sweeper_zone_decal.png"},{key:"sky_atmosphere",file:"assets/textures/env/sky_atmosphere.png",clampV:!0},{key:"finish_checkered",file:"assets/textures/env/finish_checkered.png"},{key:"conveyor_belt",file:"assets/textures/env/conveyor_belt.png"},{key:"conveyor_belt_norm",file:"assets/textures/env/conveyor_belt_norm.png",linear:!0},{key:"conveyor_reverse",file:"assets/textures/env/conveyor_reverse.png"},{key:"boost_pad",file:"assets/textures/env/boost_pad.png"},{key:"hazard_stripes",file:"assets/textures/env/hazard_stripes.png"},{key:"sign_chevrons",file:"assets/textures/env/sign_chevrons.png"},{key:"billboard_pack_attack",file:"assets/textures/env/billboard_pack_attack.png"},{key:"portal_bac_jaune",file:"assets/textures/env/portal_bac_jaune.png"},{key:"portal_reemploi",file:"assets/textures/env/portal_reemploi.png"},{key:"portal_optique",file:"assets/textures/env/portal_optique.png"}],c=tn.length+10+tn.length*4+a.length,l=0,h=T=>{l+=1,e?.(Math.min(100,Math.round(l/c*100)),T)};await Promise.all(tn.map(async T=>{let b=await this.gltfLoader.loadAsync(T.modelFile);t.set(T.id,b.scene),h(`Mod\xE8le ${T.name}`)}));let[u,d,f,p,x,m,g,S,E,y]=await Promise.all([this.gltfLoader.loadAsync("assets/models/accessories.glb").then(T=>(h("Accessoires"),T)),this.gltfLoader.loadAsync("assets/models/robot_arm_sorter.glb").then(T=>(h("Bras Robotis\xE9"),T)),this.gltfLoader.loadAsync("assets/models/fan_propeller.glb").then(T=>(h("Ventilateur G\xE9ant"),T)),this.gltfLoader.loadAsync("assets/models/spinner_sweeper.glb").then(T=>(h("Obstacle Rotatif"),T)),this.gltfLoader.loadAsync("assets/models/industrial_kit.glb").then(T=>(h("Architecture Industrielle"),T)),this.gltfLoader.loadAsync("assets/models/descent_receiving_drum.glb").then(T=>(h("Tambour de r\xE9ception"),T)),this.gltfLoader.loadAsync("assets/models/descent_granulator.glb").then(T=>(h("Granulateur"),T)),this.gltfLoader.loadAsync("assets/models/start06_banks.glb").then(T=>(h("Terrasses de tri"),T)),this.gltfLoader.loadAsync("assets/models/start08_arch.glb").then(T=>(h("Portique TRI OR DIE"),T)),this.gltfLoader.loadAsync("assets/models/start08_robots.glb").then(T=>(h("Bras de tri de la grille"),T))]);for(let T of $i){if(!T.nodeName)continue;let b=u.scene.getObjectByName(T.nodeName);b&&n.set(T.id,b)}for(let T of iv){let b=x.scene.getObjectByName(T);b&&(b.position.set(0,0,0),i.set(T,b))}let P=[];for(let T of tn)for(let b=0;b<4;b++){let v=`${T.id}_${b}`,_=T.slug==="can"&&b===0?"skin_01_hero08.png":`skin_${v}.png`;P.push(this.texLoader.loadAsync(`assets/textures/skins/${_}`).then(M=>{M.colorSpace=Qe,M.flipY=!1,M.wrapS=$t,M.wrapT=vn,M.anisotropy=8,r.set(v,M),h(`Skin ${v}`)}))}return await Promise.all(P),await Promise.all(a.map(async T=>{let b=await this.texLoader.loadAsync(T.file);b.colorSpace=T.linear?_n:Qe,b.wrapS=$t,b.wrapT=T.clampV?vn:$t,b.anisotropy=8,o.set(T.key,b),h(T.key)})),{characterTemplates:t,accessoryTemplates:n,robotArmTemplate:d.scene,fanTemplate:f.scene,startingGrid:{banks:S.scene,arch:E.scene,robots:y.scene},descentReceiver:m.scene,descentGranulator:g.scene,sweeperTemplate:p.scene,industrialKit:i,skinTextures:r,envTextures:o}}};var wa=class{ctx=null;masterGain=null;musicGain=null;sfxGain=null;buffers=new Map;currentMusicSource=null;currentMusicKey=null;windSource=null;windGain=null;masterVol=.85;musicVol=.58;sfxVol=.82;muted=!1;audioFiles={music_menu:"assets/audio/music_menu.mp3",music_race:"assets/audio/music_race.mp3",impact_alu:"assets/audio/impact_alu.mp3",impact_glass:"assets/audio/impact_glass.mp3",impact_plastic:"assets/audio/impact_plastic.mp3",impact_foil_bag:"assets/audio/impact_foil_bag.mp3",jump:"assets/audio/jump.mp3",land:"assets/audio/land.mp3",dash:"assets/audio/dash.mp3",boost_pad:"assets/audio/boost_pad.mp3",sort_success:"assets/audio/sort_success.mp3",sort_wrong:"assets/audio/sort_wrong.mp3",countdown_beep:"assets/audio/countdown_beep.mp3",countdown_go:"assets/audio/countdown_go.mp3",checkpoint:"assets/audio/checkpoint.mp3",respawn:"assets/audio/respawn.mp3",finish_fanfare:"assets/audio/finish_fanfare.mp3",ui_hover:"assets/audio/ui_hover.mp3",ui_click:"assets/audio/ui_click.mp3",wind_descent:"assets/audio/wind_descent.mp3"};rawArrayBuffers=new Map;async preload(){await Promise.all(Object.entries(this.audioFiles).map(async([t,n])=>{try{let i=await fetch(n);i.ok&&this.rawArrayBuffers.set(t,await i.arrayBuffer())}catch{}}));let e=()=>{this.ensureContext()};window.addEventListener("pointerdown",e,{once:!1}),window.addEventListener("keydown",e,{once:!1})}ensureContext(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.syncGains(),this.decodeAllLoaded()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}async decodeAllLoaded(){if(this.ctx){for(let[e,t]of this.rawArrayBuffers.entries())if(!this.buffers.has(e))try{let n=await this.ctx.decodeAudioData(t.slice(0));this.buffers.set(e,n)}catch{}this.currentMusicKey&&!this.currentMusicSource&&this.playMusic(this.currentMusicKey)}}syncGains(){if(!this.masterGain||!this.musicGain||!this.sfxGain||!this.ctx)return;let e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.musicGain.gain.setTargetAtTime(this.musicVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}playMusic(e){if(this.currentMusicKey=e,!this.ensureContext()||!this.ctx||!this.musicGain)return;let t=this.buffers.get(e);if(!t)return;if(this.currentMusicSource){try{this.currentMusicSource.stop()}catch{}this.currentMusicSource.disconnect(),this.currentMusicSource=null}let n=this.ctx.createBufferSource();n.buffer=t,n.loop=!0,n.connect(this.musicGain),n.start(0),this.currentMusicSource=n}playSfx(e,t=1,n=1){if(!this.ensureContext()||!this.ctx||!this.sfxGain)return;let i=this.buffers.get(e);if(!i)return;let r=this.ctx.createBufferSource();r.buffer=i,r.playbackRate.value=n;let o=this.ctx.createGain();o.gain.value=t,r.connect(o),o.connect(this.sfxGain),r.start(0)}updateSpeedWind(e,t){if(!this.ctx||!this.sfxGain)return;let n=this.buffers.get("wind_descent");if(!n)return;(!this.windSource||!this.windGain)&&(this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,this.windGain.connect(this.sfxGain),this.windSource=this.ctx.createBufferSource(),this.windSource.buffer=n,this.windSource.loop=!0,this.windSource.connect(this.windGain),this.windSource.start(0));let i=Math.max(0,Math.min(1,(e-14.5)/11)),r=t?Math.max(.28,i*.65):i*.35;this.windGain.gain.setTargetAtTime(r,this.ctx.currentTime,.08),this.windSource.playbackRate.setTargetAtTime(.85+i*.55,this.ctx.currentTime,.08)}};var zr=[[42,0],[102,-52],[157,5],[230,5],[304,-86],[403,-86],[490,-176],[591,-176],[675,-85],[778,-85],[866,0],[965,0],[1023,54],[1083,-29],[1157,78],[1230,92],[1420,92]];function Gh(s){for(let e=1;e<zr.length;e++){let[t,n]=zr[e];if(s>t)continue;let[i,r]=zr[e-1],o=Math.max(0,(s-i)/(t-i)),a=o*o*(3-2*o);return(r+(n-r)*a)*Math.PI/180}return zr[zr.length-1][1]*Math.PI/180}var Di=new Float64Array(1379),$s=new Float64Array(Di.length);$s[0]=-42;for(let s=1;s<Di.length;s++){let e=Gh(42+s-.5);Di[s]=Di[s-1]-Math.sin(e),$s[s]=$s[s-1]-Math.cos(e)}function Vh(s){let e=-s;if(e<=42)return{x:0,z:s,yaw:0};let t=Math.min(Di.length-2,Math.floor(e)-42),n=e-42-t;return{x:Di[t]+(Di[t+1]-Di[t])*n,z:$s[t]+($s[t+1]-$s[t])*n,yaw:Gh(e)}}function kn(s){return-s<=42?0:Gh(-s)}function Nt(s,e,t,n){let i=Vh(n);return s.set(i.x+Math.cos(i.yaw)*e,t,i.z-Math.sin(i.yaw)*e),s}function Js(s,e){let t=(kn(e-.35)-kn(e+.35))/.7;return Math.max(.55,1+s*t)}var Wh=[{id:1,name:"GRILLE DE D\xC9PART",subtitle:"TRI OR DIE \xB7 AR\xC8NE 01",zStart:19,zEnd:-36},{id:2,name:"CHICANES M\xC9CANIQUES",subtitle:"CELLULES DE COMPRESSION",zStart:-36,zEnd:-158},{id:3,name:"CONVOYEURS CROIS\xC9S",subtitle:"CONTREFLUX ET PASSERELLE EXPRESS",zStart:-158,zEnd:-296},{id:4,name:"GALERIES DE LEVAGE",subtitle:"PONTS MOBILES ET VOIES LAT\xC9RALES",zStart:-296,zEnd:-434},{id:5,name:"USINE DE TRI ROBOTIS\xC9E",subtitle:"PORTIQUES CITEO 3R",zStart:-434,zEnd:-604},{id:6,name:"VIRAGES DU COMPACTEUR",subtitle:"CROISEMENTS \xC0 ROULEAUX",zStart:-604,zEnd:-796},{id:7,name:"ASCENSION M\xC9CANIQUE",subtitle:"ESCALADE +32 M\xC8TRES",zStart:-796,zEnd:-964},{id:8,name:"LA DESCENTE \xC9CRASANTE",subtitle:"PLONG\xC9E HAUTE VITESSE",zStart:-964,zEnd:-1156},{id:9,name:"SPRINT FINAL & ARRIV\xC9E",subtitle:"QUALIFICATION FINALE",zStart:-1156,zEnd:-1385}];var Mf=-6.65,vf=7.8,Ef=[4,2,6,0,7,8,10,1,3,5,9,11],Aa=[...[-3.99,-2.66,-1.33,0,1.33,2.66,3.99].map(s=>({x:s,z:10.6})),...[-5.68,-3.42,-1.14,1.16,3.35].map(s=>({x:s,z:6.5}))],Tt=-1335;function Be(s,e,t,n,i,r,o,a,c=0,l="LR",h=!1,u=0){let d=c<0||u!==0?"conveyor_fwd":c>0?"conveyor_rev":h?"downhill":"concrete";return{id:s,section:e,xCenter:i,width:r,zStart:t,zEnd:n,yStart:o,yEnd:a,surface:d,conveyorVelZ:c,conveyorVelX:u,hasLeftRail:l.includes("L"),hasRightRail:l.includes("R"),isDownhill:h}}var Pt=[{id:"s1_start",section:1,xCenter:0,width:2*vf,zStart:19,zEnd:-10,yStart:0,yEnd:0,surface:"start_grid",hasLeftRail:!0,hasRightRail:!0},{id:"s1_ascent",section:1,xCenter:0,width:2*vf,zStart:-10,zEnd:-23,yStart:0,yEnd:3,surface:"start_ramp",hasLeftRail:!0,hasRightRail:!0},{id:"s1_land",section:1,xCenter:0,width:22,zStart:-23,zEnd:-36,yStart:3,yEnd:3,surface:"concrete",hasLeftRail:!0,hasRightRail:!0},Be("s2_drop",2,-36,-56,0,15,3,0),Be("s2_machine_run",2,-56,-102,-.8,13.8,0,0),Be("s2_cross_load",2,-102,-122,0,14,0,0,0,"LR",!1,2.8),Be("s2_roller_rise",2,-122,-144,1.2,13.8,0,2),Be("s2_split_apron",2,-144,-162,0,17.4,2,2),Be("s3_conv_L",3,-162,-250,-5.5,5.9,2,2,-3.25,"L"),Be("s3_conv_R",3,-162,-203,5.5,6.2,2,2,-1.5,"R"),Be("s3_conv_R_reverse",3,-208,-250,5.5,6.2,2,2,1.75,"R"),Be("s3_transfer",3,-202.9,-208.1,2.4,12.3,2,2,0,"R",!1,-2.9),Be("s3_short_launch",3,-162,-186,0,4.6,2,3.2,-3.6,""),Be("s3_short_span",3,-190,-224,0,4.6,3.48,3.65,-4.8,""),Be("s3_short_return",3,-228,-254,0,4.6,3.4,2.35,-4.4,""),Be("s3_lower_feed",3,-250,-270,0,17.4,2,4),Be("s3_gate_deck",3,-270,-298,0,19,4,4),...[-4.9,4.9].flatMap((s,e)=>[Be(`s4_gallery_${e}`,4,-298,-337,s,5.8,4,4.6,e?-1.5:-2,e?"R":"L"),Be(`s4_gallery_rise_${e}`,4,-337,-382,s,5.8,4.6,6.5,0,e?"R":"L"),Be(`s4_gallery_out_${e}`,4,-382,-405,s,6.1,6.5,6.6,-2.1,e?"R":"L")]),Be("s4_short_in",4,-298,-321,0,4.5,4,5.1,-3.5,""),Be("s4_short_bridge",4,-354,-375,0,4.6,5.8,6.4,-4.4,""),Be("s4_short_out",4,-379,-407,0,4.6,6.48,6.6,-4.2,""),Be("s4_factory_dock",4,-405,-434,0,20.4,6.6,7),Be("s5_hall_in",5,-434,-516,0,20.8,7,7),Be("s5_belt_C",5,-439,-522,0,4.8,7.07,7.07,-3.2,""),Be("s5_hall_gates",5,-516,-574,0,26,7,7),...[-8.5,8.5].map((s,e)=>Be(`s5_belt_feed_${e}`,5,-516,-545,s,4.9,7.05,7.26,-2.25,"")),Be("s5_exit_ramp",5,-574,-604,0,16,7,9),Be("s6_approach",6,-604,-640,.9,14.3,9,9.5),Be("s6_cross_A",6,-640,-652,.9,14.3,9.5,9.7,0,"LR",!1,-3.6),Be("s6_collar",6,-652,-689,2.3,13.5,9.7,10.2),Be("s6_transfer_pit",6,-689,-716,0,17,10.2,10.5),Be("s6_cross_B",6,-716,-729,-1.3,14.5,10.5,10.6,0,"LR",!1,4),Be("s6_outfeed",6,-729,-765,-1.3,13.5,10.6,11),Be("s6_service_dock",6,-765,-796,0,15.8,11,11),...[-4.6,4.6].map((s,e)=>Be(`s7_hoist_lower_${e}`,7,-796,-844,s,6.3,11,18,e?-3.3:-3.8,e?"R":"L")),Be("s7_short_lift_in",7,-796,-817,0,3.7,11,14.45,-4.5,""),Be("s7_short_lift_out",7,-821,-844,0,3.7,14.65,18,-4.5,""),Be("s7_terrace",7,-844,-867,0,16,18,18),Be("s7_stairs_left",7,-867,-916,-4.3,6.4,18,25,-3.9,"L"),Be("s7_stairs_right",7,-867,-916,4.3,6.4,18,25,-2.4,"R"),Be("s7_upper_exchange",7,-916,-931,0,15.9,25,25),Be("s7_hoist_ramp",7,-931,-950,-.8,13.2,25,32,-3.5),Be("s7_summit",7,-950,-964,0,16.4,32,32),Be("s8_crest",8,-964,-983,0,16.4,32,29.8,0,"LR",!0),Be("s8_bank_L",8,-983,-1044,-4.5,6.8,29.8,18.1,0,"L",!0),Be("s8_bank_R",8,-983,-1044,4.5,6.8,29.8,18.1,-2.2,"R",!0),Be("s8_short_drop",8,-987,-1008,0,3.8,29.12,25,-4,"",!0),Be("s8_short_land",8,-1012,-1046,0,3.8,23.85,17.6,-4,"",!0),Be("s8_exchange",8,-1044,-1074,0,16.3,18.1,12.35,0,"LR",!0),Be("s8_sluice",8,-1074,-1118,1.3,14.1,12.35,3.85,0,"LR",!0),Be("s8_runoff",8,-1118,-1141,-.8,15.1,3.85,2.15,0,"LR",!0),Be("s8_final_collar",8,-1141,-1156,0,17,2.15,2),Be("s9_entry",9,-1156,-1188,0,17,2,2),Be("s9_side_L",9,-1188,-1248,-5.35,6.1,2,2,-1.1,"L"),Be("s9_side_R",9,-1188,-1248,5.35,6.1,2,2,-1.1,"R"),Be("s9_short_C",9,-1192.2,-1243.8,0,4.2,2.55,2.55,-4.6,""),Be("s9_rise",9,-1248,-1320,0,20.6,2,4),{...Be("s9_finish",9,-1320,-1385,0,22,4,4),surface:"finish"}],ai=[{id:"mp_short_shuttle",xBase:0,yBase:5.27,zStart:-324.3,zEnd:-337.5,width:4.5,moveAxis:"x",amplitude:1.18,freq:.31,phase:.3},{id:"mp_short_lift",xBase:0,yBase:5.49,zStart:-340.7,zEnd:-351,width:4.55,moveAxis:"y",amplitude:.31,freq:.45,phase:1.1}],Ji=[{id:"b_s2_1",x:-4.5,yBase:1.65,z:-45,width:4.6,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_2",x:4.6,yBase:0,z:-72,width:4.5,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_3",x:-3.9,yBase:0,z:-96,width:3.7,height:1.2,depth:1.5,style:"emerald"},{id:"b_s3_h1",x:-5.5,yBase:2,z:-186,width:3.25,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h2",x:-5.6,yBase:2,z:-230,width:3.75,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h3",x:0,yBase:3.55,z:-212,width:3.1,height:.65,depth:.8,style:"emerald"},{id:"b_s5_divL",x:-4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s5_divR",x:4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s6_1",x:6.5,yBase:9.9,z:-668,width:3.2,height:2,depth:1.6,style:"hazard"},{id:"b_s6_2",x:-5.8,yBase:10.75,z:-746,width:3.25,height:2,depth:1.6,style:"hazard"},{id:"b_s8_1",x:-6.65,yBase:26.9,z:-998,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_2",x:6.6,yBase:21.96,z:-1024,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_3",x:0,yBase:16.56,z:-1052,width:3.8,height:2.2,depth:1.6,style:"emerald"},{id:"b_s8_4L",x:-4.8,yBase:10.8,z:-1082,width:2.7,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_4R",x:6.7,yBase:10.8,z:-1082,width:2.5,height:2.2,depth:1.6,style:"hazard"}],ji=[{id:"sw_s2_1",x:0,yBase:3,z:-30,armRadius:4.15,angularVel:1.75},{id:"sw_s2_2",x:-2.9,yBase:0,z:-84,armRadius:2.35,angularVel:-1.85},{id:"sw_s3_R",x:6.7,yBase:2,z:-216,armRadius:2.05,angularVel:2.05,scale:.76},{id:"sw_s6_E",x:-2.4,yBase:9.75,z:-656,armRadius:2.75,angularVel:-1.9},{id:"sw_s6_W",x:2.9,yBase:10.66,z:-735,armRadius:2.55,angularVel:1.9},{id:"sw_s7_1",x:-4.7,yBase:18,z:-854,armRadius:2.8,angularVel:1.95},{id:"sw_s8_1",x:-5.8,yBase:24.43,z:-1011,armRadius:2.25,angularVel:2.15},{id:"sw_s8_2",x:4.2,yBase:13.51,z:-1068,armRadius:3.2,angularVel:-2.2},{id:"sw_s9_L",x:-6.7,yBase:2,z:-1218,armRadius:2,angularVel:2.1,scale:.78},{id:"sw_s9_R",x:6.7,yBase:2,z:-1218,armRadius:2,angularVel:-2.1,scale:.78}],ci=[{id:"cargo_s3_merge",cargo:"CARDBOARD",xBase:.2,yBase:2,z:-206,width:1.85,height:.8,depth:1.4,amplitudeX:4.8,freq:.31,phase:.8},{id:"cargo_s3_left",cargo:"CARDBOARD",xBase:-5.7,yBase:2,z:-177,width:1.35,height:.82,depth:1.35,amplitudeX:1.4,freq:.34,phase:1.4},{id:"pb_s2_1",cargo:"CARDBOARD",xBase:-1.1,yBase:0,z:-111,width:2.25,height:.91,depth:1.45,amplitudeX:4.2,freq:.32,phase:0},{id:"pb_s2_2",cargo:"CARDBOARD",xBase:1.4,yBase:0,z:-120,width:2.45,height:.92,depth:1.5,amplitudeX:3.9,freq:.37,phase:3.14},{id:"pb_s5_1",cargo:"CARDBOARD",xBase:-6,yBase:7,z:-464,width:2.6,height:1,depth:1.6,amplitudeX:4.5,freq:.5,phase:.5},{id:"pb_s5_2",cargo:"CARDBOARD",xBase:6,yBase:7,z:-504,width:2.4,height:.94,depth:1.6,amplitudeX:4.5,freq:.5,phase:3.6},{id:"pb_s6_C",cargo:"CARDBOARD",xBase:0,yBase:10.55,z:-722,width:2.65,height:.88,depth:1.55,amplitudeX:5.1,freq:.3,phase:1.2},{id:"pb_s7_1",cargo:"CARDBOARD",xBase:-4.8,yBase:19.86,z:-880,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:0},{id:"pb_s7_2",cargo:"CARDBOARD",xBase:4.8,yBase:22.43,z:-898,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:3.14},{id:"pb_s7_3",cargo:"CARDBOARD",xBase:0,yBase:25,z:-922,width:2.45,height:.9,depth:1.5,amplitudeX:4.5,freq:.35,phase:1.57},{id:"pb_s8_cargo",cargo:"CARDBOARD",xBase:2.5,yBase:7.71,z:-1098,width:2,height:.81,depth:1.5,amplitudeX:4.4,freq:.34,phase:2.2}],Qi=[{id:"rol_s6_E",x:5.5,yCenter:10.29,z:-680,width:5.8,radius:.52,spinSpeed:5.5},{id:"rol_s6_W",x:-4.5,yCenter:11.25,z:-758,width:5.6,radius:.52,spinSpeed:-5.5},{id:"rol_s7_1",x:4.6,yCenter:14.05,z:-814,width:4.2,radius:.54,spinSpeed:5.5},{id:"rol_s7_2",x:-4.6,yCenter:16.65,z:-832,width:4.2,radius:.54,spinSpeed:-5.5}],es=[{id:"rob_start_L",xBase:-13.2,yBase:2.2,zBase:-9.5,facingYaw:-1.15,sweepAmpYaw:.45,freq:.35,phase:0,reachRadius:3.6,decorativeOnly:!0},{id:"rob_start_R",xBase:13.2,yBase:2.2,zBase:-9.5,facingYaw:1.15,sweepAmpYaw:.45,freq:.35,phase:2.1,reachRadius:3.6,decorativeOnly:!0},{id:"rob_s5_1",xBase:-8.6,yBase:7,zBase:-454,facingYaw:Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:0,reachRadius:3.5},{id:"rob_s5_2",xBase:8.6,yBase:7,zBase:-480,facingYaw:-Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:1.8,reachRadius:3.5},{id:"rob_s5_3",xBase:-8.6,yBase:7,zBase:-508,facingYaw:Math.PI*.5,sweepAmpYaw:.75,freq:.5,phase:3.1,reachRadius:3.5},{id:"rob_s5_4",xBase:0,yBase:7,zBase:-528,facingYaw:0,sweepAmpYaw:.95,freq:.54,phase:.9,reachRadius:3.4}],Hr=[{id:"fan_s2_scenic",x:-14.2,yBase:1,z:-68,rotY:1.35,spinSpeed:4.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s4_L",x:-13.5,yBase:4.2,z:-338,rotY:1.57,spinSpeed:4.8,windForceX:2.4,windForceZ:0,windRange:14},{id:"fan_s4_R",x:13.5,yBase:5.4,z:-366,rotY:-1.57,spinSpeed:4.8,windForceX:-2.4,windForceZ:0,windRange:14},{id:"fan_s6_E",x:20.5,yBase:9.8,z:-668,rotY:-1.57,spinSpeed:5.2,windForceX:-3.2,windForceZ:0,windRange:15},{id:"fan_s7_wind",x:-12.8,yBase:18,z:-854,rotY:1.57,spinSpeed:5.4,windForceX:3.4,windForceZ:0,windRange:16},{id:"fan_s8_L",x:-14.5,yBase:20,z:-1036,rotY:.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s8_R",x:14.5,yBase:10,z:-1090,rotY:-.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0}],ts=[{id:"bp_s2_apex",x:-3.2,y:.04,z:-70,width:3.4,length:4.8},{id:"bp_s3_mid",x:0,y:3.02,z:-236,width:3.6,length:4.8},{id:"bp_s4_risk",x:0,y:6.13,z:-364,width:3.4,length:4.6},{id:"bp_s6_apex",x:4.1,y:9.96,z:-668,width:3.4,length:4.8},{id:"bp_s7_top",x:0,y:32.04,z:-958,width:4.4,length:4.8},{id:"bp_s8_1",x:5.6,y:28.1,z:-992,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_2",x:-5.6,y:19.67,z:-1036,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_3",x:1.3,y:10.28,z:-1085,width:4,length:5.6,slopePitchRad:-.19},{id:"bp_s9_short",x:0,y:2.65,z:-1218,width:3.6,length:5},{id:"bp_s9_finL",x:-5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028},{id:"bp_s9_finR",x:5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028}],nn=[{id:"sp_s3_jaune",x:-5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s3_reemploi",x:5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s5_jaune",x:-8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s5_optique",x:0,yBase:7,z:-550,width:7.2,height:5.2,kind:"OPTIQUE",label:"TRI OPTIQUE"},{id:"sp_s5_reemploi",x:8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s9_jaune",x:-5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s9_reemploi",x:5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"REEMPLOI",label:"R\xC9EMPLOI"}],kr=[{id:"tok_01",x:4.2,y:2.675,z:-42},{id:"tok_02",x:-4.2,y:.8,z:-70},{id:"tok_03",x:0,y:2.8,z:-140},{id:"tok_04",x:-7.6,y:2.9,z:-172},{id:"tok_05",x:7.6,y:2.9,z:-192},{id:"tok_06",x:0,y:2.9,z:-220},{id:"tok_07",x:-6.4,y:5.2,z:-312},{id:"tok_08",x:6.4,y:5.2,z:-312},{id:"tok_09",x:0,y:6.5,z:-364},{id:"tok_10",x:-5.2,y:7.9,z:-468},{id:"tok_11",x:5.2,y:7.9,z:-498},{id:"tok_12",x:0,y:7.9,z:-518},{id:"tok_13",x:9,y:10.6,z:-662},{id:"tok_14",x:-9,y:11.6,z:-742},{id:"tok_15",x:-7.8,y:15.2,z:-820},{id:"tok_16",x:7.8,y:15.2,z:-820},{id:"tok_17",x:0,y:22.2,z:-888},{id:"tok_18",x:-4.5,y:24.8,z:-1006},{id:"tok_19",x:4.5,y:15.5,z:-1058},{id:"tok_20",x:0,y:3.5,z:-1218}],li=[{index:0,name:"Grille de D\xE9part",zTrigger:16,respawnX:0,respawnY:.6,respawnZ:10},{index:1,name:"Sortie des Chicanes",zTrigger:-142,respawnX:0,respawnY:2.6,respawnZ:-140},{index:2,name:"Ponts Convoyeurs",zTrigger:-278,respawnX:0,respawnY:4.6,respawnZ:-276},{index:3,name:"Usine de Tri CITEO",zTrigger:-422,respawnX:0,respawnY:7.6,respawnZ:-420},{index:4,name:"Virages du Compacteur",zTrigger:-594,respawnX:0,respawnY:9.6,respawnZ:-592},{index:5,name:"Pied de l\u2019Ascension",zTrigger:-788,respawnX:0,respawnY:11.6,respawnZ:-786},{index:6,name:"Sommet +32m (Descente)",zTrigger:-954,respawnX:0,respawnY:32.6,respawnZ:-954},{index:7,name:"Sprint Final",zTrigger:-1150,respawnX:0,respawnY:2.6,respawnZ:-1150}];var sv=new Ti(-1,1,1,-1,0,1),Xh=class extends gt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},rv=new Xh,js=class{constructor(e){this._mesh=new Te(rv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yh=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ov=`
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
`,av=`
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
`,cv=`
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
`,Ra=class{color=new un(1,1,{type:Ii,samples:4,depthTexture:new Hs(1,1,ti)});contact=new un(1,1,{minFilter:Ft,magFilter:Ft,depthBuffer:!1});reflection=new un(1,1,{type:Ii,depthBuffer:!1,minFilter:Yt,magFilter:Yt});reflectionMaterial;gloss;clearColor=new ue;depthPixel=new q;contactPixel=new q;reflectionPixel=new q;focusBand=new C;blurBand=new C;blurPixelDensity=1;projectionScale=new q;ambient;output;deckProbes=Pt.filter(e=>e.surface==="start_grid"||e.surface==="start_ramp"||e.isDownhill).flatMap(e=>{let t=e.zStart-e.zEnd,n=e.isDownhill?Math.ceil(t/4):1,i=(e.yEnd-e.yStart)/-t;return Array.from({length:n},(r,o)=>{let a=e.zStart-t*(o+.5)/n,c=Nt(new C,e.xCenter,e.yStart+i*(a-e.zStart),a),l=kn(a);return{station:a,center:new ot(c.x,c.y,c.z,t*.5/n+.16),frame:new ot(Math.cos(l),Math.sin(l),e.width*.5,i)}})});station=0;probeBand=1/0;constructor(e){this.ambient=new js(new Jt({vertexShader:Yh,fragmentShader:ov,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{cameraDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},depthPixel:{value:this.depthPixel},projectionScale:{value:this.projectionScale},startContact:{value:0}}})),this.reflectionMaterial=new Jt({vertexShader:Yh,fragmentShader:av,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},projection:{value:e.projectionMatrix},cameraWorld:{value:e.matrixWorld},depthPixel:{value:this.depthPixel},deckPlanes:{value:Array.from({length:20},()=>new ot)},deckFrames:{value:Array.from({length:20},()=>new ot)},deckCount:{value:0}}}),this.gloss=new js(this.reflectionMaterial),this.output=new js(new Jt({vertexShader:Yh,fragmentShader:cv,depthTest:!1,depthWrite:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},contactLight:{value:this.contact.texture},contactPixel:{value:this.contactPixel},floorReflection:{value:this.reflection.texture},reflectionPixel:{value:this.reflectionPixel},nearClip:{value:e.near},farClip:{value:e.far},depthPixel:{value:this.depthPixel},focusBand:{value:this.blurBand}}}))}setCourseStation(e){this.station=e;let t=Math.floor(e/7);if(t===this.probeBand)return;this.probeBand=t;let n=e-13,i=this.deckProbes.filter(o=>Math.abs(o.station-n)<38).sort((o,a)=>Math.abs(o.station-n)-Math.abs(a.station-n)).slice(0,20),r=this.reflectionMaterial.uniforms;r.deckCount.value=i.length,i.forEach((o,a)=>{r.deckPlanes.value[a].copy(o.center),r.deckFrames.value[a].copy(o.frame)})}setFocusBand(e,t,n){this.focusBand.set(e,t,n)}resize(e,t){this.blurPixelDensity=t/1080;let n=Math.ceil(e/2),i=Math.ceil(t/2);this.color.setSize(e,t),this.contact.setSize(n,i),this.reflection.setSize(Math.ceil(e/3),Math.ceil(t/3)),this.reflectionPixel.set(1/this.reflection.width,1/this.reflection.height),this.depthPixel.set(1/e,1/t),this.contactPixel.set(1/n,1/i)}render(e,t,n,i){let r=e.info.autoReset;e.info.autoReset=!1,e.info.reset();try{e.setRenderTarget(this.color),e.render(t,n);let o=n.projectionMatrix.elements;this.projectionScale.set(o[0],o[5]),this.ambient.material.uniforms.startContact.value=Ce.smoothstep(this.station,-48,-20),e.setRenderTarget(this.contact),this.ambient.render(e),e.setRenderTarget(this.reflection),e.getClearColor(this.clearColor);let a=e.getClearAlpha();if(e.setClearColor(0,0),e.clear(),e.setClearColor(this.clearColor,a),this.station>-38||this.station<-938&&this.station>-1140){let c=e.autoClear;e.autoClear=!1;try{this.gloss.render(e)}finally{e.autoClear=c}}e.setRenderTarget(null),this.blurBand.copy(this.focusBand),this.blurBand.z*=i?this.blurPixelDensity:0,this.output.render(e)}finally{e.setRenderTarget(null),e.info.autoReset=r}}};var Ca=class{renderer;scene;camera;sunLight;rimLight;hemiLight;quality="HIGH";depthOfFieldEnabled=!0;contactLighting;practical=new qs(16757598,0,18,2);locations=[{x:0,y:8.4,z:-5.28,power:105},{x:-3.5,y:14.6,z:-513,power:86},{x:0,y:14.54,z:-548.86,power:89},{x:-3,y:31.7,z:-1094,power:120},{x:0,y:13.36,z:-1123.2,power:105}];drawingBuffer=new q;sunOffset=new C(-29,48,40);startSunOffset=new C(-23,29,35);sunBaseColor=new ue(16773596);startSunColor=new ue(16772046);skyBaseColor=new ue(15529727);startSkyColor=new ue(13756159);bounceBaseColor=new ue(10525068);startBounceColor=new ue(12299410);constructor(e){this.renderer=new Wo({canvas:e,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=Qe,this.renderer.toneMapping=Jl,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$l,this.scene=new Tr,this.scene.background=new ue(2656492),this.scene.fog=new Xo(12310247,.0024),this.camera=new Bt(55,16/9,.25,2800),this.contactLighting=new Ra(this.camera),this.hemiLight=new pa(15529727,10525068,.78),this.scene.add(this.hemiLight),this.sunLight=new Ki(16773596,2.76),this.sunLight.position.copy(this.sunOffset),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=165;let t=31;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=.018,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Ki(14478079,.57),this.rimLight.position.set(42,23,-31),this.scene.add(this.rimLight,this.practical),this.buildProceduralEnvironmentMap(),this.handleResize(),window.addEventListener("resize",()=>this.handleResize())}buildProceduralEnvironmentMap(){let e=new zs(this.renderer);e.compileEquirectangularShader();let t=new Tr,n=new qi(42,32,20),i=n.attributes.position,r=[],o=new ue(3635387),a=new ue(8959459),c=new ue(14479615),l=new ue(3554629),h=new ue(47224),u=new ue;for(let m=0;m<i.count;m++){let g=i.getY(m)/42,S=i.getX(m)/42;g>=0?g<.25?u.copy(c).lerp(a,g/.25):u.copy(a).lerp(o,Math.pow((g-.25)/.75,.75)):(u.copy(c).lerp(l,Math.min(1,Math.abs(g)*3.2)),Math.abs(S)>.52&&u.lerp(h,.16)),r.push(u.r,u.g,u.b)}n.setAttribute("color",new Ve(r,3));let d=new xt({vertexColors:!0,side:Gt});t.add(new Te(n,d));let f=new Te(new qi(4.4,16,12),new xt({color:new ue(7.2,6.6,5.2)}));f.position.set(19,28,20),t.add(f);let p=new xt({color:new ue(1.65,1.72,1.82),side:Lt});for(let[m,g,S,E]of[[-24,10,-18,.6],[26,9,-20,-.6],[0,12,-32,0]]){let y=new Te(new et(18,6),p);y.position.set(m,g,S),y.rotation.y=E,t.add(y)}let x=e.fromScene(t,.02);this.scene.environment=x.texture,this.scene.environmentIntensity=.53,n.dispose(),d.dispose(),p.dispose(),e.dispose()}setQuality(e){this.quality=e,e==="HIGH"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(2048,2048)):e==="MEDIUM"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(1024,1024)):this.renderer.shadowMap.enabled=!1,this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null,this.handleResize()}updateSunTarget(e,t,n){this.contactLighting.setCourseStation(n);let i=Math.round(e*2)*.5,r=Math.round(t*2)*.5,o=Math.round(n*2)*.5-9;Nt(this.sunLight.target.position,i,r,o),this.sunLight.target.updateMatrixWorld();let a=Ce.smoothstep(n,-44,-13);this.sunLight.position.copy(this.sunOffset).lerp(this.startSunOffset,a),this.sunLight.position.add(this.sunLight.target.position),this.sunLight.color.copy(this.sunBaseColor).lerp(this.startSunColor,a),this.sunLight.intensity=Ce.lerp(2.76,3.05,a),this.hemiLight.color.copy(this.skyBaseColor).lerp(this.startSkyColor,a),this.scene.environmentRotation.y=-1.34*a,this.hemiLight.groundColor.copy(this.bounceBaseColor).lerp(this.startBounceColor,a);let c=this.locations[0];for(let l of this.locations)Math.abs(n-l.z)<Math.abs(n-c.z)&&(c=l);Nt(this.practical.position,c.x,c.y,c.z),this.practical.intensity=c.power*(1-Ce.smoothstep(Math.abs(n-c.z),21,43))}handleResize(){let e=window.innerWidth||1920,t=window.innerHeight||1080;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix();let n=this.quality==="HIGH"?2:this.quality==="MEDIUM"?1.5:1,i=this.quality==="HIGH"?3686400:this.quality==="MEDIUM"?2304e3:2073600;if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n,Math.sqrt(i/(e*t)))),this.renderer.setSize(e,t,!1),this.quality==="HIGH"){let r=this.renderer.getDrawingBufferSize(this.drawingBuffer);this.contactLighting.resize(r.x,r.y)}}setDepthOfField(e,t=0,n=0){if(e==="off"){this.contactLighting.setFocusBand(0,0,0);return}if(e==="garage"){this.contactLighting.setFocusBand(8,36,5.2);return}let i=Math.min(n,35);this.contactLighting.setFocusBand(Ce.lerp(65+.65*i,38,t),Ce.lerp(145+1.4*i,87,t),Ce.lerp(1.55,4.6,t))}render(){this.quality==="HIGH"?this.contactLighting.render(this.renderer,this.scene,this.camera,this.depthOfFieldEnabled):this.renderer.render(this.scene,this.camera)}};var xe={fixedDt:.016666666666666666,substeps:2,colliderRadius:.46,colliderHeight:1.2,runSpeed:12.6,backwardSpeed:7.2,groundAccel:58,groundBrake:68,airAccel:26,lateralResponsiveness:15,gravityUp:26,gravityDown:29.5,jumpVelocity:9.3,coyoteTime:.11,jumpBufferTime:.12,dashSpeed:26,dashDuration:.2,dashCooldown:1.5,padBoostSpeed:23.2,padBoostDuration:.85,portalSuperBoostSpeed:24.8,portalSuperBoostDuration:1.25,downhillTargetSpeed:20.8,downhillMaxBoostSpeed:25.8,downhillSlopeGravityPush:16.5,groundSnapDistance:.42,racerBounceRestitution:.52,racerPushImpulse:6.2,maxKnockbackSpeed:18.5,hitStunDuration:.22,fallAbyssMargin:9.5};function Gr(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=Math.sin(t),i=Math.cos(t)*s.freq*Math.PI*2,r=s.moveAxis==="x"?s.xBase+n*s.amplitude:s.xBase,o=s.moveAxis==="y"?s.yBase+n*s.amplitude:s.yBase,a=s.moveAxis==="x"?i*s.amplitude:0,c=s.moveAxis==="y"?i*s.amplitude:0;return{x:r,y:o,vx:a,vy:c}}function Vr(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.xBase+Math.sin(t)*s.amplitudeX,i=Math.cos(t)*s.freq*Math.PI*2*s.amplitudeX;return{x:n,vx:i}}function Wr(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.facingYaw+Math.sin(t)*s.sweepAmpYaw,i=.5+.5*Math.sin(t*2),r=s.reachRadius*(.82+.18*Math.cos(t)),o=Math.sin(n),a=Math.cos(n),c=s.xBase+o*r,l=s.zBase+a*r,h=s.yBase+.65+(1-i)*1.45;return{yaw:n,dip:i,clawX:c,clawY:h,clawZ:l,dirX:o,dirZ:a}}function pn(s,e,t,n=1/0){let i=-9999,r=!1,o=0,a=0,c=0,l=0,h=!1,u=0,d=.26;for(let f=0;f<Pt.length;f++){let p=Pt[f];if(e<=p.zStart+d&&e>=p.zEnd-d){let x=p.width*.5+d;if(Math.abs(s-p.xCenter)<=x){let m=p.zStart-p.zEnd,g=m>.001?Math.min(1,Math.max(0,(p.zStart-e)/m)):0,S=p.yStart+g*(p.yEnd-p.yStart);S>=i&&S<=n&&(i=S,r=!0,o=p.conveyorVelX??0,a=p.conveyorVelZ??0,c=0,l=0,h=!!p.isDownhill,u=m>.001?(p.yEnd-p.yStart)/-m:0)}}}for(let f=0;f<ai.length;f++){let p=ai[f];if(e<=p.zStart+d&&e>=p.zEnd-d){let x=Gr(p,t);Math.abs(s-x.x)<=p.width*.5+d&&x.y>=i&&x.y<=n&&(i=x.y,r=!0,o=0,a=0,c=x.vx,l=x.vy,h=!1,u=0)}}return{found:r,y:i,convVx:o,convVz:a,platVx:c,platVy:l,isDownhill:h,slopeDyDz:u}}var Pa=class{events=[];createRacerState(e,t,n,i,r,o,a,c){return{index:e,isPlayer:t,callsign:n,faction:tn[i],skinIndex:r,accessoryIndex:o,x:a,y:0,z:c,vx:0,vy:0,vz:0,facingYaw:0,grounded:!0,onDownhill:!1,coyoteTimer:xe.coyoteTime,jumpBufferTimer:0,dashTimer:0,dashCooldownTimer:0,boostTimer:0,boostTargetSpeed:0,hitStunTimer:0,obstacleRecoveryTimer:0,respawnInvulnTimer:0,boostEnergy:2,draftStrength:0,triScore:0,correctSorts:0,checkpointIndex:0,bestProgressZ:c,progressMetric:0,finished:!1,finishTime:0,finalRank:0,liveRank:e+1,usedPortals:new Set,collectedTokens:new Set,impactWobble:0,squash:0,bumpCooldown:0}}step(e,t,n,i,r){this.events.length=0;let o=i/xe.substeps;r&&this.updateDraft(e,i);for(let a=0;a<xe.substeps;a++){let c=n-i+(a+1)*o;for(let l=0;l<e.length;l++)this.stepSingleRacer(e[l],t[l],c,o,r&&a===0,r);this.resolveRacerToRacerCollisions(e)}return this.updateRankings(e),this.events}updateDraft(e,t){for(let n of e){let i=0;if(!n.finished&&n.grounded&&n.vz<-8&&n.hitStunTimer<=0)for(let r of e){let o=n.z-r.z,a=Math.abs(r.x-n.x);o<2||o>8||a>=.9||Math.abs(r.y-n.y)>=1.4||r.finished||r.vz>-9||(i=Math.max(i,(1-a/.9)*Math.min(1,(8-o)/2)))}n.draftStrength+=(i-n.draftStrength)*Math.min(1,5*t)}}stepSingleRacer(e,t,n,i,r,o){if(e.dashCooldownTimer=Math.max(0,e.dashCooldownTimer-i),e.hitStunTimer=Math.max(0,e.hitStunTimer-i),e.obstacleRecoveryTimer=Math.max(0,e.obstacleRecoveryTimer-i),e.respawnInvulnTimer=Math.max(0,e.respawnInvulnTimer-i),e.bumpCooldown=Math.max(0,e.bumpCooldown-i),e.impactWobble=Math.max(0,e.impactWobble-i*e.faction.animStyle.wobbleDecay),e.squash+=(0-e.squash)*Math.min(1,i*12),o&&!e.finished&&(e.boostEnergy=Math.min(5,e.boostEnergy+i*.14)),!o){let b=pn(e.x,e.z,n);b.found&&(e.y=b.y),e.vx=0,e.vy=0,e.vz=0;return}if(e.finished){e.vx*=Math.max(0,1-i*2.8),e.vz*=Math.max(0,1-i*1.9),e.x+=e.vx*i,e.z=Math.max(-1380,e.z+e.vz*i);let b=pn(e.x,e.z,n);b.found&&e.y<=b.y+.4?(e.y=b.y,e.vy=0,e.grounded=!0):(e.vy-=xe.gravityDown*i,e.y+=e.vy*i);return}r&&(t.jumpPressed&&(e.jumpBufferTimer=xe.jumpBufferTime),t.dashPressed&&e.dashTimer<=0&&e.hitStunTimer<=0&&(e.dashCooldownTimer<=0||e.boostEnergy>=1)&&(e.dashCooldownTimer>0&&e.boostEnergy>=1?e.boostEnergy-=1:e.boostEnergy>=.65&&(e.boostEnergy-=.65),e.dashTimer=xe.dashDuration,e.dashCooldownTimer=xe.dashCooldown,e.squash=-.22,this.events.push({racerIndex:e.index,kind:"DASH",x:e.x,y:e.y,z:e.z}))),e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-i),e.grounded?e.coyoteTimer=xe.coyoteTime:e.coyoteTimer=Math.max(0,e.coyoteTimer-i);let a=t.moveX,c=t.moveZ,l=Math.hypot(a,c);l>1&&(a/=l,c/=l);let h=Math.cos(t.cameraYaw),u=Math.sin(t.cameraYaw),d=a*h+c*u,f=-a*u+c*h,p=l>.05,x=xe.runSpeed;if(c>.2&&Math.abs(a)<.5&&(x=xe.backwardSpeed),e.onDownhill&&(x=Math.max(x,xe.downhillTargetSpeed)),e.grounded&&!e.onDownhill&&f<-.85&&(x+=e.draftStrength*1.6),e.boostTimer>0&&(e.boostTimer=Math.max(0,e.boostTimer-i),x=Math.max(x,e.boostTargetSpeed)),e.dashTimer>0){e.dashTimer=Math.max(0,e.dashTimer-i);let b=p?Math.atan2(-d,-f):e.facingYaw;e.vx=-Math.sin(b)*xe.dashSpeed,e.vz=-Math.cos(b)*xe.dashSpeed,e.vy<0&&(e.vy*=.5)}else if(e.hitStunTimer<=0){let b=e.grounded?xe.groundAccel:xe.airAccel;if(p){let v=d*x,_=f*x;e.onDownhill&&_>-xe.downhillTargetSpeed*.78&&(_=Math.min(_,-xe.downhillTargetSpeed*.85)),e.vx+=Math.max(-b*i,Math.min(b*i,v-e.vx)),e.vz+=Math.max(-b*i,Math.min(b*i,_-e.vz));let w=Math.atan2(-d,-f)-e.facingYaw;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;e.facingYaw+=w*Math.min(1,i*14)}else if(e.grounded)if(e.onDownhill)e.vz=Math.max(-xe.downhillTargetSpeed,e.vz-xe.downhillSlopeGravityPush*i),e.vx*=Math.max(0,1-i*4);else{let v=Math.hypot(e.vx,e.vz);if(v>.001){let _=Math.min(v,xe.groundBrake*i),M=(v-_)/v;e.vx*=M,e.vz*=M}}}if(e.jumpBufferTimer>0&&e.coyoteTimer>0&&e.hitStunTimer<=0&&(e.vy=xe.jumpVelocity,e.grounded=!1,e.coyoteTimer=0,e.jumpBufferTimer=0,e.squash=-.24,this.events.push({racerIndex:e.index,kind:"JUMP",x:e.x,y:e.y,z:e.z})),!e.grounded){let b=e.vy>0?xe.gravityUp:xe.gravityDown;e.vy-=b*i}for(let b=0;b<Hr.length;b++){let v=Hr[b];if(v.windRange>0){let _=Math.abs(e.z-v.z),M=Math.abs(e.x-v.x);if(_<3.6&&M<v.windRange&&Math.abs(e.y-v.yBase)<4.5){let w=1-M/v.windRange;e.vx+=v.windForceX*(.5+.5*w)*i*8}}}let m=e.grounded,g=pn(e.x,e.z,n,e.y+.42),S=m&&g.found?g.convVx+g.platVx:0,E=m&&g.found?g.convVz:0,y=Js(e.x,e.z),P=e.y;e.x+=(e.vx+S)*i,e.z+=(e.vz+E)*i/y,e.y+=e.vy*i,e.z>16.8&&(e.z=16.8,e.vz>0&&(e.vz=0)),this.resolveDeckRailings(e);let T=pn(e.x,e.z,n,Math.max(P,e.y)+(m?xe.groundSnapDistance:.08));if(T.found){let b=m&&e.vy<=.6?xe.groundSnapDistance:.08;e.y<=T.y+b&&e.y>=T.y-1.15&&e.vy<=2.5?(!m&&e.vy<-3.5&&(e.squash=Math.min(.28,Math.abs(e.vy)*.022),this.events.push({racerIndex:e.index,kind:"LAND",x:e.x,y:T.y,z:e.z})),e.y=T.y,e.vy=Math.max(0,T.platVy),e.grounded=!0,e.onDownhill=T.isDownhill):(e.y>T.y+b,e.grounded=!1,e.onDownhill=!1)}else e.grounded=!1,e.onDownhill=!1;this.resolveStaticBarriers(e),e.respawnInvulnTimer<=0&&(this.resolveSweepers(e,n),this.resolvePushers(e,n),this.resolveRollers(e),this.resolveRobotArms(e,n)),this.checkTriggers(e,n)}resolveDeckRailings(e){let t=xe.colliderRadius;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e.z<=i.zStart+.2&&e.z>=i.zEnd-.2){let r=i.zStart-i.zEnd,o=r>.001?Math.min(1,Math.max(0,(i.zStart-e.z)/r)):0,a=i.yStart+o*(i.yEnd-i.yStart);if(e.y>=a-.5&&e.y<=a+2.2){let c=i.xCenter-i.width*.5+t,l=i.xCenter+i.width*.5-t;i.hasLeftRail&&e.x<c&&e.x>c-1.5&&(e.x=c,e.vx<0&&(e.vx=-e.vx*.35)),i.hasRightRail&&e.x>l&&e.x<l+1.5&&(e.x=l,e.vx>0&&(e.vx=-e.vx*.35))}}}}resolveStaticBarriers(e){let t=xe.colliderRadius;for(let n=0;n<Ji.length;n++){let i=Ji[n],r=i.yBase+i.height;if(e.y+xe.colliderHeight<i.yBase||e.y>=r-.08){e.vy<=0&&e.y>=r-.16&&e.y<=r+.16&&Math.abs(e.x-i.x)<i.width*.5+t*.7&&Math.abs(e.z-i.z)<i.depth*.5+t*.7&&(e.y=r,e.vy=0,e.grounded=!0);continue}let o=i.width*.5,a=i.depth*.5,c=Math.max(i.x-o,Math.min(i.x+o,e.x)),l=Math.max(i.z-a,Math.min(i.z+a,e.z)),h=e.x-c,u=e.z-l,d=h*h+u*u;if(d<t*t){let f=Math.sqrt(d);if(f>1e-4){let p=h/f,x=u/f,m=t-f;e.x+=p*m,e.z+=x*m;let g=e.vx*p+e.vz*x;g<0&&(e.vx-=p*g*1.25,e.vz-=x*g*1.25)}else e.z+=t}}}applyObstacleKnockback(e,t,n,i=3.6){e.obstacleRecoveryTimer>0||(e.vx=Math.max(-xe.maxKnockbackSpeed,Math.min(xe.maxKnockbackSpeed,t)),e.vz=Math.max(-xe.maxKnockbackSpeed,Math.min(xe.maxKnockbackSpeed,n)),e.vy=Math.max(e.vy,i),e.grounded=!1,e.hitStunTimer=xe.hitStunDuration,e.obstacleRecoveryTimer=xe.hitStunDuration+.24,e.impactWobble=1,e.squash=.28,this.events.push({racerIndex:e.index,kind:"OBSTACLE_HIT",x:e.x,y:e.y,z:e.z}))}resolveSweepers(e,t){let n=xe.colliderRadius;for(let i=0;i<ji.length;i++){let r=ji[i],o=r.scale??1,a=r.yBase+.78*o,c=.32*o;if(Math.abs(e.z-r.z)>r.armRadius+1.2||Math.abs(e.x-r.x)>r.armRadius+1.2)continue;let l=e.x-r.x,h=e.z-r.z,u=Math.hypot(l,h),d=.72*o+n;if(u<d&&e.y<r.yBase+1.35*o&&u>1e-4&&(e.x=r.x+l/u*d,e.z=r.z+h/u*d),e.y>a+c-.04||e.y+xe.colliderHeight<a-c)continue;let f=t*r.angularVel;for(let p=0;p<4;p++){let x=f+p*(Math.PI*.5),m=Math.cos(x),g=-Math.sin(x),S=Math.max(.55*o,Math.min(r.armRadius,l*m+h*g)),E=r.x+m*S,y=r.z+g*S,P=e.x-E,T=e.z-y,b=Math.hypot(P,T),v=n+c;if(b<v){let _=b>1e-4?P/b:-g,M=b>1e-4?T/b:m;e.x=E+_*(v+.06),e.z=y+M*(v+.06);let w=Math.sign(r.angularVel),L=g*w,D=-m*w,U=Math.min(13.5,Math.abs(r.angularVel)*S*1.35+5.5);this.applyObstacleKnockback(e,L*U+_*4.5,D*U+M*4.5,3.8);break}}}}resolvePushers(e,t){let n=xe.colliderRadius;for(let i=0;i<ci.length;i++){let r=ci[i];if(Math.abs(e.z-r.z)>r.depth*.5+n+.5||e.y>r.yBase+r.height||e.y+xe.colliderHeight<r.yBase)continue;let o=Vr(r,t),a=r.width*.5,c=r.depth*.5,l=Math.max(o.x-a,Math.min(o.x+a,e.x)),h=Math.max(r.z-c,Math.min(r.z+c,e.z)),u=e.x-l,d=e.z-h,f=Math.hypot(u,d);if(f<n){let p=f>1e-4?u/f:Math.sign(o.vx||1),x=f>1e-4?d/f:0;e.x=l+p*(n+.05),e.z=h+x*(n+.05),this.applyObstacleKnockback(e,p*8.5+o.vx*.85,x*6.5,2.8)}}}resolveRollers(e){let t=xe.colliderRadius;for(let n=0;n<Qi.length;n++){let i=Qi[n];if(Math.abs(e.x-i.x)>i.width*.5+t)continue;let r=e.y+.45-i.yCenter,o=e.z-i.z,a=Math.hypot(r,o),c=i.radius+t*.85;a<c&&(r>i.radius*.45?(e.y=i.yCenter+i.radius+.05,e.vy=Math.max(e.vy,5.2)):(e.z=i.z+Math.max(.4,o/Math.max(.01,a))*(c+.08),this.applyObstacleKnockback(e,e.vx*.5,7.5,3.2)))}}resolveRobotArms(e,t){let n=xe.colliderRadius;for(let i=0;i<es.length;i++){let r=es[i];if(r.decorativeOnly||Math.abs(e.z-r.zBase)>r.reachRadius+2)continue;let o=e.x-r.xBase,a=e.z-r.zBase,c=Math.hypot(o,a);c<1.05+n&&e.y<r.yBase+2.5&&c>1e-4&&(e.x=r.xBase+o/c*(1.05+n),e.z=r.zBase+a/c*(1.05+n));let l=Wr(r,t);if(e.y+xe.colliderHeight<l.clawY-.55||e.y>l.clawY+.85)continue;let h=e.x-l.clawX,u=e.z-l.clawZ,d=Math.hypot(h,u);if(d<n+.68){let f=d>1e-4?h/d:l.dirX,p=d>1e-4?u/d:l.dirZ;e.x=l.clawX+f*(n+.74),e.z=l.clawZ+p*(n+.74),this.applyObstacleKnockback(e,f*10.5,p*8.5,4)}}}checkTriggers(e,t){for(let r=0;r<ts.length;r++){let o=ts[r];if(Math.abs(e.x-o.x)<=o.width*.5+.35&&Math.abs(e.z-o.z)<=o.length*.5+.35&&Math.abs(e.y-o.y)<=1.5&&e.boostTimer<xe.padBoostDuration*.65){let a=e.onDownhill?xe.downhillMaxBoostSpeed:xe.padBoostSpeed;e.boostTimer=xe.padBoostDuration,e.boostTargetSpeed=a,e.vz=Math.min(e.vz,-a),e.boostEnergy=Math.min(5,e.boostEnergy+1),e.squash=-.18,this.events.push({racerIndex:e.index,kind:"BOOST_PAD",x:e.x,y:e.y,z:e.z})}}for(let r=0;r<kr.length;r++){let o=kr[r];e.collectedTokens.has(o.id)||Math.abs(e.x-o.x)<1.15&&Math.abs(e.z-o.z)<1.15&&Math.abs(e.y+.6-o.y)<1.35&&(e.collectedTokens.add(o.id),e.boostEnergy=Math.min(5,e.boostEnergy+1.25),e.triScore+=5,this.events.push({racerIndex:e.index,kind:"TOKEN",x:o.x,y:o.y,z:o.z,pointsDelta:5}))}for(let r=0;r<nn.length;r++){let o=nn[r];if(!e.usedPortals.has(o.id)&&Math.abs(e.z-o.z)<1.8&&Math.abs(e.x-o.x)<o.width*.5&&e.y>=o.yBase-.6&&e.y<=o.yBase+o.height)if(e.usedPortals.add(o.id),o.kind===e.faction.optimalPortal){e.triScore+=25,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+2),e.boostTimer=xe.portalSuperBoostDuration,e.boostTargetSpeed=xe.portalSuperBoostSpeed,e.vz=Math.min(e.vz,-xe.portalSuperBoostSpeed);let a=o.kind==="BAC_JAUNE"?"TRI BAC JAUNE PARFAIT !":"FILI\xC8RE R\xC9EMPLOI VALID\xC9E !";this.events.push({racerIndex:e.index,kind:"OPTIMAL_SORT",x:e.x,y:e.y,z:e.z,message:`${a} +25 PTS`,subMessage:e.faction.citeoTip,pointsDelta:25})}else if(o.kind==="OPTIQUE")e.triScore+=15,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+1),e.boostTimer=.85,e.boostTargetSpeed=21,e.vz=Math.min(e.vz,-21),this.events.push({racerIndex:e.index,kind:"OPTIQUE_SORT",x:e.x,y:e.y,z:e.z,message:"TRI OPTIQUE CITEO ! +15 PTS",subMessage:"Capteurs optiques haute pr\xE9cision : flux orient\xE9 !",pointsDelta:15});else{e.vz*=.68;let c=o.kind==="BAC_JAUNE"&&(e.faction.slug==="bottle"||e.faction.slug==="jar")?"ERREUR : LE VERRE NE VA PAS AU BAC JAUNE !":o.kind==="BAC_JAUNE"?"PRIVIL\xC9GIEZ LA STATION RECHARGE !":"EMBALLAGE \xC0 TRIER AU BAC JAUNE !";this.events.push({racerIndex:e.index,kind:"WRONG_SORT",x:e.x,y:e.y,z:e.z,message:c,subMessage:e.faction.citeoTip,pointsDelta:0})}}let n=li[e.checkpointIndex+1];if(n&&this.crossedSupportedGate(e,n.zTrigger,t)&&(e.checkpointIndex=n.index,this.events.push({racerIndex:e.index,kind:"CHECKPOINT",x:e.x,y:e.y,z:e.z,message:`CHECKPOINT \xB7 ${n.name.toUpperCase()}`})),e.checkpointIndex===li.length-1&&this.crossedSupportedGate(e,Tt,t)){e.finished=!0,e.finishTime=t,this.events.push({racerIndex:e.index,kind:"FINISH",x:e.x,y:e.y,z:e.z});return}let i=this.estimateReferenceFloorY(e.z);e.y<i-xe.fallAbyssMargin?this.respawnAtCheckpoint(e):n&&e.checkpointIndex<n.index&&e.z<n.zTrigger-12&&this.respawnAtCheckpoint(e)}crossedSupportedGate(e,t,n){if(e.z>t||e.z<t-2||e.vz>=0)return!1;let i=pn(e.x,t,n,e.y+.35);return i.found&&e.y>=i.y-.3&&e.y<=i.y+2.35}respawnAtCheckpoint(e){let t=li[e.checkpointIndex]??li[0],n=(e.index%5-2)*1.45;e.x=t.respawnX+n,e.y=t.respawnY,e.z=t.respawnZ,e.vx=0,e.vy=0,e.vz=-4,e.facingYaw=0,e.grounded=!1,e.hitStunTimer=0,e.obstacleRecoveryTimer=0,e.dashTimer=0,e.draftStrength=0,e.respawnInvulnTimer=1.15,this.events.push({racerIndex:e.index,kind:"RESPAWN",x:e.x,y:e.y,z:e.z,message:"RETOUR CHECKPOINT"})}estimateReferenceFloorY(e){let t=9999;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e<=i.zStart+12&&e>=i.zEnd-12){let r=Math.min(i.yStart,i.yEnd);r<t&&(t=r)}}return t<9e3?t:0}resolveRacerToRacerCollisions(e){let t=xe.colliderRadius*2,n=t*t;for(let i=0;i<e.length;i++){let r=e[i];if(!r.finished)for(let o=i+1;o<e.length;o++){let a=e[o];if(a.finished||Math.abs(r.y-a.y)>1.15)continue;let c=a.x-r.x,l=a.z-r.z,h=c*c+l*l;if(h<n){let u=Math.sqrt(h),d=u>1e-4?c/u:1,f=u>1e-4?l/u:0,p=(t-u)*.5;r.x-=d*p,r.z-=f*p,a.x+=d*p,a.z+=f*p;let x=a.vx-r.vx,m=a.vz-r.vz,g=x*d+m*f;if(g<0){let S=-(1+xe.racerBounceRestitution)*g*.5,E=Math.min(xe.racerPushImpulse,S+1.35);r.vx-=d*E,r.vz-=f*E*.65,a.vx+=d*E,a.vz+=f*E*.65,r.impactWobble=Math.max(r.impactWobble,.55),a.impactWobble=Math.max(a.impactWobble,.55),r.bumpCooldown<=0&&a.bumpCooldown<=0&&Math.abs(g)>3.2&&(r.bumpCooldown=.28,a.bumpCooldown=.28,this.events.push({racerIndex:r.isPlayer?r.index:a.index,kind:"RACER_BUMP",x:(r.x+a.x)*.5,y:(r.y+a.y)*.5,z:(r.z+a.z)*.5}))}}}}}updateRankings(e){let t=0;for(let r=0;r<e.length;r++)e[r].finalRank>t&&(t=e[r].finalRank);let n=e.filter(r=>r.finished&&r.finalRank===0);if(n.length>0){n.sort((r,o)=>r.finishTime-o.finishTime);for(let r of n)t+=1,r.finalRank=t}for(let r=0;r<e.length;r++){let o=e[r];o.bestProgressZ=Math.min(o.bestProgressZ,o.z),o.progressMetric=o.checkpointIndex*2e3+(18-o.z)}let i=[...e].sort((r,o)=>r.finished&&o.finished?r.finalRank-o.finalRank:r.finished?-1:o.finished?1:o.progressMetric-r.progressMetric);for(let r=0;r<i.length;r++)i[r].liveRank=i[r].finished?i[r].finalRank:r+1}};var Ia=class{currentYaw=0;smoothFocus=new C(0,1.6,8);smoothPos=new C(0,3.2,17);smoothFov=55;shakeTimer=0;shakeIntensity=0;boostBlend=0;descentBlend=0;bank=0;desiredFocus=new C;desiredPos=new C;worldFocus=new C;triggerImpactShake(e=.22,t=.18){this.shakeIntensity=Math.max(this.shakeIntensity,e),this.shakeTimer=Math.max(this.shakeTimer,t)}snapStartingGrid(){this.smoothPos.set(0,2.12,16.36),this.smoothFocus.set(0,1.14,-13),this.smoothFov=50}snapBehindRacer(e){this.currentYaw=0;let t=Math.max(0,e.faction.heightMeters-1.1)*.65;this.smoothFocus.set(e.x,e.y+1.52+t*.35,e.z-6.4),this.smoothPos.set(e.x,e.y+2.52+t*.55,e.z+5.45+t),this.smoothFov=55,this.boostBlend=0,this.descentBlend=0,this.bank=0,this.shakeTimer=0,this.shakeIntensity=0}updateGameplay(e,t,n,i,r,o,a){if(o){this.snapStartingGrid(),e.fov=this.smoothFov,e.updateProjectionMatrix(),e.position.copy(this.smoothPos),e.lookAt(this.smoothFocus);return}this.currentYaw=n;let c=Math.hypot(t.vx,t.vz),l=Math.max(0,t.faction.heightMeters-1.1)*.65,h=t.dashTimer>0||t.boostTimer>0;this.boostBlend=Ce.damp(this.boostBlend,h?1:0,h?16:5,a);let u=t.z<-954&&t.z>-964&&t.vz<-4;this.descentBlend=Ce.damp(this.descentBlend,t.onDownhill||u?1:0,5,a);let d=Ce.smoothstep(t.z,-44,-10),f=Math.min(73,Ce.lerp(55,52,d)+Math.max(0,c-12.2)*.69+this.descentBlend*5.5+this.boostBlend*7.5);this.smoothFov+=(f-this.smoothFov)*Math.min(1,a*7.5),Math.abs(e.fov-this.smoothFov)>.05&&(e.fov=this.smoothFov,e.updateProjectionMatrix());let p=Ce.lerp(Ce.lerp(5.25,4.1,d),5.8,this.descentBlend)+l-this.boostBlend*.32,x=Ce.lerp(Ce.lerp(2.44,1.86,d),3.38,this.descentBlend)+l*.55+i*3.4,m=-6.6-this.descentBlend*5-this.boostBlend*.8,g=Ce.lerp(Ce.lerp(1.52,1.64,d),-.58,this.descentBlend)+l*.35,S=Math.max(-.85,Math.min(.85,t.vx*.055)),E=this.desiredFocus.set(t.x+S-Math.sin(this.currentYaw)*(-m*.35),t.y+g,t.z+Math.cos(this.currentYaw)*m),y=this.desiredPos.set(t.x+S*.35+Math.sin(this.currentYaw)*p,t.y+x,t.z+Math.cos(this.currentYaw)*p),P=Ce.smoothstep(y.z,-31,-23),T=Ce.lerp(18.5,7.39,P);y.x=Ce.clamp(y.x,-T,T);let b=Math.min(1,a*12),v=t.grounded?Math.min(1,a*10.5):Math.min(1,a*5.8);this.smoothPos.x+=(y.x-this.smoothPos.x)*b,this.smoothPos.z+=(y.z-this.smoothPos.z)*b,this.smoothPos.y+=(y.y-this.smoothPos.y)*v,this.smoothFocus.lerp(E,Math.min(1,a*13.5));let _=pn(this.smoothPos.x,this.smoothPos.z,r,t.y+4.1),M=_.found?Math.max(this.smoothPos.y,_.y+1):this.smoothPos.y;if(Nt(e.position,this.smoothPos.x,M,this.smoothPos.z),this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-a);let L=this.shakeIntensity*(this.shakeTimer/.18);e.position.x+=Math.sin(r*57)*L,e.position.y+=Math.cos(r*63)*L*.7,this.shakeTimer===0&&(this.shakeIntensity=0)}Nt(this.worldFocus,this.smoothFocus.x,this.smoothFocus.y,this.smoothFocus.z),e.lookAt(this.worldFocus);let w=Ce.clamp(t.vx*-.0025,-.022,.022);this.bank=Ce.damp(this.bank,w,5,a),e.rotateZ(this.bank)}};function hi(s,e){let t=new Map;for(let n of s){let[i,r]=e(n),o={source:n,start:i,end:r};for(let a=Math.floor(r/8);a<=Math.floor(i/8);a++){let c=t.get(a);c||t.set(a,c=[]),c.push(o)}}return n=>t.get(Math.floor(n/8))??[]}var bf=hi(Pt,s=>[s.zStart+.18,s.zEnd-.18]),Tf=hi(ai,s=>[s.zStart+.18,s.zEnd-.18]),lv=hi(Ji,s=>[s.z+s.depth/2+.9,s.z-s.depth/2-.9]),hv=hi(ci,s=>[s.z+s.depth/2+1,s.z-s.depth/2-1]),Kh=hi(ji,s=>[s.z+s.armRadius+.9,s.z-s.armRadius-.9]),uv=hi(Qi,s=>[s.z+s.radius+.8,s.z-s.radius-.8]),dv=hi(es.filter(s=>!s.decorativeOnly),s=>[s.zBase+s.reachRadius+1.3,s.zBase-s.reachRadius-1.3]),fv=hi(ts,s=>[s.z+s.length/2,s.z-s.length/2]),wf=hi(nn,s=>[s.z+4,s.z-4]),ns=(s,e)=>s<=e.start&&s>=e.end,Da=(s,e,t)=>Math.min(t,Math.max(e,s));function Af(s,e){let t=Da((s.zStart-e)/(s.zStart-s.zEnd),0,1);return{y:s.yStart+(s.yEnd-s.yStart)*t,left:s.xCenter-s.width/2,right:s.xCenter+s.width/2,conveyorX:s.conveyorVelX??0,conveyorZ:s.conveyorVelZ??0,downhill:!!s.isDownhill,moving:!1}}function Rf(s,e){let t=Gr(s,e);return{y:t.y,left:t.x-s.width/2,right:t.x+s.width/2,conveyorX:t.vx,conveyorZ:0,downhill:!1,moving:!0}}function Zh(s,e){let t=[];for(let n of bf(s))ns(s,n)&&t.push(Af(n.source,s));for(let n of Tf(s))ns(s,n)&&t.push(Rf(n.source,e));return t}function Qs(s,e,t,n){let i;for(let r of bf(e)){let o=r.source;if(!ns(e,r)||Math.abs(s-o.xCenter)>o.width/2-.04)continue;let a=Af(o,e);a.y<=n&&(!i||a.y>=i.y)&&(i=a)}for(let r of Tf(e)){if(!ns(e,r))continue;let o=Rf(r.source,t);s>=o.left+.04&&s<=o.right-.04&&o.y<=n&&(!i||o.y>=i.y)&&(i=o)}return i}function Xr(s,e,t,n){let i=0;for(let r of lv(t)){let o=r.source;ns(t,r)&&Math.abs(s-o.x)<o.width/2+.63&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of hv(t)){let o=r.source;ns(t,r)&&Math.abs(s-Vr(o,n).x)<o.width/2+.64&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of uv(t)){let o=r.source;Math.abs(s-o.x)<o.width/2+.6&&Math.abs(t-o.z)<o.radius+.6&&e+1.2>=o.yCenter-o.radius&&(i=Math.max(i,o.yCenter+o.radius-e))}for(let r of dv(t)){let o=r.source;if(!ns(t,r)||Math.abs(o.xBase-s)>o.reachRadius+1.6)continue;if(Math.hypot(o.xBase-s,o.zBase-t)<1.76&&e<o.yBase+2.5)return 4;let a=Wr(o,n);e+1.2>=a.clawY-.55&&Math.hypot(a.clawX-s,a.clawZ-t)<1.42&&(i=Math.max(i,a.clawY+.85-e))}for(let r of Kh(t)){let o=r.source,a=o.scale??1,c=s-o.x,l=t-o.z,h=Math.hypot(c,l);if(!(h>o.armRadius+.9||e+1.2<o.yBase)){h<.72*a+.65&&(i=Math.max(i,o.yBase+1.37*a-e));for(let u=0;u<4;u++){let d=n*o.angularVel+u*Math.PI/2,f=Math.cos(d),p=-Math.sin(d),x=Da(c*f+l*p,.55*a,o.armRadius);Math.hypot(c-f*x,l-p*x)<.32*a+.65&&(i=Math.max(i,o.yBase+1.14*a-e))}}}return i}function Cf(s,e,t){let n=0;for(let i of Kh(t)){let r=i.source;Math.abs(e-r.yBase)>1.05||(n=Math.max(n,r.armRadius+.9-Math.hypot(s-r.x,t-r.z)))}return n}var La=3.8,pv=6,qh=xe.colliderRadius,mn=(s,e,t)=>s+(e-s)*t;function mv(s){let e=xe.jumpVelocity/xe.gravityUp;if(s<=e)return xe.jumpVelocity*s-.5*xe.gravityUp*s*s;let t=s-e;return .5*xe.jumpVelocity*e-.5*xe.gravityDown*t*t}function gv(s,e,t){let n=new Set;for(let i of Zh(s,e)){let r=i.left+qh+.22,o=i.right-qh-.22;if(o<r)continue;let a=(r+o)*.5;n.add(Math.round(a*10)/10),n.add(Math.round(Da(t,r,o)*10)/10);for(let c=r;c<=o;c+=1.55)n.add(Math.round(c*10)/10);n.add(Math.round(o*10)/10)}for(let i of wf(s))n.add(i.source.x);return[...n]}function xv(s,e,t,n,i){let r=0;for(let o of wf(n)){let a=o.source;if(i.usedPortals.has(a.id)||a.z>=s.z||a.z<n)continue;let c=mn(s.x,e,(s.z-a.z)/(s.z-n)),l=mn(s.y,t,(s.z-a.z)/(s.z-n));Math.abs(c-a.x)<a.width/2-.22&&l>a.yBase-.5&&l<a.yBase+a.height&&(r+=a.kind===i.faction.optimalPortal?-1.05:a.kind==="OPTIQUE"?-.54:.61)}for(let o of fv(n)){let a=o.source;a.z<s.z&&a.z>=n&&Math.abs(e-a.x)<a.width/2&&Math.abs(t-a.y)<.85&&i.boostTimer<.2&&(r-=.38)}return r}function yv(s,e,t,n,i,r,o,a){let c=s.z-t,l=e-s.x;if(Math.abs(l)>c*(i?.62:.92))return null;let h=s.ground?.downhill?xe.downhillTargetSpeed:n,u=Math.max(5,h-(i?0:s.ground?.conveyorZ??0)),d=c*Js((s.x+e)*.5,(s.z+t)*.5),f=Math.hypot(d,l-(s.ground?.conveyorX??0)*d/u)/u,p=s.time+f,x=i?1.43:.61+c*.32,m=Qs(e,t,p,s.y+x);if(!m||m.y-s.y>x||s.y-m.y>(i?3:.7+c*.42))return null;let g=Math.min(e-m.left,m.right-e);if(g<qh-.08)return null;let S=0,E=!1,y=s.y,P=s.ground,T=i?8:4,b=Math.min(.72,Math.max(.5,f+.06));for(let F=1;F<=T;F++){let B=F/T,X=mn(s.x,e,B),k=mn(s.z,t,B),Q=mn(s.time,p,B),ae=mn(s.y,m.y,B),ie=Qs(X,k,Q,Math.max(y+.72,ae+.34)),Pe=ie&&ie.y-y>.43,it=ie&&P&&Math.max(ie.left,P.left)-Math.min(ie.right,P.right)>.08,K=!ie||Pe||it||!i&&y-ie.y>.76,ee=ie?.y??ae,ce=Xr(X,ee,k,Q);if(!i&&K)return null;if(i){(K||ce>.08)&&(E=!0);let ne=b*B,ye=s.y+mv(ne);if(ce>.15&&ee+ce>ye-.13||F<T&&ie&&ie.y>ye+.23)return null}else{if(ce>=1.45)return null;ce>.08&&(S+=.22+ce*(.95-a.risk*.4)),S+=Cf(X,ee,k)*(.22-a.risk*.065)}y=ee,P=ie}if(i&&!E&&Math.abs(m.y-s.y)<.58)return null;let v=0;for(let F of o){if(F===r||F.finished||Math.abs(F.z-r.z)>16)continue;let B=p-s.time,X=F.z+F.vz*B;Math.abs(X-t)<1.65&&Math.abs(F.y-m.y)<1.25&&Math.abs(F.x-e)<1.2&&F.vz>r.vz-1.5&&(v+=a.blocking*.11)}let _=Math.abs(l/c-s.xControl)*.24+Math.abs(l)*.026,M=Math.max(0,1.05-g)*(.25-a.risk*.09),w=a.recovery??0,L=i?.2-a.risk*.14+w*.52:0,D=m.moving?.12-a.risk*.1+w*.26:0,U=Math.abs(e-a.laneBias)*.003;return{x:e,y:m.y,z:t,time:p,ground:m,xControl:l/c,parent:s,jump:i,cost:s.cost+f+S+_+M+L+D+v+U+xv(s,e,m.y,t,r)}}function Sf(s,e){let t=`${Math.round(e.x/.95)}:${Math.round(e.y/1.2)}`,n=s.get(t);(!n||e.cost<n.cost)&&s.set(t,e)}function _v(s){return nn.find(t=>t.kind===s.faction.optimalPortal&&t.z<s.z&&s.z-t.z<=18&&!s.usedPortals.has(t.id))?.x}function Pf(s,e,t){let n=[Math.min(t,4),2,.7,0];for(let i of n){let r=s.z-i,o=Zh(r,e+i/12).filter(h=>h.y<s.y+1.1&&h.y>s.y-3);if(!o.length)continue;let a=_v(s)??s.x,c,l=1/0;for(let h of o){let u=Da(a,h.left+.88,h.right-.88);for(let d of[u,(h.left+h.right)/2,h.left+.94,h.right-.94]){let f=Math.abs(d-s.x)*.18;for(let p=.25;p<=1;p+=.25)f+=Xr(mn(s.x,d,p),mn(s.y,h.y,p),s.z-i*p,e+i*p/8)*2;f<l&&(l=f,c={x:d,y:h.y,z:r})}}if(c)return c}return{x:s.x,y:s.y,z:s.z-.3}}function If(s,e,t){let n=Zh(s.z,e).filter(o=>Math.abs(o.y-s.y)<2.4&&s.x>=o.left-.8&&s.x<=o.right+.8),i,r=1/0;for(let o of n){let a=s.z-2.8;for(let c of[o.left+.92,o.right-.92,(o.left+o.right)/2]){let l=Qs(c,a,e+.4,s.y+1.05);if(!l)continue;let h=Xr(c,l.y,a,e+.4)*2.2;for(let u of Kh(a)){let d=u.source;Math.abs(l.y-d.yBase)<.85&&(h+=Math.max(0,d.armRadius+.9-Math.abs(c-d.x))*.8)}h+=Math.abs(c-t)*.025,h-=Math.min(Math.abs(s.x-c),4)*.06,h<r&&(r=h,i={x:c,y:l.y,z:a})}}return i??Pf(s,e,La)}function Lf(s,e,t,n){let i=xe.runSpeed,r=Qs(s.x,s.z,t,s.y+.68),o={x:s.x,y:r?r.y:s.y,z:s.z,ground:r,time:t,cost:0,xControl:s.vx/Math.max(8,-s.vz),parent:null,jump:!1},a=Array.from({length:n.lookahead+1},()=>new Map);Sf(a[0],o);let c=o;for(let p=0;p<n.lookahead;p++){let x=[...a[p].values()].sort((m,g)=>m.cost-g.cost).slice(0,pv);for(let m of x)for(let g=1;g<=2&&p+g<=n.lookahead;g++){let S=g===2;if(S&&!m.ground)continue;let E=o.z-(p+g)*La;if(E<Tt-5)continue;let y=m.time+g*La/i;for(let P of gv(E,y,m.x)){let T=yv(m,P,E,i,S,s,e,n);T&&Sf(a[p+g],T)}}}for(let p=a.length-1;p>0;p--){let x=[...a[p].values()].sort((m,g)=>m.cost-g.cost);if(x.length){c=x[0];break}}let l=[];for(let p=c;p?.parent;p=p.parent)l.unshift(p);let h=l[0],u=l[1],d=h?{x:h.x,y:h.y,z:h.z}:Pf(s,t,La);h&&u&&!h.jump&&!u.jump&&Math.abs(h.xControl-u.xControl)<.5&&(d={x:mn(h.x,u.x,.36),y:mn(h.y,u.y,.36),z:mn(h.z,u.z,.36)});let f=e.find(p=>p!==s&&!p.finished&&s.z-p.z>.7&&s.z-p.z<6&&Math.abs(p.x-s.x)<1.15&&Math.abs(p.y-s.y)<1.25);return{target:d,jump:!!h?.jump,safeDash:!!(u&&!h.jump&&!u.jump&&Math.abs(h.x-s.x)<.9&&Math.abs(u.x-s.x)<1.1&&Math.abs(h.y-s.y)<.8&&$h(s,t,Math.abs(h.x-s.x)*.3+s.x)),overtaking:!!f&&Math.abs(d.x-f.x)>1}}function $h(s,e,t){for(let i of[1.8,3.6,5.4,7.2,9.4]){let r=s.z-i,o=mn(s.x,t,Math.min(1,i/5)),a=e+i*Js(o,r)/xe.dashSpeed,c=Qs(o,r,a,s.y+i*.35+.3);if(!c||c.y<s.y-i*.35-.38||Math.min(o-c.left,c.right-o)<.68||Cf(o,c.y,r)>.12||Xr(o,c.y,r,a)>.12)return!1}let n=li[s.checkpointIndex+1];return!n||s.z-n.zTrigger>.1}function Df(s,e,t){if(!s.grounded||s.hitStunTimer>0||s.dashTimer>0)return!1;let n=Math.max(7,-s.vz)/Js(s.x,s.z);for(let i of[.18,.26,.34]){let r=s.z-n*i,o=mn(s.x,t,i*1.2),a=Qs(o,r,e+i,s.y+1.1);if(!a)continue;let c=Xr(o,a.y,r,e+i);if(c>.12&&c<1.33)return!0}return!1}var jh=class{state;constructor(e){this.state=e>>>0||1}next(){let e=this.state;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e>>>0,this.state/4294967295}range(e,t){return e+this.next()*(t-e)}},vv={AGGRESSIVE:{reactionSeconds:.15,throttle:1,lookahead:7,risk:.61,blocking:1.15,laneHold:.92,boostReserve:.28,boostRepeatAfter:.43,jumpAccuracy:.99},RISK_TAKER:{reactionSeconds:.18,throttle:1,lookahead:7,risk:.95,blocking:1.05,laneHold:.82,boostReserve:.12,boostRepeatAfter:.32,jumpAccuracy:.94},BALANCED:{reactionSeconds:.2,throttle:.99,lookahead:7,risk:.53,blocking:.97,laneHold:.86,boostReserve:.96,boostRepeatAfter:.56,jumpAccuracy:.97},CAUTIOUS:{reactionSeconds:.25,throttle:.97,lookahead:7,risk:.18,blocking:1.05,laneHold:.85,boostReserve:1.55,boostRepeatAfter:.82,jumpAccuracy:.98},INCONSISTENT:{reactionSeconds:.27,throttle:.95,lookahead:6,risk:.42,blocking:.66,laneHold:.79,boostReserve:.75,boostRepeatAfter:.62,jumpAccuracy:.88}},Jh=(s,e,t)=>Math.min(t,Math.max(e,s)),Yr=class{racerIndex;profile;style;rng;bias;tempoPhase;line=null;replanAt=0;nextDashDecision=0;nextJumpDecision=0;lastProgressZ=1/0;stalledTime=0;wasRespawning=!1;wasGrounded=!0;landingX=null;lastHit=0;retreatUntil=0;retreatCooldownUntil=0;failedCheckpoint=-1;repeatFalls=0;constructor(e,t,n){this.racerIndex=e,this.profile=t,this.rng=new jh(n+e*7919),this.style=vv[t],this.bias=this.rng.range(-6.5,6.5),this.tempoPhase=this.rng.range(0,Math.PI*2)}computeInput(e,t,n,i,r){if(e.finished)return{moveX:0,moveZ:0,jumpPressed:!1,dashPressed:!1,cameraYaw:0};let o=e.respawnInvulnTimer>0;if(o&&!this.wasRespawning&&(this.line=null,this.landingX=null,this.lastProgressZ=e.z,this.stalledTime=0,this.retreatUntil=0,this.repeatFalls=e.checkpointIndex===this.failedCheckpoint?this.repeatFalls+1:1,this.failedCheckpoint=e.checkpointIndex),this.wasRespawning=o,e.z<this.lastProgressZ-.54?(this.lastProgressZ=e.z,this.stalledTime=0):this.stalledTime+=i,e.grounded&&!this.wasGrounded&&(this.landingX=null,this.replanAt=n),this.wasGrounded=e.grounded,e.hitStunTimer>this.lastHit+.1&&(this.landingX=null,this.replanAt=n),this.lastHit=e.hitStunTimer,!this.line||n>=this.replanAt){let v=Math.sin(n*2.3+this.tempoPhase)>0?1:-1;if(this.stalledTime>.72&&this.landingX===null){let _=If(e,n,v*13);this.line={target:_,jump:!1,safeDash:!1,overtaking:!1}}else{let _=e.checkpointIndex===this.failedCheckpoint?Math.min(3,this.repeatFalls):0;this.line=Lf(e,t,n,{...this.style,laneBias:this.bias,recovery:_})}this.replanAt=n+this.style.reactionSeconds*this.rng.range(.88,1.12)}let a=this.line;if(!e.onDownhill&&this.stalledTime>1.55&&n>=this.retreatCooldownUntil&&(this.retreatUntil=n+.54,this.retreatCooldownUntil=n+2.5,this.landingX=null),n<this.retreatUntil)return{moveX:Jh((a.target.x-e.x-e.vx*.075)*.4,-.46,.46),moveZ:.94,jumpPressed:e.grounded,dashPressed:!1,cameraYaw:0};let c=this.landingX??a.target.x,l=c-e.x,h=Math.max(1.1,e.z-a.target.z),u=e.grounded?this.style.laneHold:.71,d=Jh(l*u/Math.max(2.2,h*.73)-e.vx*.032,-.92,.92);e.onDownhill&&(d=Jh(d,-.86,.86));let f=!1;if(n>=this.nextJumpDecision&&e.grounded&&e.hitStunTimer<=0&&e.dashTimer<=0){let v=a.jump&&e.vz<-6,_=!v&&Df(e,n,c);(v||_)&&(f=v||this.rng.next()<this.style.jumpAccuracy,this.nextJumpDecision=n+(f?.3:.072),v&&f&&(this.landingX=c)),this.stalledTime>.95&&Math.abs(l)>.75&&(f=!0)}let p=e.z<Tt+43,x=xe.dashCooldown-e.dashCooldownTimer,m=e.dashCooldownTimer<=0||e.boostEnergy>=1&&x>=this.style.boostRepeatAfter,g=p||a.overtaking?0:this.style.boostReserve,S=e.boostEnergy>=g+(e.dashCooldownTimer>0?1:0),E=-e.vz>(e.onDownhill?16:8.5)&&e.boostTimer<=.08,y=a.safeDash&&Math.abs(d)<(a.overtaking?.38:.18),P=a.overtaking&&Math.abs(d)<.31&&Math.abs(l)<1.5,T=!1;if(n>=this.nextDashDecision&&e.grounded&&!f&&!a.jump&&e.dashTimer<=0&&e.hitStunTimer<=0&&e.z<-14&&E&&(y||P)&&m&&S){let v=e.x+d*xe.dashSpeed*xe.dashDuration;T=$h(e,n,v),this.nextDashDecision=n+(T?this.style.boostRepeatAfter:.12)}let b=this.style.throttle;return this.profile==="INCONSISTENT"&&(b*=.97+.03*Math.sin(n*1.3+this.tempoPhase)),Math.abs(l)>h*.85&&!e.onDownhill&&(b*=.72),{moveX:d,moveZ:-b,jumpPressed:f,dashPressed:T,cameraYaw:0}}};var Na=class{keys=new Set;jumpQueued=!1;dashQueued=!1;cameraYawOffset=0;cameraPitchOffset=0;isDraggingMouse=!1;lastMouseX=0;lastMouseY=0;onRestartRequested=null;onPauseRequested=null;gameplayActive=!1;constructor(e){let t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{t.has(n.code)&&n.preventDefault(),this.keys.has(n.code)||(n.code==="Space"&&(this.jumpQueued=!0),(n.code==="ShiftLeft"||n.code==="ShiftRight"||n.code==="KeyE")&&(this.dashQueued=!0),n.code==="KeyR"&&this.gameplayActive&&this.onRestartRequested?.(),(n.code==="Escape"||n.code==="KeyP")&&this.onPauseRequested?.()),this.keys.add(n.code)},{passive:!1}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.isDraggingMouse=!1}),e.addEventListener("mousedown",n=>{this.gameplayActive&&(this.isDraggingMouse=!0,this.lastMouseX=n.clientX,this.lastMouseY=n.clientY)}),window.addEventListener("mouseup",()=>{this.isDraggingMouse=!1}),window.addEventListener("mousemove",n=>{if(this.gameplayActive){if(document.pointerLockElement===e)this.cameraYawOffset-=n.movementX*.0028,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+n.movementY*.0022));else if(this.isDraggingMouse){let i=n.clientX-this.lastMouseX,r=n.clientY-this.lastMouseY;this.lastMouseX=n.clientX,this.lastMouseY=n.clientY,this.cameraYawOffset-=i*.0042,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+r*.0032))}}})}resetCameraOffsets(){this.cameraYawOffset=0,this.cameraPitchOffset=0}sampleInput(e,t){let n=0,i=0;(this.keys.has("ArrowUp")||this.keys.has("KeyW")||this.keys.has("KeyZ"))&&(i-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(i+=1),(this.keys.has("ArrowLeft")||this.keys.has("KeyA")||this.keys.has("KeyQ"))&&(n-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(n+=1),!this.isDraggingMouse&&i<-.1&&(this.cameraYawOffset*=Math.max(0,1-t*2.2));let r=this.jumpQueued||this.keys.has("Space"),o=this.dashQueued;return this.jumpQueued=!1,this.dashQueued=!1,{moveX:n,moveZ:i,jumpPressed:r,dashPressed:o,cameraYaw:e}}};var Ua=null,Oa=null;function Mv(){if(Ua)return Ua;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,61);return t.addColorStop(0,"rgba(5, 8, 12, 0.78)"),t.addColorStop(.38,"rgba(8, 12, 16, 0.52)"),t.addColorStop(.72,"rgba(10, 14, 20, 0.18)"),t.addColorStop(1,"rgba(10, 14, 20, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Ua=new Dt(s),Ua}function Ev(){if(Oa)return Oa;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");return e.strokeStyle="#F4FF00",e.lineWidth=6,e.setLineDash([20,11]),e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),Oa=new Dt(s),Oa}function qr(s,e,t,n){let i=new St,r=new St;i.add(r);let o=s.characterTemplates.get(e.id);if(!o)return{root:i,animPivot:r};let a=o.clone(!0),c=`${e.id}_${t%4}`,l=s.skinTextures.get(c)??null,h=s.envTextures.get("foil_crinkle_norm")??null;a.traverse(d=>{if(d.isMesh){let f=d;f.castShadow=!0,f.receiveShadow=!0;let p=x=>{let m=x;if(m.name.startsWith("Mat_Body_Wrap"))if(e.slug==="can"){let S=m.clone();return S.map=l,S.envMapIntensity=1.24,S}else return e.slug==="xxl"?new ct({name:m.name,map:l,color:16777215,metalness:.23,roughness:.34,normalMap:h,normalScale:new q(.17,.17),anisotropy:.37,anisotropyRotation:Math.PI*.5,clearcoat:.57,clearcoatRoughness:.2,envMapIntensity:1.32}):e.slug==="bottle"?new ct({name:m.name,map:l,color:16777215,metalness:.035,roughness:.26,clearcoat:.64,clearcoatRoughness:.13,envMapIntensity:1.4}):e.slug==="jar"?new fe({name:m.name,map:l,roughness:.73,envMapIntensity:.74}):new ct({name:m.name,map:l,color:16777215,metalness:.02,roughness:.39,clearcoat:.31,clearcoatRoughness:.24,envMapIntensity:1.15});else if(m.name.startsWith("Mat_Glass_Clear")||m.name.startsWith("Mat_Glass_Rim")){let S=m.name.startsWith("Mat_Glass_Rim"),E=new ct({name:m.name,color:S?12967640:14807533,transparent:!0,opacity:S?.46:.15,roughness:.085,clearcoat:1,clearcoatRoughness:.055,ior:1.5,depthWrite:!1,envMapIntensity:1.48});return E.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
              float grazing = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
              diffuseColor.a += (1.0 - diffuseColor.a) * 0.74 * grazing * grazing;`)},f.castShadow=!1,f.receiveShadow=!1,E}else{if(m.name.startsWith("Mat_Glass_Emerald"))return new ct({name:m.name,color:29745,roughness:.12,transmission:.32,thickness:.08,attenuationColor:new ue(1279044),attenuationDistance:.19,metalness:.02,clearcoat:1,clearcoatRoughness:.08,ior:1.51,envMapIntensity:1.62});if(m.name.startsWith("Mat_Foil_Silver")){let S=m.clone();return S.metalness=.84,S.roughness=.33,S.normalMap=h,S.normalScale=new q(.28,.28),S.envMapIntensity=1.54,S}else if(m.name.startsWith("Mat_Raw_Alu")){let S=m.clone();return S.metalness=.82,S.roughness=.27,S.envMapIntensity=1.44,S}else if(m.name.startsWith("Mat_Gold_Lid")){let S=m.clone();return S.color.setHex(16762146),S.metalness=.62,S.roughness=.32,S.envMapIntensity=1.42,S}else if(m.name.startsWith("Mat_Bag_Seal"))return new ct({name:m.name,color:m.color.clone(),metalness:.28,roughness:.34,normalMap:h,normalScale:new q(.24,.24),clearcoat:.55,envMapIntensity:1.32})}let g=m.clone();return g.envMapIntensity=1.15,g};Array.isArray(f.material)?f.material=f.material.map(p):f.material&&(f.material=p(f.material))}}),a.rotation.y=Math.PI,r.add(a);let u=$i[n]??$i[0];if(u.nodeName){let d=s.accessoryTemplates.get(u.id);if(d){let f=d.clone(!0);f.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),f.position.set(0,e.accessoryAttachY,0),f.rotation.y=Math.PI,f.scale.setScalar(e.accessoryScale),r.add(f)}}return{root:i,animPivot:r}}var Ba=class{state;root;animPivot;shadowMesh;playerRing=null;runCycle=0;constructor(e,t,n){this.state=t;let i=qr(e,t.faction,t.skinIndex,t.accessoryIndex);this.root=i.root,this.animPivot=i.animPivot,n.add(this.root);let r=new et(t.faction.widthMeters*1.55,t.faction.widthMeters*1.55);r.rotateX(-Math.PI*.5);let o=new xt({map:Mv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});if(this.shadowMesh=new Te(r,o),n.add(this.shadowMesh),t.isPlayer){let a=new et(1.48,1.48);a.rotateX(-Math.PI*.5);let c=new xt({map:Ev(),transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.playerRing=new Te(a,c),n.add(this.playerRing)}this.syncVisuals(0,0)}syncVisuals(e,t,n=0){let i=this.state,r=i.faction.animStyle,o=Math.hypot(i.vx,i.vz),a=Math.min(1.5,o/12.6);Nt(this.root.position,i.x,i.y,i.z);let c=kn(i.z);this.root.rotation.y=i.facingYaw+c;let l=i.isPlayer&&i.faction.slug==="can";if(this.root.scale.setScalar(l?1+.14*n:1),i.finished){this.runCycle+=t*9.5;let u=Math.abs(Math.sin(this.runCycle))*.36;this.animPivot.position.y=u,this.animPivot.rotation.set(Math.sin(this.runCycle*2)*.12,this.runCycle*.9,Math.cos(this.runCycle)*.14),this.animPivot.scale.set(1,1,1)}else{i.grounded&&o>.6?this.runCycle+=t*r.bounceFreq*(.58+.56*a):i.grounded||(this.runCycle+=t*4.2);let u=i.grounded&&o>.6?Math.abs(Math.sin(this.runCycle))*r.bounceAmp*Math.min(1.22,a):0,d=Math.cos(i.facingYaw),f=Math.sin(i.facingYaw),p=-i.vx*f-i.vz*d,x=i.vx*d-i.vz*f,m=i.dashTimer>0?-.14:0,g=-Math.max(-.22,Math.min(.32,p*.016))+(i.onDownhill?-.15:0)+m,S=-Math.max(-.32,Math.min(.32,x*.026))+(i.grounded&&o>1.2?Math.sin(this.runCycle)*.082:0),E=i.impactWobble*.36,y=Math.sin(e*28+i.index)*E,P=Math.cos(e*25+i.index)*E;this.animPivot.position.y+=(u-this.animPivot.position.y)*Math.min(1,t*18+.25),this.animPivot.rotation.x+=(g+y-this.animPivot.rotation.x)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.z+=(S+P-this.animPivot.rotation.z)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.y=0;let T=i.grounded&&o>1?Math.cos(this.runCycle*2)*r.squashAmount*.3*Math.min(1,a):0,v=1-Math.max(-.32,Math.min(.34,i.squash*(r.squashAmount/.14)+T)),_=1/Math.sqrt(Math.max(.55,v));this.animPivot.scale.set(_,v,_)}let h=pn(i.x,i.z,e,i.y+.16);if(h.found&&i.y>=h.y-.5){let u=Math.max(0,i.y-h.y),d=Math.max(.35,1-u*.14);this.shadowMesh.visible=!0,Nt(this.shadowMesh.position,i.x,h.y+.03,i.z),this.shadowMesh.rotation.order="YXZ",this.shadowMesh.rotation.y=c,this.shadowMesh.rotation.x=-Math.atan(h.slopeDyDz),this.shadowMesh.scale.setScalar(d),this.shadowMesh.material.opacity=Math.max(.2,.92-u*.16)}else this.shadowMesh.visible=!1;this.playerRing&&(this.playerRing.visible=this.shadowMesh.visible&&n<.75,Nt(this.playerRing.position,i.x,(h.found?h.y:i.y)+.045,i.z),this.playerRing.rotation.order="YXZ",this.playerRing.rotation.x=this.shadowMesh.rotation.x,this.playerRing.rotation.y=c+e*1.4)}dispose(e){e.remove(this.root),e.remove(this.shadowMesh),this.playerRing&&e.remove(this.playerRing)}};var Fa=class{scene;particles=[];rings=[];unitGeo=new ze(.18,.18,.18);ringGeo;boostTrail;boostGlow=0;constructor(e){this.scene=e,this.ringGeo=new ha(.75,1.05,32),this.ringGeo.rotateX(-Math.PI*.5);let t=new et(1.72,1);t.rotateX(-Math.PI/2),t.translate(0,0,.5),this.boostTrail=new Te(t,new Jt({transparent:!0,depthWrite:!1,side:Lt,blending:Uo,uniforms:{strength:{value:0},time:{value:0}},vertexShader:`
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
        }`})),this.boostTrail.visible=!1,this.boostTrail.rotation.order="YXZ",e.add(this.boostTrail)}updateBoost(e,t,n){let i=Math.hypot(e.vx,e.vz),r=e.finished||e.dashTimer<=0&&e.boostTimer<=0?0:Ce.smoothstep(i,13,23);this.boostGlow=Ce.damp(this.boostGlow,r,r>this.boostGlow?24:9,n);let o=this.boostTrail;if(o.visible=this.boostGlow>.012,!o.visible)return;o.material.uniforms.strength.value=this.boostGlow,o.material.uniforms.time.value=t,Nt(o.position,e.x,e.y+.23,e.z);let a=i>7?Math.atan2(-e.vx,-e.vz):e.facingYaw;o.rotation.y=a+kn(e.z),o.rotation.x=e.onDownhill?-.18*Math.cos(a):0,o.scale.z=2.8+this.boostGlow*4.2}spawnBurst(e,t,n,i,r=12,o=6.5){let a=new xt({color:i});for(let c=0;c<r;c++){let l=c/r*Math.PI*2+Math.random()*.5,h=o*(.45+Math.random()*.65),u=new Te(this.unitGeo,a);Nt(u.position,e,t+.5,n),this.scene.add(u),this.particles.push({mesh:u,vx:Math.cos(l)*h,vy:2.2+Math.random()*4.5,vz:Math.sin(l)*h,life:.48,maxLife:.48})}}spawnShockRing(e,t,n,i,r=3.8){let o=new xt({color:i,transparent:!0,opacity:.92,side:Lt,depthWrite:!1}),a=new Te(this.ringGeo,o);Nt(a.position,e,t+.08,n),this.scene.add(a),this.rings.push({mesh:a,life:.55,maxLife:.55,maxScale:r})}update(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),this.particles.splice(t,1);continue}n.vy-=16*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.mesh.rotation.x+=e*7,n.mesh.rotation.y+=e*9,n.mesh.scale.setScalar(Math.max(.05,n.life/n.maxLife))}for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1);continue}let i=1-n.life/n.maxLife,r=.6+i*n.maxScale;n.mesh.scale.setScalar(r),n.mesh.material.opacity=(1-i)*.9}}clear(){this.boostGlow=0,this.boostTrail.visible=!1;for(let e of this.particles)this.scene.remove(e.mesh);for(let e of this.rings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0,this.rings.length=0}};var Kr=new C;function An(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Kr.copy(e),Kr[n]=0,Kr.normalize();let l=.5*o/(o+a),h=1-Kr.angleTo(s)/c;return Math.sign(Kr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ye=class extends ze{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new C,x=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:p.set(1,0,0),d[g+0]=An(p,c,"z","y",r,n),d[g+1]=1-An(p,c,"y","z",r,t);break;case 1:p.set(-1,0,0),d[g+0]=1-An(p,c,"z","y",r,n),d[g+1]=1-An(p,c,"y","z",r,t);break;case 2:p.set(0,1,0),d[g+0]=1-An(p,c,"x","z",r,e),d[g+1]=An(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-An(p,c,"x","z",r,e),d[g+1]=1-An(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-An(p,c,"x","y",r,e),d[g+1]=1-An(p,c,"y","x",r,t);break;case 5:p.set(0,0,-1),d[g+0]=An(p,c,"x","y",r,e),d[g+1]=1-An(p,c,"y","x",r,t);break}}};function za(s){let e=document.createElement("canvas"),t=e.width=1024,n=e.height=1024,i=e.getContext("2d"),r={concrete:[117,116,109],industrial:[131,125,112],descent:[94,100,100]}[s],o=4939629,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),c=document.createElement("canvas");c.width=t,c.height=n;let l=c.getContext("2d"),h=i.createImageData(t,n),u=l.createImageData(t,n),d=s==="descent";for(let x=0;x<n;x++){let m=x/n,g=Math.sin(m*Math.PI*5)*.55+Math.cos(m*Math.PI*16)*.45;for(let S=0;S<t;S++){let E=S/t,y=(x*t+S)*4,P=(a()+a()-1)*8,T=g*Math.cos(E*Math.PI*9)+Math.sin(m*11+E*24)*.48,b=Math.max(Math.cos(E*Math.PI*6)-.15,0),v=T*(d?7:4)-b*4;for(let M=0;M<3;M++)h.data[y+M]=r[M]+P+v;let _=(d?166:190)-b*68+T*22+P*1.35;u.data[y]=_,u.data[y+1]=_,u.data[y+2]=_,u.data[y+3]=h.data[y+3]=255}}if(i.putImageData(h,0,0),l.putImageData(u,0,0),s!=="descent"){i.fillStyle="#00000026";for(let x of[208,512,814])i.fillRect(x,0,2,n);for(let x of[0,342,684])i.fillRect(0,x,t,3);i.fillStyle="#ffffff18";for(let x of[3,345,687])i.fillRect(0,x,t,1)}for(let x of[0,947])if(i.fillStyle=s==="descent"?"#263b3e":"#a5a9a5",i.fillRect(x,0,77,n),i.fillStyle=s==="descent"?"#e7f12d":"#dfdfd4",i.fillRect(x===0?74:947,0,s==="descent"?9:4,n),s==="descent"){i.fillStyle="#e8e9de";for(let m=0;m<n;m+=171)i.fillRect(x+(x===0?21:42),m,17,20)}if(s==="descent"){for(let x of[0,342,683])i.fillStyle="#505857",i.fillRect(0,x,t,4),i.fillStyle="#a1a59f",i.fillRect(0,x+4,t,2),l.fillStyle="#c0c0c0",l.fillRect(0,x,t,4),l.fillStyle="#6a6a6a",l.fillRect(0,x+4,t,2);i.fillStyle="#d8ddd5";for(let x of[64,402,744]){i.fillRect(507,x,10,89);for(let m of[271,740])i.fillRect(m,x+25,13,34)}}let f=new Dt(e);f.colorSpace=Qe;let p=new Dt(c);for(let x of[f,p])x.wrapS=x.wrapT=$t,x.anisotropy=8;return{map:f,roughnessMap:p}}var Nf="#EBECE6",Uf="#F4FF00",Of="#101010";function pe(s,e,t,n,i=0){let r=i>0?new Ye(...t,2,i):new ze(...t);s(r,e,n)}function pt(s,e,t,n,i,r=i){let o=new C(...t),a=new C(...n),c=a.clone().sub(o),l=new ze(i,c.length(),r);l.applyQuaternion(new Ct().setFromUnitVectors(new C(0,1,0),c.normalize()));let h=o.lerp(a,.5);s(l,e,[h.x,h.y,h.z])}function Xt(s,e,t,n,i,r,o=n){let a=new tt(o,n,i,18);r==="x"&&a.rotateZ(Math.PI/2),r==="z"&&a.rotateX(Math.PI/2),s(a,e,t)}function Bf(s,e,t,n,i,r,o,a=0,c=!1){let l=document.createElement("canvas");l.width=1024,l.height=256;let h=l.getContext("2d");h.fillStyle=c?Nf:"#123B34",h.fillRect(0,0,1024,256),h.fillStyle=Uf,h.beginPath(),h.moveTo(0,0),h.lineTo(236,0),h.lineTo(171,256),h.lineTo(0,256),h.fill(),h.fillStyle=Of,h.font='italic 900 114px "Arial Black", Arial, sans-serif',h.fillText(i,26,167,149),h.fillStyle=c?Of:Nf,h.font='italic 900 79px "Arial Black", Arial, sans-serif',h.fillText(r,251,130,707),h.fillStyle=c?"#345950":Uf,h.font="bold 29px monospace",h.fillText(o,258,195,695),h.fillRect(255,151,707,3);let u=new Dt(l);u.colorSpace=Qe,u.anisotropy=8;let d=new fe({map:u,emissiveMap:u,emissive:16777215,emissiveIntensity:.18,roughness:.72,metalness:0}),f=new et(t,n);f.rotateY(a),s(f,d,e,!1,!0)}function Sv(){return new ct({color:3698551,roughness:.27,metalness:.54,clearcoat:.5,clearcoatRoughness:.26})}function bv(s,e,t,n,i=7.25){for(let r of[-1,1])pe(s,e.concrete,[2.6,3.9,4.2],[r*15.1,i,t],.12),pe(s,e.alloy,[2.8,.29,4.4],[r*15.1,i+1.98,t],.04),pt(s,e.structure,[r*15.15,i+2.15,t],[r*14.95,n-3.15,t],1.64,2.1),pt(s,e.enamel,[r*14.95,n-3.15,t],[r*10.55,n,t],1.88,2.08);pe(s,e.enamel,[22.24,1.88,2.08],[0,n,t],.14),pe(s,e.structure,[21,.29,1.98],[0,n-.87,t],.06)}function Qh(s,e){let t=Pt.find(n=>n.section===e&&n.zStart>=s&&n.zEnd<=s);if(!t)throw new Error(`Architecture outside section ${e} at Z=${s}`);return Ce.lerp(t.yStart,t.yEnd,(t.zStart-s)/(t.zStart-t.zEnd))}function Tv(s,e,t,n,i,r,o){let a=i-12,c=t*17.6;pe(s,e.concrete,[8.5,9.4,10],[c+t*2.6,a,n],.16);for(let l of[-4.75,4.75])pt(s,e.structure,[c+t*4.2,a+3.7,n+l],[c,r,n+l*.38],1.32,1.58),pt(s,e.enamel,[c-t*2.4,a+3.7,n+l],[c,r,n+l*.38],1.25,1.45),pe(s,e.safety,[2.05,.48,1.7],[c,r+.23,n+l*.38],.065);pe(s,e.structure,[3,3.3,6.4],[c,r+1.72,n],.19),pe(s,e.enamel,[3.35,.52,6.67],[c,r+3.6,n],.1),Xt(s,e.alloy,[c-t*1.53,r+1.62,n],.84,.34,"x"),Xt(s,e.safety,[c-t*1.76,r+1.62,n],.4,.17,"x"),Bf(s,[c,r+1.81,n+3.22],2.65,1.1,o,"LEVAGE","ASCENSION",0)}function Ff(s,e){let t=Sv(),n=[-821,-860,-909,-951].map((i,r)=>{let o=Qh(i,7),a=o+(r===3?9.4:8.1+r%2*3.2);return{z:i,deck:o,high:a}});for(let i of[-1,1]){n.forEach(({z:r,deck:o,high:a},c)=>{Tv(s,e,i,r,o,a,String(c+1).padStart(2,"0"))});for(let r=0;r<n.length-1;r++){let o=n[r],a=n[r+1],c=i*16.36,l=(o.z+a.z)/2,h=(o.high+a.high)/2-.15;pt(s,e.alloy,[c,o.high+1.63,o.z],[c,h,l],.16),pt(s,e.alloy,[c,h,l],[c,a.high+1.63,a.z],.16),pt(s,e.structure,[c,o.high+1.14,o.z],[c,h-.49,l],.105),pt(s,e.structure,[c,h-.49,l],[c,a.high+1.14,a.z],.105)}for(let[r,o]of[[-796,-844],[-844,-864],[-864,-912],[-912,-926],[-926,-950]]){let a=Qh(r,7)+2.2,c=Qh(o,7)+2.2,l=i*15.3,h=Math.hypot(o-r,c-a),u=new ze(2,.37,h);u.rotateX(Math.atan2(c-a,Math.abs(o-r))),s(u,e.structure,[l,(a+c)*.5,(r+o)*.5]),pt(s,e.safety,[l-i*.94,a+1.15,r],[l-i*.94,c+1.15,o],.11),pt(s,e.enamel,[l-i*.94,a+.55,r],[l-i*.94,c+.55,o],.095);for(let d=r;d>o-.01;d-=5){let f=Ce.lerp(a,c,(r-d)/(r-o));pt(s,e.safety,[l-i*.94,f,d],[l-i*.94,f+1.15,d],.085)}}}bv(s,e,-961,40.1,31.2),pe(s,e.structure,[15.2,2.83,.66],[0,39.35,-959.88],.16),Bf(s,[0,39.35,-959.53],14.65,2.49,"+32","SOMMET","DESCENTE \xC9CRASANTE  /  08");for(let i of[-1,1])pe(s,e.concrete,[5.4,12.2,7.3],[i*16.4,27.5,-962.2],.16),pe(s,t,[.27,2.5,4.66],[i*13.62,31.76,-961.95],.058),pe(s,e.enamel,[5.8,.68,7.74],[i*16.4,34.1,-962.2],.09)}var is=[-1,1];function zf(s,e){let t=new fe({color:1188384,roughness:.82}),n=e.rubber,i=new fe({color:16313795,emissive:16770982,emissiveIntensity:1.4,roughness:.4}),r=new fe({color:16757811,emissive:16740118,emissiveIntensity:.76,roughness:.38}),o=new fe({color:15068969,roughness:.74});function a(v,_=0){let M=Pt.filter(F=>F.zStart>=v-_&&F.zEnd<=v+_);if(!M.length)return;let w=1/0,L=-1/0,D=1/0,U=-1/0;for(let F of M){w=Math.min(w,F.xCenter-F.width*.5),L=Math.max(L,F.xCenter+F.width*.5);for(let B of[v-_,v+_]){let X=Ce.clamp((F.zStart-B)/(F.zStart-F.zEnd),0,1),k=Ce.lerp(F.yStart,F.yEnd,X);D=Math.min(D,k),U=Math.max(U,k)}}return{left:w,right:L,low:D,high:U,x:(L+w)*.5}}function c(v,_,M,w,L){let D=document.createElement("canvas");D.width=768,D.height=192;let U=D.getContext("2d");U.fillStyle="#132c27",U.fillRect(0,0,768,192),U.strokeStyle="#57a991",U.lineWidth=5,U.strokeRect(7,7,754,178),U.fillStyle="#f4ff00",U.beginPath(),U.moveTo(8,8),U.lineTo(198,8),U.lineTo(153,184),U.lineTo(8,184),U.closePath(),U.fill(),U.fillStyle="#101c18",U.font="italic 900 90px Arial, sans-serif",U.fillText(M,29,125,112),U.fillStyle="#f1f7ed",U.font="italic 900 55px Arial, sans-serif",U.fillText(w,208,90,527),U.fillStyle="#f4ff00",U.font="bold 28px monospace",U.fillText(L,214,143,501);let F=new Dt(D);F.colorSpace=Qe,F.anisotropy=8;let B=new fe({map:F,emissiveMap:F,emissive:16777215,emissiveIntensity:.27,metalness:0,roughness:.7}),X=_*.25;pe(s,t,[_+.16,X+.17,.17],[v[0],v[1],v[2]-.09]),s(new et(_,X),B,v,!1,!0)}function l(v,_){s(new ze(...v),i,_,!1)}function h(v,_,M,w){let L=Pt.find(ie=>ie.zStart>=_&&ie.zEnd<=_&&Math.abs(v-ie.xCenter)<=ie.width*.5);if(!L)return;let D=L.zStart-L.zEnd,U=(L.yEnd-L.yStart)/D,F=L.yStart+U*(L.zStart-_)+.07,B=document.createElement("canvas");B.width=512,B.height=256;let X=B.getContext("2d");X.fillStyle="#ffda42",X.fillRect(0,0,512,256),X.fillStyle="#252520";for(let ie=-60;ie<552;ie+=60)X.beginPath(),X.moveTo(ie,0),X.lineTo(ie+32,0),X.lineTo(ie+70,36),X.lineTo(ie+38,36),X.closePath(),X.fill();X.textAlign="center",X.font="italic 900 101px Arial, sans-serif",X.fillText(M,256,177,451);let k=new Dt(B);k.colorSpace=Qe;let Q=new fe({map:k,roughness:.78}),ae=new et(w,2.2).rotateX(-Math.PI*.5+Math.atan(U));s(ae,Q,[v,F,_],!1,!0)}function u(v,_){let M=a(v,4.6);if(!M)return;let w=_<0?M.left-.76:M.right+.76,L=w+_*1.36,D=M.high;pe(s,e.structure,[2.6,5.4,7.6],[L,D+2,v],.12),pe(s,e.enamel,[2.72,.68,7.95],[L,D+4.55,v],.12);let U=w-_*.02;for(let F of[-3.5,0,3.5])pe(s,e.alloy,[.17,3.3,.18],[U,D+1.73,v+F],.025);pe(s,e.safety,[.16,.22,7.6],[U,D+.44,v],.024),pe(s,e.enamel,[.15,1.14,7.5],[U,D+3.75,v],.034),l([.12,.13,6.03],[U-_*.1,D+3,v])}function d(v,_){let M=Math.hypot(_[0]-v[0],_[2]-v[2]),w=Math.max(1,Math.ceil(M/2.1));for(let L of[.58,1.1])pt(s,e.safety,[v[0],v[1]+L,v[2]],[_[0],_[1]+L,_[2]],.11);for(let L=0;L<=w;L++){let D=L/w,U=Ce.lerp(v[0],_[0],D),F=Ce.lerp(v[1],_[1],D),B=Ce.lerp(v[2],_[2],D);pe(s,e.safety,[.11,1.16,.12],[U,F+.57,B])}}function f(v,_){let M=a(v,4.8);if(!M)return;let w=(_<0?M.left:M.right)+_*2.55,L=M.low-.2;pe(s,e.concrete,[4.1,1.4,8.1],[w,L+.22,v],.1),pe(s,e.enamel,[3.92,4.15,6.3],[w,L+3,v],.19),pe(s,e.structure,[4.16,.74,6.65],[w,L+4.85,v],.09),pe(s,e.safety,[4.22,.22,6.7],[w,L+5.16,v],.04),pe(s,t,[2.74,1.92,.29],[w,L+2.68,v+3.18],.12),pe(s,e.alloy,[2.02,.18,.13],[w,L+3.6,v+3.35],.03);for(let D of[2.2,2.58,2.96])pe(s,e.structure,[2.2,.1,.12],[w,L+D,v+3.35]);for(let D of[-2.15,2.15])Xt(s,e.alloy,[w+_*.9,L+5.51,v+D],.43,1.28,"y"),Xt(s,e.enamel,[w+_*.9,L+6.27,v+D],.61,.23,"y");d([w-_*1.53,L+4.89,v-2.75],[w-_*1.53,L+4.89,v+2.75])}function p(v,_,M,w,L){let D=a(v,3.65);if(!D)return;let U=D.left-1.28,F=D.right+1.28,B=F-U,X=D.high+(L==="drop"?5.7:L==="bridge"?5.9:4.7),k=D.low-1.8,Q=L==="bridge"?4.4:2.8,ae=L==="drop"?1.05:1.43;for(let ie of is){let Pe=ie<0?U:F;pe(s,e.concrete,[2.15,1.68,3.48],[Pe,k+.9,v],.14),pe(s,e.enamel,[1.76,X-k-1.4,2.65],[Pe,(X+k+1.4)*.5,v],.16),pe(s,e.structure,[1.17,2.45,.18],[Pe,D.low+1.8,v+1.35],.04),pe(s,e.safety,[1.61,.26,2.71],[Pe,D.low+.42,v],.05);for(let it of[1.62,2.21,2.8])pe(s,e.alloy,[.69,.092,.15],[Pe,D.low+it,v+1.47]);pt(s,e.structure,[Pe,X-.42,v+.88],[Pe-ie*1.78,X+.78,v+.88],.32,.33),pe(s,r,[.34,.3,.08],[Pe-ie*.75,X-.58,v+1.42],.032)}if(pe(s,e.structure,[B+1.25,ae,Q],[D.x,X+ae*.5,v],.13),pe(s,e.enamel,[B+1.65,.37,Q+.4],[D.x,X+ae+.14,v],.07),pe(s,e.safety,[B+1.26,.17,.22],[D.x,X+ae-.01,v+Q*.52],.024),l([B*.78,.09,.28],[D.x,X-.035,v+Q*.28]),c([D.x,X+.65,v+Q*.51+.15],Math.min(10.8,B*.7),_,M,w),L==="bridge"){let ie=X+ae+.35;d([U,ie,v-1.58],[F,ie,v-1.58]);for(let Pe of is)pe(s,e.cladding,[1,1.1,2],[D.x+Pe*B*.42,ie+.54,v])}}function x(v,_,M,w){let L=M+1.95;pe(s,e.concrete,[3.42,.71,4.04],[v,_+.31,M],.09),pe(s,e.enamel,[3.03,2.59,3.53],[v,_+1.94,M],.15),pe(s,e.safety,[3.25,.25,3.77],[v,_+3.28,M],.04),pe(s,t,[2.31,1.44,.33],[v,_+1.76,L-.17],.14),pe(s,n,[1.96,.18,.62],[v,_+1.09,L+.17],.026),pe(s,e.alloy,[2.16,.15,.17],[v,_+2.45,L+.02],.024),pe(s,r,[.4,.25,.17],[v-w*1.05,_+2.86,L-.02],.03),Xt(s,e.enamel,[v+w*.85,_+3.73,M],.38,.73,"y"),Xt(s,e.alloy,[v+w*.85,_+4.18,M],.51,.18,"y")}function m(v,_,M,w,L){let D=a(v,2.5);if(!D)return;let U=Math.min(D.left-.95,M-w-L*.5),F=Math.max(D.right+.95,M+w+L*.5);for(let B of is){let X=(B<0?U:F)+B*1.63;x(X,_-.36,v,B);let k=(B<0?U:F)+B*.54;pe(s,e.structure,[1.12,.26,2.37],[k,_+.05,v],.05),Xt(s,e.alloy,[k,_+.19,v],.18,2.04,"z"),l([.12,.1,1.34],[k-B*.3,_+.24,v])}if(D.high-D.low<.16)for(let B of is){let X=B<0?D.left:D.right;for(let k of[-1.65,1.65]){let Q=new ze(1.13,.012,.2);Q.rotateY(B*-.48),s(Q,o,[X-B*.77,_+.026,v+k],!1)}}}function g(v,_,M,w,L){let D=_-w*.43,U=_+w*.43;for(let F of[D,U]){let B=v-L*.5,X=v+L*.5;pt(s,e.enamel,[F,M-2.18,B],[F,M-2.18,X],.25);let k=Math.ceil(L/2.1);for(let Q=0;Q<k;Q++){let ae=X-Q*L/k,ie=X-(Q+1)*L/k,Pe=Q%2?.86:2.17;pt(s,e.structure,[F,M-Pe,ae],[F,M-(3.03-Pe),ie],.15)}}pe(s,e.concrete,[Math.min(3.5,w*.63),3.8,2.6],[_,M-3.49,v],.14),pe(s,e.safety,[Math.min(3.76,w*.66),.23,2.73],[_,M-1.56,v],.047);for(let F of is){let B=F<0?D:U;pt(s,e.structure,[_,M-3.2,v],[B,M-1.45,v],.23)}}function S(v,_){let M=a(v,4);if(!M)return;let w=(_<0?M.left:M.right)+_*2.42,L=M.low-6.5,D=M.high+4.1;pe(s,e.concrete,[3.33,3.62,3.8],[w,L,v],.14);for(let U of[-1.22,1.22])pe(s,e.structure,[1.66,D-L,.58],[w,(D+L)/2,v+U],.07),pe(s,e.enamel,[1.83,.56,.64],[w,D-2.4,v+U],.08);pt(s,e.enamel,[w,L+2.2,v-1.2],[w,D-1.1,v+1.2],.28,.3),pe(s,e.enamel,[3.38,1.45,3.8],[w,D,v],.19),pe(s,e.cladding,[3.62,.27,3.99],[w,D+.74,v],.08),Xt(s,e.alloy,[w-_*1.77,D,v],.63,.34,"x"),Xt(s,e.safety,[w-_*1.98,D,v],.36,.17,"x"),Xt(s,t,[w-_*1.27,D-3.5,v],.07,5.64,"y"),pe(s,e.safety,[.48,1.13,1.28],[w-_*1.32,D-4.55,v],.06),l([.13,.11,2],[w-_*1.46,D+.57,v])}function E(v,_){let M=a(v,1.9);if(!M)return;let w=(_<0?M.left:M.right)+_*1.18,L=M.high;pe(s,e.structure,[.84,1.36,1.73],[w,L+.61,v],.09),pe(s,e.safety,[.92,.22,1.82],[w,L+1.25,v],.08);for(let D of[-.46,0,.46])pe(s,r,[.13,.37,.24],[w-_*.46,L+.88,v+D],.02)}function y(){for(let v of ai){let _=v.width*.5;for(let M of[.23,.76]){let w=Ce.lerp(v.zStart,v.zEnd,M),L=v.yBase-1.12-(v.moveAxis==="y"?v.amplitude:0),D=v.moveAxis==="x"?v.amplitude:0;pe(s,e.enamel,[v.width+D*2,.38,1.65],[v.xBase,L,w],.08),pe(s,e.safety,[v.width+D*2,.14,.17],[v.xBase,L+.15,w+.76]);for(let U of is){let F=v.xBase+U*(_-.42);pe(s,e.structure,[.58,4.1,.68],[F,L-2.21,w],.06),Xt(s,e.alloy,[F,L-1.15,w],.19,2.11,"y"),pe(s,e.concrete,[1.24,.55,1.2],[F,L-4.18,w],.08)}}}}function P(v,_,M,w){let L=v-3.4,D=_+7.8;pe(s,e.enamel,[w,.46,4.35],[M,D,L],.16),pe(s,e.structure,[w-.48,.65,3.97],[M,D-.53,L],.1),pe(s,e.safety,[w-.2,.16,.21],[M,D+.072,L+2.18],.04),l([w-1.3,.06,.2],[M,D-.89,L+1.06]);for(let U of is){let F=M+U*(w*.33),B=M+U*(w*.5+2);Xt(s,e.alloy,[F,D+.62,L],.62,1.26,"y"),Xt(s,e.enamel,[F,D+1.19,L],.72,.28,"y"),pt(s,e.enamel,[F,D+1.2,L],[B,D+1.2,L-.85],1.01,.88),pt(s,e.structure,[B,D+1.25,L-.85],[B,_-1.1,L-.85],1.27)}}function T(v,_){let M=a(v,4.4);if(!M)return;let L=(_<0?M.left:M.right)+_*3.04,D=M.high+3.4,U=v+2.94;pe(s,e.structure,[3.25,8.2,6.26],[L,D-4.96,v],.2),pe(s,e.enamel,[5.23,5.54,5.79],[L,D,v],.24),pe(s,e.cladding,[5.47,.43,6.02],[L,D+2.85,v],.105),pe(s,e.safety,[5.57,.26,6.1],[L,D-2.49,v],.07),Xt(s,e.structure,[L,D+.23,U],1.68,.22,"z"),Xt(s,e.alloy,[L,D+.23,U+.13],1.47,.24,"z"),Xt(s,t,[L,D+.23,U+.26],1.25,.12,"z");for(let F=0;F<5;F++){let B=F*Math.PI*.4;pt(s,e.alloy,[L,D+.21,U+.38],[L+Math.sin(B)*1.15,D+.21+Math.cos(B)*1.15,U+.38],.12)}Xt(s,e.safety,[L,D+.23,U+.41],.29,.15,"z"),l([.22,.15,3.59],[L-_*2.41,D-2.13,v-.14])}p(-67,"02","COMPRESSION","CHICANE","intake");for(let[v,_]of[[-82,-1],[-96,1],[-119,-1],[-139,1]])f(v,_);p(-151,"03","CONVOYEURS","ROULEAUX  /  TRANSFERT","intake"),f(-176,-1),f(-218,1);for(let v of[-175,-182,-189,-196])u(v,1);for(let v of[-220,-227,-234])u(v,-1);p(-239,"03","COLLECTE","REGROUPEMENT DES VOIES","bridge"),p(-299,"04","LEVAGE","PASSERELLES  /  SAUTS","bridge");for(let v of[-332,-339,-346])u(v,-1);y(),p(-417,"04","D\xC9CHARGEMENT","VERS LE TRI","bridge");for(let v of Pt){if(v.section!==4&&v.section!==7&&v.section!==9)continue;let _=v.zStart-v.zEnd,M=Math.max(1,Math.floor(_/14));for(let w=0;w<M;w++){let L=(w+.5)/M,D=Math.min(7.8,_*.78),U=Math.abs(v.yEnd-v.yStart)*D/(2*_);g(Ce.lerp(v.zStart,v.zEnd,L),v.xCenter,Ce.lerp(v.yStart,v.yEnd,L)-U,v.width,D)}}p(-612,"06","TRANSFERT","CONVOYEURS TRANSVERSAUX","intake"),f(-679,1),f(-702,-1),p(-745,"06","AIGUILLAGE","CONTOURNEMENT","bridge"),p(-801,"07","ASCENSION","PLATEFORMES M\xC9CANIQUES","bridge");for(let[v,_]of[[-825,-1],[-847,1],[-872,1],[-905,-1],[-929,1],[-951,-1]])S(v,_);p(-960,"08","PLONG\xC9E","DESCENTE HAUTE VITESSE","drop"),T(-1008,-1),T(-1055,1),T(-1102,-1);for(let[v,_]of[[-983,-1],[-1004,1],[-1034,-1],[-1058,1],[-1081,-1],[-1111,1],[-1134,-1]])E(v,_);p(-1143,"09","EXP\xC9DITION","S\xC9PARATION DES VOIES","intake"),p(-1190,"09","RACCOURCI","VOIE CENTRALE  /  SAUT","bridge"),p(-1256,"09","SPRINT FINAL","DERNIER TRI","bridge");for(let[v,_,M,w]of[[0,-157,"EXPRESS",3.9],[0,-183.8,"SAUT",3.8],[0,-221.8,"SAUT",3.8],[5.5,-211,"CONTREFLUX",4.8],[0,-294.5,"PONT MOBILE",4.3],[0,-318.5,"SAUT",3.8],[0,-372.8,"SAUT",3.8],[0,-814.8,"SAUT",3.3],[0,-1005.8,"SAUT",3.4],[0,-1185.4,"SAUT",3.9],[0,-1241.4,"SAUT",3.7]])h(v,_,M,w);for(let v of ci)v.cargo&&m(v.z,v.yBase,v.xBase,v.amplitudeX,v.width);let b=new Set(nn.map(v=>v.z));for(let v of b){let _=nn.filter(L=>L.z===v);if(_.length!==2)continue;let[M,w]=_;P(v,Math.max(M.yBase,w.yBase),(M.x+w.x)*.5,w.x-M.x+(M.width+w.width)*.5+1.4)}}var eu=8.1,tu=5.65;function nu(s,e,t,n,i){let r=new Hn,o=2.25,a=1.3;return r.moveTo(-s,0),r.lineTo(-s,e-o),r.quadraticCurveTo(-s,e,-s+o,e),r.lineTo(s-o,e),r.quadraticCurveTo(s,e,s,e-o),r.lineTo(s,0),r.lineTo(t,0),r.lineTo(t,n-a),r.quadraticCurveTo(t,n,t-a,n),r.lineTo(-t+a,n),r.quadraticCurveTo(-t,n,-t,n-a),r.lineTo(-t,0),r.closePath(),new ca(r,{depth:i,bevelEnabled:!0,bevelThickness:.085,bevelSize:.085,bevelSegments:2,curveSegments:12})}function wv(s){let e=document.createElement("canvas");e.width=2048,e.height=320;let t=e.getContext("2d");t.fillStyle=on.electricYellow;for(let i of[135,251,1700,1816])t.beginPath(),t.moveTo(i,77),t.lineTo(i+64,77),t.lineTo(i+132,160),t.lineTo(i+64,243),t.lineTo(i,243),t.lineTo(i+68,160),t.fill();t.fillRect(568,265,912,9),t.fillStyle=on.industrialWhite,t.textAlign="center",t.textBaseline="middle",t.font="italic 900 210px PackDisplay, sans-serif",t.fillText(s,1024,167,1110);let n=new Dt(e);return n.colorSpace=Qe,n.anisotropy=8,n}function Hf(s,e){let t=e+2.14,n=e+.29,i=new St,r=new fe({color:36449,metalness:.22,roughness:.35}),o=new fe({color:1130037,metalness:.38,roughness:.47}),a=new fe({color:7570557,metalness:.76,roughness:.28}),c=new fe({color:3160368,metalness:.24,roughness:.55}),l=new fe({color:15335168,roughness:.39}),h=new fe({color:16777186,emissive:16770464,emissiveIntensity:1.3,roughness:.25}),u=(f,p,x,m,g)=>{let S=new Te(f,p);return S.position.set(x,m,g),S.castShadow=!0,S.receiveShadow=!0,i.add(S),S};u(nu(t,eu,n,tu,1.98),r,0,.14,-1.045),u(nu(t-.2,eu-.18,n+.22,tu+.2,.14),o,0,.16,.99),u(nu(t-.31,eu-.29,n+.34,tu+.31,.045),r,0,.16,1.17);let d=u(new et(17.6,2.02),new fe({map:wv(s),alphaTest:.48,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}),0,6.97,1.31);d.castShadow=!1;for(let f of[-1,1]){let p=f*(e+1.42);u(new Ye(2.65,.34,3.1,2,.1),a,p,.17,-.03),u(new Ye(2.42,.46,2.55,2,.08),c,p,.5,-.05),u(new Ye(2.62,.13,2.69,1,.033),l,p,.77,-.05);for(let x of[1.12,3.55,5.15]){u(new ze(1.56,.026,.031),o,p,x,1.291);for(let m of[-.69,.69]){let g=u(new tt(.054,.054,.035,6),a,p+m,x+.12,1.307);g.rotation.x=Math.PI*.5}}u(new Ye(.105,2.25,.07,1,.025),l,p-f*.58,2.16,1.33),u(new Ye(1,.28,.18,1,.05),c,p,4.09,1.31),u(new ze(.75,.08,.05),h,p,4.09,1.42)}return u(new Ye(4.1,.22,.45,1,.06),c,0,5.63,.59),u(new ze(3.73,.075,.06),h,0,5.63,.83),i}function kf(s,e){let t=document.createElement("canvas");t.width=2048,t.height=Math.min(4096,Math.round(2048*e/s));let n=t.getContext("2d"),i=Math.round(2.75/s*t.width),r=Math.round(2.9/e*t.height);for(let l=0,h=0;l<t.height;l+=r,h++)for(let u=-i/2,d=0;u<t.width;u+=i,d++){let f=79+(h*7+d*11)%13,p=n.createLinearGradient(u,l,u+i,l+r);p.addColorStop(0,`rgb(${f-3},${f},${f+8})`),p.addColorStop(1,`rgb(${f+9},${f+9},${f+13})`),n.fillStyle=p,n.fillRect(u,l,i+1,r+1),n.strokeStyle="#4e5560",n.lineWidth=2,n.strokeRect(u,l,i,r)}let o=1582,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let l=0;l<23e3;l++)n.fillStyle=l%2?"rgba(197,194,179,.12)":"rgba(26,34,46,.11)",n.fillRect(a()*t.width,a()*t.height,1+a()*3.2,1+a()*3.7);let c=new Dt(t);return c.colorSpace=Qe,c.anisotropy=8,{canvas:t,ctx:n,texture:c}}function Gf(s,e,t){let{canvas:n,ctx:i,texture:r}=kf(s,e-t),o=h=>(h/s+.5)*n.width,a=h=>(h-t)/(e-t)*n.height,c=(h,u,d,f,p)=>{i.fillStyle=h,i.fillRect(o(u),a(d),f/s*n.width,p/(e-t)*n.height)};for(let h of[-1,1])c("#cfcfca",h*(s*.5-.29)-.055,t,.11,e-t);for(let[h,{x:u,z:d}]of Aa.entries()){let f=h===3,p=f?"#fff4a3":"#e6e9ea",x=.67,m=.85;if(f){i.shadowBlur=30,i.shadowColor="#ffc000";let g="#ffbf13";c(g,u-x-.032,d-m,.15,2*m),c(g,u+x-.112,d-m,.15,2*m),c(g,u-x,d+m-.11,2*x,.15)}c(p,u-x,d-m,.081,2*m),c(p,u+x-.077,d-m,.081,2*m),c(p,u-x,d+m-.08,2*x,.08),f&&(c(p,u-x,d-m,.34,.088),c(p,u+x-.34,d-m,.34,.088)),i.shadowBlur=0}let l=32;for(let h=0;h<l;h++){let u=s/l;for(let d=0;d<2;d++)c((h+d)%2===0?"#eeede7":"#313b45",(h-l/2)*u,11.28+d*.32,u,.32)}for(let h of[3.55,.18,-3.78,-7.8]){i.fillStyle="#f2c416",i.beginPath();for(let[u,d]of[[-1.33,.56],[0,-.5],[1.33,.56],[1.33,1.03],[0,-.02],[-1.33,1.03]])i.lineTo(o(u),a(h+d));i.fill()}return r}function Vf(){let{canvas:s,ctx:e,texture:t}=kf(15.6,13),n=s.width,i=s.height;e.fillStyle="#edbf16",e.fillRect(n*.005,0,n*.085,i),e.fillRect(n*.91,0,n*.085,i);for(let r of[.2,.4,.6,.8]){e.beginPath();for(let[o,a]of[[.4,.046],[.5,-.048],[.6,.046],[.6,.092],[.5,0],[.4,.092]])e.lineTo(n*o,i*(r+a));e.fill()}return t}var iu=.92,Zr=new fe({color:2438715,roughness:.55,metalness:.47}),ss=new fe({color:12500923,roughness:.28,metalness:.75}),Wf=new tt(.12,.12,.052,6).rotateZ(Math.PI/2),Xf=new tt(.31,.31,.075,20).rotateZ(Math.PI/2),Av=new ze(.07,2.05,.31),Rv=new tt(1.06,1.15,.115,12),Cv=new tt(.103,.103,1,14),Pv=new tt(.178,.178,1,16),Iv=new Ye(.116,1.55,.43,2,.035),Lv=new tt(.164,.164,.08,12).rotateZ(Math.PI/2),Dv=new tt(.075,.075,.055,6),Nv=new tt(.14,.14,1.84,12).rotateX(Math.PI/2),Uv=new ze(.82,.65,.72),Ov=new ze(.12,.016,.73),Bv=new fe({color:11828035,roughness:.87}),Fv=new fe({color:14729094,roughness:.73});function an(s,e,t,n,i,r){let o=new Te(e,t);return o.position.set(n,i,r),o.castShadow=!0,o.receiveShadow=!0,s.add(o),o}function Yf(s,e){let t=s.clone(!0);t.position.set(e.xBase,e.yBase,e.zBase),t.traverse(p=>{p instanceof Te&&(p.castShadow=!0,p.receiveShadow=!0)});let n=t.getObjectByName("Pivot_Turret"),i=t.getObjectByName("Pivot_Shoulder"),r=t.getObjectByName("Pivot_Elbow"),o=t.getObjectByName("Pivot_Wrist"),a=t.getObjectByName("Gripper_Left"),c=t.getObjectByName("Gripper_Right");if(!n||!i||!r||!o||!a||!c)throw new Error("Robot sorter is missing required articulation pivots");e.id==="rob_s5_3"&&(an(o,Uv,Bv,0,-iu-.09,0),an(o,Ov,Fv,0,-iu+.235,0)),t.updateMatrixWorld(!0);let l=i.getWorldPosition(new C).y-e.yBase;for(let p of[-1,1])an(n,Xf,ss,p*.719,i.position.y,0),an(n,Wf,Zr,p*.772,i.position.y,0),an(i,Av,Zr,p*.337,1.38,.022),an(r,Xf,ss,p*.492,0,0),an(r,Wf,Zr,p*.54,0,0);an(r,Nv,ss,0,.293,1.17);let h=e.zBase<-436&&e.zBase>-576,u=()=>{};if(h){an(t,Rv,ss,0,.08,0);for(let y=0;y<8;y++){let P=y*Math.PI*.25;an(t,Dv,Zr,.96*Math.sin(P),.162,.96*Math.cos(P))}for(let y of[-1,1])an(i,Iv,ss,y*.379,1.58,.024),an(r,Lv,ss,y*.554,0,.16);let p=an(n,Pv,Zr,0,0,0),x=an(n,Cv,ss,0,0,0),m=new C(0,1,0),g=new C(.48,.22,.39),S=new C,E=new C;u=()=>{S.set(.47,1.56,.24).applyEuler(i.rotation).add(i.position),E.subVectors(S,g);let y=E.length(),P=Math.min(1.22,y*.66);p.position.copy(g).addScaledVector(E,P/(y*2)),x.position.copy(S).lerp(g,.33),p.scale.y=P,x.scale.y=y*.66,p.quaternion.setFromUnitVectors(m,E.normalize()),x.quaternion.copy(p.quaternion)},u()}let d=r.position.y,f=o.position.z;return{arm:t,pose(p){let x=Wr(e,p);n.rotation.y=x.yaw;let m=Math.hypot(x.clawX-e.xBase,x.clawZ-e.zBase),g=x.clawY-e.yBase+iu-l,S=Math.hypot(m,g),E=(d**2+S**2-f**2)/(2*d*S),y=Math.atan2(m,g)-Math.acos(Ce.clamp(E,-1,1)),P=Math.atan2(m-d*Math.sin(y),g-d*Math.cos(y));i.rotation.x=y,r.rotation.x=P-y-Math.PI*.5,o.rotation.x=-i.rotation.x-r.rotation.x,u();let T=(x.dip-.5)*.36;a.rotation.z=T,c.rotation.z=-T}}}function zv(s,e){let{cladding:t,glass:n,rubber:i}=e,r=new fe({color:16771787,emissive:16771015,emissiveIntensity:2.1,roughness:.44}),o=new fe({color:10469326,emissive:10469326,emissiveIntensity:.32,roughness:.35,side:Lt}),a=i;function c(E,y,P,T=!0){s(new ze(...y),E,P,T)}function l(E,y,P,T,b=T){let v=new C(...y),_=new C(...P),M=_.clone().sub(v),w=new ze(T,M.length(),b);w.applyQuaternion(new Ct().setFromUnitVectors(new C(0,1,0),M.normalize()));let L=v.lerp(_,.5);s(w,E,[L.x,L.y,L.z])}function h(E,y,P,T,b=T){let v=new C(...y),_=new C(...P),M=_.clone().sub(v),w=new tt(b,T,M.length(),16);w.applyQuaternion(new Ct().setFromUnitVectors(new C(0,1,0),M.normalize()));let L=v.lerp(_,.5);s(w,E,[L.x,L.y,L.z])}function u(E,y,P,T){let b=Math.atan2(y[1]-E[1],y[0]-E[0]),v=Math.hypot(y[0]-E[0],y[1]-E[1]),_=new ze(v+.2,.21,T);_.rotateZ(b),s(_,t,[(E[0]+y[0])/2,(E[1]+y[1])/2,P])}function d(E,y,P,T,b=0){let v=document.createElement("canvas");v.width=1024,v.height=192;let _=v.getContext("2d");if(!_)return;_.fillStyle=on.industrialWhite,_.fillRect(0,0,1024,192),_.fillStyle=on.electricYellow,_.beginPath(),_.moveTo(0,0),_.lineTo(223,0),_.lineTo(171,192),_.lineTo(0,192),_.fill(),_.fillStyle=on.carbonBlack,_.font="italic 900 136px PackDisplay, sans-serif",_.fillText(P,21,140,147),_.font="italic 900 103px PackDisplay, sans-serif",_.fillText(T,224,131,768);let M=new Dt(v);M.colorSpace=Qe,M.anisotropy=8;let w=new fe({map:M,emissive:14543071,emissiveMap:M,emissiveIntensity:.29,roughness:.58}),L=new et(...y);L.rotateY(b),s(L,w,E,!1,!0)}function f(){c(e.concrete,[5.2,17.8,5.3],[-16.4,9.4,-441]),c(e.concrete,[6,23,6.2],[17.6,11.8,-444]),c(e.structure,[5.7,.65,5.7],[-16.4,18.48,-441]),c(t,[8.8,1.25,14.5],[-18.4,17.6,-445]),c(t,[13.6,7.3,18.5],[22,20.82,-451]),c(e.enamel,[.6,8.6,18.8],[15.19,20.75,-451]);for(let E=0;E<4;E++){let y=16.75+E*2.8;c(i,[2.5,4,.55],[y,21,-441.5]),c(n,[2.26,3.67,.42],[y,21,-441.17])}l(e.structure,[-17,17.8,-440],[17.1,18.9,-440],1.1,2.05),l(t,[-17,18.49,-440],[17.1,19.59,-440],.65,2.18),c(i,[12.3,3.4,.78],[-5.8,16.35,-438.76]),d([-5.8,16.35,-438.35],[11.95,2.94],"05","USINE DE TRI");for(let E of[-12,-1.5,9,13.2])c(r,[2.7,.1,.42],[E,17.17+.032*(E+17),-439.3]);c(e.concrete,[8.7,.75,18.5],[-17.9,6.9,-445.7]),c(e.concrete,[10.45,.75,16],[19.05,6.9,-448.1])}function p(){let E=[-18.9,17.1,0],y=[-7.6,20.25,0],P=[-7.6,25.95,0],T=[18.7,17.3,0],b=[-450,-461,-473,-486,-499,-511];for(let v of b){for(let _ of[-17.5,17.4]){let M=Math.sign(_);c(e.concrete,[2.4,4.75,2.35],[_,8.6,v]),l(e.structure,[_,10.95,v],[_+M*.75,17.45,v],.8,.93),l(t,[_+M*.75,17.45,v],[_-M*3,15.45,v],.49,.7)}l(e.structure,[E[0],E[1],v],[y[0],y[1],v],.71,.8),l(e.enamel,[y[0],y[1],v],[P[0],P[1],v],.71,.71),l(e.structure,[P[0],P[1],v],[T[0],T[1],v],.83,.85),l(e.alloy,[-6.9,20.25,v],[17.4,16.91,v],.37,.44);for(let[_,M,w,L]of[[-6.9,20.25,0,23.45],[0,19.3,6,21.45],[6,18.45,12,19.49]])l(t,[_,M,v],[w,L,v],.18,.31)}for(let[v,_]of[[-18.9,17.2],[-7.6,20.32],[-7.6,25.97],[18.7,17.33]])c(e.enamel,[.58,.5,62.3],[v,_,-480.5]);for(let v=0;v<b.length-1;v++){let _=b[v],M=b[v+1],w=(_+M)*.5,L=_-M;if(!(v===0||v===3)){u(E,y,w,L),u(P,T,w,L);for(let D=0;D<4;D++){let U=_-(D+.5)*L/4,F=new et(L/4-.18,5.26);F.rotateY(-Math.PI/2),s(F,o,[-7.55,23.05,U],!1),c(e.alloy,[.19,5.52,.18],[-7.62,23.08,U-L/8])}for(let D of[-6,7.8]){let U=D<0?19.2:17.4;c(i,[.54,.42,L-.6],[D,U,w]),c(r,[.32,.12,L-.82],[D,U-.24,w])}}}}function x(){c(e.concrete,[7.3,1.18,45.2],[20,10.95,-477]),c(e.structure,[7.58,.3,45.5],[19.9,11.64,-477]),c(t,[7.6,.62,45.6],[19.91,15.59,-477]),c(e.enamel,[.38,.3,45.8],[16.08,15.92,-477]),c(i,[.31,3.75,45.3],[16.32,13.56,-477]),c(e.concrete,[.64,4.8,45.2],[23.3,13.42,-477]);for(let E=0;E<9;E++){let y=-457-E*5;c(n,[.26,3.16,4.72],[16.13,13.63,y]),c(e.alloy,[.38,.12,4.76],[15.97,12.83,y]),c(t,[.4,3.88,.2],[15.97,13.57,y+2.45])}for(let E of[-459,-475,-492])c(e.concrete,[2.65,6.9,2.45],[22.05,7.18,E]),l(e.structure,[21.6,8.3,E],[16.3,10.81,E],.66,.97),c(r,[.63,.12,3.05],[17.2,10.31,E]);d([15.98,12.38,-472],[9.2,1.32],"01","CONTR\xD4LE",-Math.PI/2),h(e.enamel,[16.2,8.3,-466],[16.2,8.3,-523],.42),h(e.alloy,[17.48,8.05,-467],[17.48,8.05,-523],.2);for(let E of[-467,-474,-481,-488,-495,-502,-509,-516,-523])h(i,[16.2,8.3,E-.18],[16.2,8.3,E+.18],.48),l(e.structure,[18.5,7.2,E],[15.78,8.05,E],.27,.31)}function m(){c(e.concrete,[15.35,1.27,65],[-21.1,6.4,-479]);for(let[T,b]of[-456.2,-470.8,-489].entries()){c(e.concrete,[5.15,2.4,6.15],[-21-2.8,7.85,b]),h(t,[-21,9.5,b],[-21,15.45,b],1.35,3.72),h(e.structure,[-21,15.45,b],[-21,16,b],3.93),h(e.enamel,[-21,8.75,b],[-21,10.45,b],1.45);for(let v of[-3.15,3.15])l(e.structure,[-24,7.1,b+v],[-21-1.87,15.72,b+v],.57,.72),l(e.structure,[-18,7.1,b+v],[-21+1.87,15.72,b+v],.57,.72);c(e.enamel,[5,.69,.61],[-21,14.3,b+3.3]),c(n,[2.7,.99,.2],[-21,14.24,b+3.625]),T===1&&d([-21+3.19,14.85,b],[4.4,1.15],"02","R\xC9CEPTION",Math.PI/2)}let y=[-24.9,8.9,-451.9],P=[-24.9,17.55,-522.8];l(a,y,P,3.4,.25);for(let T of[-1.74,1.74])l(t,[y[0]+T,y[1]-.36,y[2]],[P[0]+T,P[1]-.36,P[2]],.36,.67);for(let T=0;T<=30;T++){let b=T/30,v=Ce.lerp(y[1],P[1],b),_=Ce.lerp(y[2],P[2],b);h(e.alloy,[-26.42,v+.08,_],[-23.39,v+.08,_],.115),T%6===0&&(l(e.structure,[-27,6.6,_+1.3],[-25.5,v-.33,_],.41,.61),l(e.structure,[-22.45,6.6,_+1.3],[-24.2,v-.33,_],.41,.61))}}function g(){c(e.concrete,[5.55,18.9,8.6],[-20.1,9.2,-522.6]),c(e.concrete,[6.3,20.8,10],[19.55,10.1,-522.6-.8]),c(e.structure,[6.94,4.15,10.6],[19.4,19.9,-522.6-.8]),c(e.enamel,[7.16,.44,10.65],[19.4,22.12,-522.6-.8]),c(n,[.27,2.18,5.85],[15.78,20.02,-522.6-.8]),c(e.structure,[35.65,.65,3.91],[-1.45,15.1,-522.6]),c(a,[35.52,.24,2.3],[-1.45,15.64,-522.6]),c(t,[35.65,.24,4],[-1.45,18.65,-522.6]);for(let y of[-1,1]){let P=-522.6+y*1.84;c(e.enamel,[35.8,.46,.3],[-1.45,18.46,P]),c(t,[35.8,.25,.3],[-1.45,15.66,P]);for(let T=0;T<8;T++){let b=-18.98+T*4.36,v=T%2===0?15.7:18.45,_=T%2===0?18.45:15.7;l(e.alloy,[b,v,P],[b+4.36,_,P],.29,.33)}}c(i,[8.9,1.83,.32],[-8.5,16.81,-522.6+2]),d([-8.5,16.81,-522.6+2.19],[8.52,1.42],"03","TRANSFERT");for(let y of[-11.3,-3.5,4.3,12.1])c(r,[3.15,.09,.46],[y,14.74,-522.6]);for(let y of[-8.5,0,8.5])l(e.alloy,[y,18.9,-548],[y,14.7,-570.8],2.9,2.9),l(i,[y,18.4,-548],[y,14.2,-570.8],2.5,.42);for(let y of[-1,1])c(e.concrete,[5.09,16.7,8.8],[y*16.5,7.2,-569]),c(e.enamel,[6.15,.48,9.1],[y*16.5,15.8,-569]);c(e.structure,[32.1,.63,2.34],[0,15.21,-570])}function S(){for(let P of[-1,1])c(e.concrete,[2.5,8.5,3.25],[P*14.85,10.05,-550]),l(e.enamel,[P*15,13.5,-550],[P*12.3,18.7,-550],1.1,1.08),c(e.structure,[3.6,.72,3.7],[P*14.85,14.52,-550]);c(e.structure,[28.15,1.03,2.83],[0,15.3,-550]),c(t,[25.2,.75,2.82],[0,18.64,-550]),c(e.enamel,[25.35,.29,.42],[0,18.76,-550+1.53]),c(i,[13.2,2.82,.46],[0,17.22,-550+.93]),d([0,17.22,-550+1.19],[12.54,2.53],"3R","STATION DE TRI");for(let P of[-9.78,0,9.78])c(r,[3.21,.1,.42],[P,14.75,-550+1.14]);let y={BAC_JAUNE:new fe({color:14543408,roughness:.74,emissive:4475401,emissiveIntensity:.32}),OPTIQUE:new fe({color:4096199,roughness:.74,emissive:1654118,emissiveIntensity:.42}),REEMPLOI:new fe({color:42878,roughness:.74,emissive:677181,emissiveIntensity:.36})};for(let P of nn.filter(T=>T.z===-550)){let T=P.x,b=y[P.kind];for(let v of[-1,1]){let _=T+v*(P.width*.5-1.1),M=new et(.28,11.8).rotateX(-Math.PI/2);s(M,b,[_,P.yBase+.016,P.z+6.25],!1)}for(let v of[-537.7,-541,-544.3]){let _=new Hn;_.moveTo(-1.15,-.52),_.lineTo(0,.12),_.lineTo(1.15,-.52),_.lineTo(1.15,-.14),_.lineTo(0,.5),_.lineTo(-1.15,-.14),_.closePath();let M=new Vs(_).rotateX(-Math.PI/2);s(M,b,[T,P.yBase+.017,v],!1)}}}return{intake:f,sortingHallShell:p,controlGallery:x,feedCells:m,transferBridge:g,scanStation:S}}function qf(s,e){let t=zv(s,e);t.intake(),t.sortingHallShell(),t.controlGallery(),t.feedCells(),t.transferBridge(),t.scanStation()}function Kf(s,e,t,n){let i=new gt,r=[];for(let l of[0,n])for(let[h,u,d]of t)r.push(h,u-l,d);let o=[],a=t.length;for(let l=1;l<a-1;l++)o.push(0,l,l+1,a,a+l+1,a+l);for(let l=0;l<a;l++){let h=(l+1)%a;o.push(l,h+a,h,l,l+a,h+a)}i.setAttribute("position",new Ve(r,3)),i.setIndex(o);let c=i.toNonIndexed();i.dispose(),c.computeVertexNormals(),s(c,e,[0,0,0])}function Hv(s,e,t,n){let i=new C(...t[0]),r=new wi(t.map(o=>new C(...o).sub(i)));s(new Ws(r,(t.length-1)*6,n,14,!1),e,t[0])}function su(s,e,t,n){let i=([l,h,u],d)=>[l,h+d,u];pt(s,e.alloy,i(t,1.03),i(n,1.03),.088,.09),pt(s,e.alloy,i(t,.54),i(n,.54),.059,.065);let r=Math.hypot(t[0]-n[0],t[2]-n[2]),o=Math.max(1,Math.round(r/3.5)),a=new C(...t),c=new C(...n);for(let l=0;l<=o;l++){let h=a.clone().lerp(c,l/o);pe(s,e.structure,[.115,1.06,.114],[h.x,h.y+.53,h.z])}}function Zf(s,e){let i=[[17.3,10.1,-1035],[38.6,10.1,-1040],[42.8,3.45,-1097],[19.4,3.45,-1097]],r=[[41.5,2.8,-1032],[64.1,2.8,-1035-.4],[61.9,-4.8,-1104],[45.2,-4.8,-1099]];Kf(s,e.concrete,i,1.18),Kf(s,e.concreteWarm,r,1.28),su(s,e,i[0],i[3]),su(s,e,i[1],i[2]),su(s,e,r[1],r[2]);for(let o of[.12,.31,.5,.69,.88]){let a=Ce.lerp(-1035,-1097,o),c=Ce.lerp(10.1,3.45,o),l=Ce.lerp(17.3,19.4,o);pe(s,e.concrete,[24.2,1,2],[l+10.7,c-1.19,a],.085),pe(s,e.concreteWarm,[2.82,1.08,3.4],[l+1.96,-9.92,a],.13),pt(s,e.cladding,[l+1.95,-9.5,a],[l+6.7,c-1.68,a],1.36,1.1),pt(s,e.structure,[l+19.4,-10.1,a],[l+19.1,c-1.3,a],1.16,1.4),pe(s,e.structure,[4,2.3,4.7],[l+16.5,c+1.1,a],.14),pe(s,e.cladding,[4.13,.14,4.85],[l+16.5,c+2.28,a],.04);for(let h=0;h<4;h++)pe(s,e.alloy,[.12,.11,3.42],[l+14.44,c+.82+.25*h,a])}for(let o of[0,2.1]){let a=[[25+o,6.9,-1037],[28+o,7,-1052],[32+o,4,-1076],[34+o,2.2,-1097],[37.5+o,1.6,-1111]];Hv(s,o===0?e.alloy:e.enamel,a,.58);for(let[c,l,h]of a.slice(1,-1)){let u=new tt(.73,.73,.27,20).rotateX(Math.PI*.5);s(u,e.structure,[c,l,h])}}pt(s,e.structure,[-26.5,2.5,-1078.5],[24.5,4.7,-1072],3.8,2.7),pt(s,e.cladding,[-26.5,3.55,-1078.5],[24.5,5.75,-1072],3.65,.82);for(let o of[-19.9,20.2])pt(s,e.concrete,[o,-10.3,-1075.1],[o,3.32,-1075.1],2.6,3.3),pe(s,e.structure,[3.01,.24,4.04],[o,3.42,-1075.1],.06)}var Un=-10.5;function gn(s,e,t,n,i=!0){s(new ze(...t),e,n,i)}function Ut(s,e,t,n,i,r=i,o=!0){let a=new C(...t),c=new C(...n).sub(a),l=new ze(i,c.length(),r);l.applyQuaternion(new Ct().setFromUnitVectors(new C(0,1,0),c.normalize()));let h=a.lerp(new C(...n),.5);s(l,e,[h.x,h.y,h.z],o)}function er(s,e,t,n,i,r){let o=new C(...t),a=new C(...n),c=a.clone().sub(o),l=c.length();c.normalize();let h=new C().crossVectors(new C(0,1,0),c).normalize(),u=new C().crossVectors(c,h),d=new ze(i,r,l+.04);d.applyMatrix4(new He().makeBasis(h,u,c)),o.lerp(a,.5),s(d,e,[o.x,o.y,o.z])}function rs(s,e,t,n,i=32,r=!0,o=Math.PI*2,a=0){let c=n.map(([l,h])=>new q(l,h));s(new Gs(c,i,a,o),e,t,r)}function Ha(s,e,t,n,i=!0){let r=new C(...t[Math.floor(t.length/2)]),o=new wi(t.map(a=>new C(...a).sub(r)));s(new Ws(o,(t.length-1)*6,n,9,!1),e,[r.x,r.y,r.z],i)}function ru(s,e,t,n,i){Ut(s,e,t,n,.105,.1,!1);let r=([o,a,c])=>[o,a-.57,c];Ut(s,e,r(t),r(n),.075,.07,!1);for(let o=0;o<=i;o++){let a=o/i,c=Ce.lerp(t[0],n[0],a),l=Ce.lerp(t[1],n[1],a),h=Ce.lerp(t[2],n[2],a);Ut(s,e,[c,l-1.1,h],[c,l,h],.12,.12,!1)}}function ka(s,e,t,n,i,r,o){let a=document.createElement("canvas");a.width=1024,a.height=256;let c=a.getContext("2d");c.fillStyle="#112824",c.fillRect(0,0,1024,256),c.fillStyle="#F4FF00",c.beginPath(),c.moveTo(0,0),c.lineTo(230,0),c.lineTo(176,256),c.lineTo(0,256),c.closePath(),c.fill(),c.fillStyle="#101010",c.font="italic 900 133px PackDisplay, Arial, sans-serif",c.fillText(i,18,166,148),c.fillStyle="#EBECE6",c.font="italic 900 90px PackDisplay, Arial, sans-serif",c.fillText(r,236,127,720),c.font="700 33px PackBold, Arial, sans-serif",c.fillText(o,243,196,700),c.fillStyle="#00b878",c.fillRect(237,225,725,4);let l=new Dt(a);l.colorSpace=Qe,l.anisotropy=8;let h=new fe({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.22,roughness:.68}),u=new et(...t);u.rotateY(n),s(u,h,e,!1,!0)}function kv(s,e){let t=[[-24,12.7,-1075],[-26.6,10.2,-1063],[-26.7,7.5,-1052],[-31.1,6.65,-1046]];for(let n=0;n<t.length-1;n++){let i=t[n],r=t[n+1],o=(a,c,l)=>[a[0]+c,a[1]+l,a[2]];er(s,e.structure,i,r,3.4,.42),ru(s,e.alloy,o(i,1.55,1.3),o(r,1.55,1.3),4),ru(s,e.alloy,o(i,-1.55,1.3),o(r,-1.55,1.3),4)}gn(s,e.structure,[14.45,3.4,1.15],[-36.3,16.9,-1065.1]),ka(s,[-36.3,16.9,-1064.51],[13.6,2.85],0,"08","LA PLONG\xC9E","TRANSFERT DES MATI\xC8RES")}function Gv(s,e,t,n,i,r,o){let[a,c,l]=i;rs(s,e.concrete,i,[[0,0],[r*1.22,0],[r*1.22,4],[r,6.2],[r,o*.43],[0,o*.43]],24),rs(s,t,i,[[r*.48,7.1],[r,o*.44],[r,o*.78],[r*.85,o*.91],[r*.72,o*.91],[r*.88,o*.77]],28),rs(s,e.enamel,i,[[r,o*.78],[r*1.04,o*.806],[r*.99,o*.842],[r*.936,o*.85]],28),rs(s,n,i,[[r*.83,o*.9],[r*.83,o*.99],[r*.75,o]],28),rs(s,e.concrete,i,[[0,o+.1],[r*.87,o+.1],[r*.84,o+1.2],[r*.74,o+1.5],[0,o+1.5]],28);for(let h=0;h<8;h++){let u=h*Math.PI/4,d=(f,p)=>[a+f*Math.sin(u),c+p,l+f*Math.cos(u)];Ut(s,e.alloy,d(r*.85,o*.9),d(r*.85,o+.25),.24,.2,!1),Ut(s,e.structure,d(r*1.025,o*.49),d(r*1.025,o*.78),.39,.38,!1)}}function Vv(s,e,t,n){for(let[c,l,h,u]of[[35,-1117,8.6,43],[52.5,-1143,9.2,50],[70,-1173,7.1,39]])Gv(s,e,t,n,[c,Un,l],h,u);let i=[20.4,12.5,-1100],r=[66.6,17.1,-1172];er(s,e.concrete,i,r,7.8,3.9),er(s,n,[19.8,15,-1100],[67,19.6,-1172],7.66,2.55),er(s,e.structure,[20.4,16.7,-1100],[66.6,21.3,-1172],8.4,.85);for(let c=0;c<10;c++){let l=c/10,h=Ce.lerp(i[0],r[0],l),u=Ce.lerp(i[2],r[2],l),d=Ce.lerp(i[1],r[1],l);Ut(s,e.concrete,[h+5.1,Un,u],[h-1.5,d-1,u-1.8],1.7,2.1),Ut(s,e.alloy,[h-3.1,d+1.22,u+1.1],[h-3.1,d+4.21,u+1.1],.22,.26,!1)}let o=[[29,28,-1111],[38,23.7,-1119],[49,22.5,-1139],[62,27.9,-1162],[68.7,29,-1177]],a=[[31,23,-1111],[39,20.6,-1118],[50,20.2,-1137],[62,24.7,-1158],[69,26,-1177]];Ha(s,e.alloy,o,1.15),Ha(s,e.enamel,a,.92),gn(s,e.structure,[5.6,2.15,.6],[32.6,16,-1099.9]),ka(s,[32.6,16,-1099.57],[5.25,1.88],0,"R","GRANULATION","MATI\xC8RE SECONDAIRE")}function Wv(s,e,t,n){let i=new wi([new C(-42,20.7,-1083),new C(-27,30,-1081),new C(-11,35,-1086),new C(8,34,-1099),new C(27,28,-1110),new C(35,25.7,-1117)]),r=l=>{let h=i.getPointAt(l),u=i.getTangentAt(l),d=new C(-u.z,0,u.x).normalize();return{center:h,side:d}},o=(l,h,u)=>{let{center:d,side:f}=r(l);return[d.x+f.x*h,d.y+u,d.z+f.z*h]},a=13;for(let l=0;l<a;l++){let h=(l+1)/a,u=l/a;er(s,e.concrete,o(u,0,-1.7),o(h,0,-1.7),6.9,.85),er(s,t,o(u,0,1.55),o(h,0,1.55),6.7,.58),Ut(s,n,o(u,0,-2.16),o(u+.042,0,-2.16),.13,.32,!1);for(let d of[-1,1]){Ut(s,e.enamel,o(u,d*3.35,-1.3),o(h,d*3.35,-1.3),.5,.49),Ut(s,e.alloy,o(u,d*3.25,1.31),o(h,d*3.25,1.31),.33,.34),Ut(s,e.structure,o(u,d*3.34,-1.12),o(u,d*3.18,1.29),.31,.37);let f=l%2===0;Ut(s,e.alloy,o(u,d*3.25,f?-1.12:1.29),o(h,d*3.25,f?1.29:-1.12),.23,.23)}}for(let l of[.25,.77]){let h=i.getPointAt(l);for(let u of[-4.5,4.5])Ut(s,e.concrete,[h.x+Math.sign(h.x)*6.2,Un,h.z+u],[h.x,h.y-2,h.z],2.45,2.6)}let c=o(.465,4.17,-.4);gn(s,e.structure,[12.2,2.8,.45],c),ka(s,[c[0],c[1],c[2]+.235],[11.9,2.52],0,"3R","TRANSFERT","CENTRALE DE VALORISATION")}function Xv(s,e,t){for(let[r,o,a]of[[-16.8,19.6,-1036],[15.4,9.7,-1090]]){let c=Math.sign(r);gn(s,e.structure,[5.7,.89,6.5],[r+c*1.1,o-.4,a]);for(let l of[-2.05,2.05])Ut(s,e.concrete,[r+c*8,Un,a+l*1.6],[r+c*.8,o-.84,a+l],1.8,1.8)}let n=-1122.5,i=14.35;for(let r of[-1,1])gn(s,e.concrete,[5.8,4.3,6.9],[r*16.15,3.5,n]),Ut(s,e.structure,[r*16,5.2,n],[r*13.8,i,n],1.5,2.9),Ut(s,e.concrete,[r*15.4,7.4,n],[r*12.85,i,n],1.12,1.5);gn(s,e.concrete,[30.5,1.65,4.2],[0,i,n]),gn(s,e.structure,[31.35,.38,4.45],[0,i+.96,n]),gn(s,t,[21.6,.096,.28],[0,i-.86,n-.7],!1),ru(s,e.alloy,[-14.8,i+2.3,n+1.87],[14.8,i+2.3,n+1.87],11),ka(s,[0,i+.28,n+2.12],[10.8,1.89],0,"09","SPRINT FINAL","VERS LA LIGNE D\u2019ARRIV\xC9E")}function Yv(s,e,t,n){let i=[[-67,15,-1103],[-65,11,-1136],[-58,10,-1193],[-76,18,-1240]],r=[[-69,13,-1103],[-67,8.7,-1136],[-60,8.7,-1193],[-78,16.5,-1240]];Ha(s,e.alloy,i,.9,!1),Ha(s,e.enamel,r,.68,!1);for(let a=0;a<i.length;a++){let[c,l,h]=i[a];Ut(s,e.concrete,[c-2,Un,h],[c-2,l-2,h],1.85,1.8,!1),Ut(s,e.structure,[c-3.7,l-2,h],[c+1.3,l-2,h],.74,.8,!1)}for(let[a,c,l,h,u]of[[-81,-1183,31,3,10],[82,-1211,40,4,13],[-66,-1251,37,4,14]]){let f=13*h;gn(s,e.concrete,[l,u-Un,f],[a,(Un+u)/2,c],!1);for(let p=0;p<h;p++){let x=c+f*.5-p*13,m=u+4.7,g=Math.atan2(4,13-.6),S=new ze(l+1.2,.78,Math.hypot(13,4));S.rotateX(-g),s(S,t,[a,u+2.3,x-13*.5],!1),gn(s,n,[l*.86,3.8,.19],[a,m-2.3,x],!1),gn(s,e.structure,[l+1.4,.26,.25],[a,m-.2,x],!1);for(let E of[-.34,-.17,0,.17,.34])gn(s,e.alloy,[.2,3.6,.21],[a+l*E,m-2.3,x+.11],!1)}}for(let[a,c,l,h]of[[-89,-1166,3.2,48],[-98,-1174,2.7,57],[-106,-1210,5.7,34],[88,-1197,2.5,54],[97,-1204,2.9,63],[114,-1220,4,46]])rs(s,e.concrete,[a,Un,c],[[0,0],[l*1.4,0],[l*1.4,5],[l,8],[l*.72,h],[l*.53,h],[l*.58,h-2]],18,!1),rs(s,e.alloy,[a,Un,c],[[l*.75,h-2],[l*.77,h-1.85],[l*.77,h+.2]],18,!1);let o=new fe({color:6850443,metalness:.28,roughness:.76});for(let[a,c,l,h]of[[-115,-1241,38,37],[111,-1276,43,40]]){for(let u of[-1,1])Ut(s,o,[a+u*l*.5,Un,c],[a+u*11,h,c],5.1,5.4,!1);gn(s,o,[l+25,3.4,4.1],[a+7,h,c],!1),Ut(s,o,[a+14,h,c],[a+14,h-11.5,c],.54,.54,!1)}}function $f(s,e,t,n,i){for(let[c,l,h]of[[t,-42.5,-1084],[n,35,-1117]]){let u=c.clone(!0);u.position.set(l,Un,h),u.traverse(d=>{d instanceof Te&&(d.castShadow=!0,d.receiveShadow=!0)}),i.add(u)}let{glass:r,cladding:o}=e,a=new fe({color:16774622,emissive:16768161,emissiveIntensity:1.1,roughness:.62});kv(s,e),Vv(s,e,o,r),Wv(s,e,o,a),Xv(s,e,a),Yv(s,e,o,r),Zf(s,e)}var Jf=Math.PI/2,ou=3.06,ui=3.56,qv=new ct({color:14858520,metalness:.36,roughness:.31,clearcoat:.42,clearcoatRoughness:.25}),$r=new fe({color:3226426,roughness:.48,metalness:.61}),tr=new ct({color:10596265,roughness:.35,metalness:.85,anisotropy:.46}),au=new fe({color:1185557,roughness:.84}),Kv=new ct({color:30040,metalness:.39,roughness:.33,clearcoat:.52,clearcoatRoughness:.25});function nr(s,e=0,t=Math.PI*2){return new Gs(s.map(([n,i])=>new q(n,i)),56,e,t).rotateX(Jf)}function Ga(s,e,t=20){return new tt(s,s,e,t).rotateX(Jf)}function Zv(){let s=[],e=[];for(let a=0;a<=12;a++){let c=a/12,l=.74+c*2.24,h=.59+.29*Math.sin(c*Math.PI*.84)-.18*c,u=.83-c*.54;for(let d=0;d<14;d++){let f=d*Math.PI*2/14,p=Math.cos(f),x=h*p*.5,m=Math.sin(f)*(.085-.035*c)*(.86-.29*p),g=.47*c**1.7;s.push(l,g+Math.cos(u)*x-Math.sin(u)*m,Math.sin(u)*x+Math.cos(u)*m+.13*c**2)}}for(let a=0;a<12;a++)for(let c=0;c<14;c++){let l=a*14+c,h=a*14+(c+1)%14;e.push(l,h,h+14,l,h+14,l+14)}let i=12*14;for(let a=1;a<13;a++)e.push(0,a+1,a,i,i+a,i+a+1);let r=new gt;r.setAttribute("position",new Ve(s,3)),r.setIndex(e),r.computeVertexNormals();let o=new Float32Array(s.length/3*2);for(let a=0;a<o.length/2;a++)o[a*2]=Math.floor(a/14)/12,o[a*2+1]=a%14/14;return r.setAttribute("uv",new bt(o,2)),r}var Va=class{parts=new Map;place(e,t,n,i,r){e.translate(n,i,r);let o=e.index?e.toNonIndexed():e;o!==e&&e.dispose();let a=this.parts.get(t)??[];a.push(o),this.parts.set(t,a)}finish(e){for(let[t,n]of this.parts){let i=Ea(n);for(let o of n)o.dispose();let r=new Te(i,t);r.castShadow=!0,r.receiveShadow=!0,e.add(r)}}};function jf(){let s=new St,e=new St;e.name="Pivot_Rotor",e.position.y=ui,s.add(e);let t=new Va;t.place(nr([[ou,-.63],[ou,.43],[3.13,.55],[3.29,.55],[3.38,.41],[3.38,-.62],[3.3,-.75],[3.15,-.75],[ou,-.63]].reverse()),$r,0,ui,0),t.place(nr([[3.27,.49],[3.26,.565],[3.12,.56],[3.06,.43]]),au,0,ui,0),t.place(nr([[3.12,-.69],[3.27,-.76],[3.32,-.69],[3.32,-.65]]),tr,0,ui,0);for(let i=0;i<8;i++){let r=Math.PI/4,o=i*r;t.place(nr([[3.37,-.7],[3.43,-.58],[3.43,.43],[3.38,.53],[3.2,.53]],o+.019,r-.038),qv,0,ui,0);let a=Math.sin(o)*3.26,c=-Math.cos(o)*3.26;t.place(Ga(.047,.095,6),tr,a,c+ui,.585),t.place(Ga(.047,.095,6),tr,a,c+ui,-.752)}t.place(new Ye(4.03,.25,2.26,2,.081),$r,0,.14,-.38),t.place(new Ye(3.67,.14,1.9,2,.062),au,0,.31,-.38);for(let i of[-1,1]){t.place(new Ye(.33,1.78,1.12,2,.075).rotateZ(i*-.48),$r,i*1.53,.92,-.6);for(let r of[-1.1,.43])t.place(new tt(.114,.114,.075,6),tr,i*1.76,.32,r)}for(let i=0;i<4;i++){let r=i*Math.PI/2+.72,o=new q(Math.cos(r),Math.sin(r)).multiplyScalar(1.86),a=new Ye(2.37,.135,.36,2,.044).rotateZ(r);t.place(a,$r,o.x,ui+o.y,-.56)}t.place(Ga(.77,.54),au,0,ui,-.62);let n=new Va;for(let i=0;i<7;i++){let r=i*Math.PI*2/7;n.place(Zv().rotateZ(r),Kv,0,0,0),n.place(Ga(.045,.058,8),tr,Math.cos(r)*.654,Math.sin(r)*.654,.594)}return n.place(nr([[0,-.38],[.54,-.38],[.7,-.27],[.7,.43],[.62,.56],[.45,.56],[.45,.47],[0,.47]]),$r,0,0,0),n.place(nr([[.43,.46],[.445,.53],[.397,.65],[.31,.72],[0,.77]]),tr,0,0,0),t.finish(s),n.finish(e),s}function Qf(s,e,t=10,n=!1){let i=s.index?s.toNonIndexed():s.clone();i.applyMatrix4(e);for(let a of Object.keys(i.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&i.deleteAttribute(a);i.attributes.normal||i.computeVertexNormals();let r=i.attributes.position,o=i.attributes.normal;if(!n||!i.attributes.uv){let a=new Float32Array(r.count*2),c=1/t;for(let l=0;l<r.count;l++){let h=r.getX(l),u=r.getY(l),d=r.getZ(l),f=Math.abs(o.getX(l)),p=Math.abs(o.getY(l)),x=Math.abs(o.getZ(l));p>=f&&p>=x?(a[l*2]=h*c,a[l*2+1]=d*c):f>=x?(a[l*2]=d*c,a[l*2+1]=u*c):(a[l*2]=h*c,a[l*2+1]=u*c)}i.setAttribute("uv",new bt(a,2))}return i}var Wa=class{root=new St;skyDome;startSkyBlend={value:1};animatedSweepers=[];animatedPushers=[];animatedPlatforms=[];animatedRollers=[];animatedRobots=[];animatedFans=[];conveyorTextures=[];tokenMeshes=new Map;matConcrete;matConcreteWarm;matDarkSteel;matEmeraldSteel;matYellowSteel;matBrushedAlu;processingMaterials;matWindowGlow;staticBuckets=new Map;tmpMat4=new He;tmpQuat=new Ct;tmpEuler=new rn;tmpPos=new C;tmpScale=new C;constructor(e,t){t.add(this.root),this.initSharedMaterials(e),this.skyDome=this.buildSkyDome(e),t.add(this.skyDome),this.buildIndustrialBasinAndGround(e),this.buildDecksAndGuardrails(e),this.buildStartingGridComplex(e),this.buildSortingFactoryComplex(e),this.buildFinishStadiumComplex(e),this.buildStaticBarriers(e),this.buildDynamicMachinery(e),this.buildBoostPadsAndTokens(e),this.buildCheckpointBanners(),zf(this.addProcessingMesh,this.processingMaterials),this.flushStaticBatches()}warpGeometry(e){let t=e.getAttribute("position"),n=e.getAttribute("normal");for(let i=0;i<t.count;i++){let r=t.getZ(i);if(r>=-42)continue;let o=Vh(r),a=Math.cos(o.yaw),c=Math.sin(o.yaw),l=t.getX(i);if(t.setXYZ(i,o.x+a*l,t.getY(i),o.z-c*l),n){let h=n.getX(i),u=n.getZ(i);n.setXYZ(i,a*h+c*u,n.getY(i),-c*h+a*u)}}e.computeBoundingSphere()}addCourseObject(e){let{x:t,y:n,z:i}=e.position;Nt(e.position,t,n,i),e.rotation.reorder("YXZ"),e.rotation.y+=kn(i),this.root.add(e)}addStaticPiece(e,t,n,i){this.warpGeometry(e);let r=Math.floor(n/56),o=this.staticBuckets.get(r);o||this.staticBuckets.set(r,o=new Map);let a=o.get(t);a||o.set(t,a={geos:[],castShadow:i}),a.castShadow||=i,a.geos.push(e)}cloneTiledTexture(e,t,n,i=!1){let r=e.clone();return r.colorSpace=i?_n:Qe,r.wrapS=$t,r.wrapT=$t,r.repeat.set(t,n),r.anisotropy=8,r.needsUpdate=!0,r}initSharedMaterials(e){this.processingMaterials=_f(e.envTextures);let t=this.processingMaterials;this.matConcrete=t.concrete,this.matConcreteWarm=t.concreteWarm,this.matDarkSteel=t.structure,this.matEmeraldSteel=t.enamel,this.matYellowSteel=t.safety,this.matBrushedAlu=t.alloy;let n=this.cloneTiledTexture(e.envTextures.get("window_industrial_glow"),2,1);this.matWindowGlow=new fe({map:n,emissiveMap:n,emissive:new ue(16771e3),emissiveIntensity:.62,roughness:.18,metalness:.35})}pushStaticGeo(e,t,n,i,r,o=0,a=0,c=0,l=1,h=1,u=1,d=!0,f=9,p=!1){this.tmpEuler.set(o,a,c),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(n,i,r),this.tmpScale.set(l,h,u),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale);let x=Qf(e,this.tmpMat4,f,p);e.dispose(),this.addStaticPiece(x,t,r,d)}spawnKitBatched(e,t,n,i,r,o=0,a=1,c=0){let l=e.industrialKit.get(t);if(!l)return;let h=Array.isArray(a)?a[0]:a,u=Array.isArray(a)?a[1]:a,d=Array.isArray(a)?a[2]:a,f=new Ct().setFromEuler(new rn(c,o,0)),p=new He().compose(new C(n,i,r),f,new C(h,u,d));l.updateWorldMatrix(!0,!0);let x=l.matrixWorld.clone().invert();l.traverse(m=>{if(m.isMesh){let g=m,S=new He().multiplyMatrices(x,g.matrixWorld),E=new He().multiplyMatrices(p,S),y=Array.isArray(g.material)?g.material[0]:g.material,P=Qf(g.geometry,E,4,!0);this.addStaticPiece(P,y,r,!0)}})}flushStaticBatches(){for(let e of this.staticBuckets.values())for(let[t,n]of e){let i=Ea(n.geos,!1);for(let o of n.geos)o.dispose();let r=new Te(i,t);r.castShadow=n.castShadow,r.receiveShadow=!0,this.root.add(r)}this.staticBuckets.clear()}buildSkyDome(e){let t=e.envTextures.get("sky_atmosphere"),n=new qi(1850,40,28);n.rotateY(-Math.PI*.35);let i=new xt({map:t,side:Gt,fog:!1,depthWrite:!1,toneMapped:!1});i.onBeforeCompile=o=>{o.uniforms.startBlend=this.startSkyBlend,o.uniforms.startHorizon={value:new ue(10541567)},o.uniforms.startZenith={value:new ue(1477339)},o.fragmentShader=o.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
          uniform float startBlend;
          uniform vec3 startHorizon;
          uniform vec3 startZenith;`).replace("#include <map_fragment>",`#include <map_fragment>
          float altitude = smoothstep(0.445, 0.615, vMapUv.y);
          vec3 blueSky = mix(startHorizon, startZenith, altitude);
          diffuseColor.rgb = mix(diffuseColor.rgb, blueSky, startBlend);`)};let r=new Te(n,i);return r.renderOrder=-10,r}buildIndustrialBasinAndGround(e){let t=new et(2800,2800);t.rotateX(-Math.PI*.5);let n=new fe({color:6056309,roughness:.9,metalness:.04}),i=new Te(t,n);i.position.set(0,-10.65,-680),this.root.add(i);let r=this.cloneTiledTexture(e.envTextures.get("concrete_wall"),31,108,!1),o=this.cloneTiledTexture(e.envTextures.get("concrete_wall_norm"),31,108,!0),a=new fe({map:r,normalMap:o,normalScale:new q(.45,.45),color:7569030,roughness:.94,metalness:.08}),c=new et(1400,1100);c.rotateX(-Math.PI*.5);let l=new Te(c,a);l.position.set(160,-10.5,-210),l.receiveShadow=!0,this.root.add(l)}buildDecksAndGuardrails(e){let t={concrete:za("concrete"),industrial:za("industrial"),descent:za("descent")},n=e.envTextures.get("concrete_track_norm"),i=e.envTextures.get("concrete_track_rough"),r=Pt[0],o=Gf(r.width,r.zStart,r.zEnd),a=e.envTextures.get("finish_checkered"),c=e.envTextures.get("conveyor_belt"),l=e.envTextures.get("conveyor_reverse"),h=e.envTextures.get("conveyor_belt_norm"),u=new Map,d=(b,v)=>{let _=Math.max(1,Math.round(b/(v==="descent"?25:17))),M=`${_}_${v}`,w=u.get(M);if(!w){let L=this.cloneTiledTexture(t[v].map,1,_),D=this.cloneTiledTexture(n,1,_,!0),U=this.cloneTiledTexture(t[v].roughnessMap,1,_,!0);w=new ct({map:L,normalMap:D,normalScale:new q(.28,.28),roughnessMap:U,roughness:v==="descent"?.92:1,clearcoat:v==="descent"?.24:.11,clearcoatRoughness:.34,metalness:.04,color:16777215,envMapIntensity:v==="descent"?.9:.67}),u.set(M,w)}return w},f=this.cloneTiledTexture(n,1,2,!0),p=this.cloneTiledTexture(i,1,2,!0),x=new ct({map:o,normalMap:f,normalScale:new q(.26,.26),roughnessMap:p,roughness:.87,metalness:.035,clearcoat:.15,clearcoatRoughness:.43,envMapIntensity:.77,lightMap:e.envTextures.get("start07_bounce_grid"),lightMapIntensity:2.4}),m=x.clone();m.map=Vf(),m.lightMap=e.envTextures.get("start07_bounce_ramp")??null;let g=this.cloneTiledTexture(c,1,6,!1),S=this.cloneTiledTexture(h,1,6,!0),E=this.cloneTiledTexture(l,1,6,!1),y=this.cloneTiledTexture(h,1,6,!0);this.conveyorTextures.push({tex:g,speed:-1.35},{tex:S,speed:-1.35},{tex:E,speed:1.15},{tex:y,speed:1.15});let P=new fe({map:g,normalMap:S,normalScale:new q(.85,.85),roughness:.64,metalness:.12}),T=new fe({map:E,normalMap:y,normalScale:new q(.85,.85),roughness:.64,metalness:.12});for(let b of Pt){let v=b.zStart-b.zEnd,_=b.yEnd-b.yStart,M=Math.hypot(v,_),w=Math.atan2(_,v),L=(b.zStart+b.zEnd)*.5,D=(b.yStart+b.yEnd)*.5,U;if(b.surface==="start_grid")U=x;else if(b.surface==="start_ramp")U=m;else if(b.surface==="finish"){let ce=this.cloneTiledTexture(a,Math.max(1,Math.round(b.width/6)),Math.max(1,Math.round(M/6)));U=new fe({map:ce,normalMap:f,normalScale:new q(.35,.35),roughness:.52,metalness:.12})}else b.surface==="conveyor_fwd"?U=P:b.surface==="conveyor_rev"?U=T:b.surface==="downhill"?U=d(M,"descent"):U=d(M,b.section===5||b.section===6?"industrial":"concrete");let F=b.id.includes("_belt_")||b.id.includes("_esc"),B=(b.surface==="conveyor_fwd"||b.surface==="conveyor_rev")&&!F&&b.width<=10,X=F?.16:.92,k=Math.max(1,Math.ceil(M/3)),Q=new et(b.width,M+.08,1,k);Q.rotateX(-Math.PI*.5+w),Q.translate(b.xCenter,D,L),this.warpGeometry(Q);let ae=new Te(Q,U);ae.name=b.id,ae.receiveShadow=!0,this.root.add(ae);let ie=B?this.matBrushedAlu:this.matConcreteWarm,Pe=D-Math.cos(w)*(X*.5+.005),it=L-Math.sin(w)*(X*.5+.005);this.pushStaticGeo(new ze(b.width,X,M+.06,1,1,k),ie,b.xCenter,Pe,it,w,0,0,1,1,1,!F);let K=new Ct().setFromEuler(new rn(w,0,0)),ee=(ce,ne,ye)=>new C(ce,ne,ye).applyQuaternion(K).add(new C(b.xCenter,D,L));if(!F){for(let Oe of[-1,1]){let Re=ee(Oe*(b.width*.5+.04),-.18,0);this.pushStaticGeo(new ze(.18,.26,M,1,1,k),this.matDarkSteel,Re.x,Re.y,Re.z,w)}let ce=ee(0,-X-.46,0);this.pushStaticGeo(new ze(b.width*.8,.95,M,1,1,k),b.isDownhill?this.matEmeraldSteel:this.matDarkSteel,ce.x,ce.y,ce.z,w);let ye=Math.max(1,Math.floor(M/24));for(let Oe=0;Oe<ye;Oe++){let Re=(Oe+.5)/ye,qe=b.zStart-Re*v,J=b.yStart+Re*_-1.55,re=J- -10.5;if(re>1.2)if(b.width>14){for(let N of[-b.width*.34,b.width*.34])this.pushStaticGeo(new ze(2.3,re,2.3),this.matConcreteWarm,b.xCenter+N,-10.5+re*.5,qe);this.pushStaticGeo(new ze(b.width*.82,1.15,2.6),this.matDarkSteel,b.xCenter,J-.35,qe)}else this.pushStaticGeo(new ze(2.1,re,2.1),this.matConcreteWarm,b.xCenter,-10.5+re*.5,qe)}}if(B){let ce=this.processingMaterials.alloy;for(let Oe=-M*.5+.34;Oe<M*.5-.25;Oe+=.7){let Re=ee(0,-.098,Oe),qe=new tt(.137,.137,b.width-.31,8).rotateZ(Math.PI*.5);this.pushStaticGeo(qe,ce,Re.x,Re.y,Re.z,w,0,0,1,1,1,!1)}let ne=ee(0,-.34,M*.5-.12),ye=ee(0,-.34,-M*.5+.12);this.spawnKitBatched(e,"Kit_Conveyor_End",ne.x,ne.y,ne.z,0,[b.width,1,1],w),this.spawnKitBatched(e,"Kit_Conveyor_End",ye.x,ye.y,ye.z,Math.PI,[b.width,1,1],-w)}else if(b.conveyorVelX)for(let ce=-b.width*.5+.42;ce<b.width*.5-.3;ce+=.63){let ne=ee(ce,-.1,0),ye=new tt(.117,.117,M-.32,8,k).rotateX(Math.PI*.5);this.pushStaticGeo(ye,this.processingMaterials.alloy,ne.x,ne.y,ne.z,w,0,0,1,1,1,!1)}if(!(b.surface==="start_grid"||b.surface==="start_ramp"))for(let ce of[-1,1]){if(ce<0&&!b.hasLeftRail||ce>0&&!b.hasRightRail)continue;let ne=ce*(b.width*.5-.16),ye=ee(ne,1.1,0),Oe=new tt(.072,.072,M,8,k);Oe.rotateX(Math.PI*.5),this.pushStaticGeo(Oe,this.matYellowSteel,ye.x,ye.y,ye.z,w);let Re=ee(ne,.58,0),qe=new tt(.052,.052,M,8,k);qe.rotateX(Math.PI*.5),this.pushStaticGeo(qe,this.matYellowSteel,Re.x,Re.y,Re.z,w);let re=Math.max(2,Math.floor(M/4.8)+1);for(let N=0;N<re;N++){let Ie=-M*.5+N/(re-1)*M,se=ee(ne,.56,Ie);this.pushStaticGeo(new tt(.065,.075,1.12,10),this.matYellowSteel,se.x,se.y,se.z,w);let Me=ee(ne,.04,Ie);this.pushStaticGeo(new tt(.14,.16,.08,10),this.matDarkSteel,Me.x,Me.y,Me.z,w,0,0,1,1,1,!1)}}}}addIndustrialStaircase(e,t,n,i,r,o=!1){let a=Math.max(6,Math.round(i/.36)),c=o?-1:1;for(let u=0;u<a;u++){let d=(u+.5)/a;this.pushStaticGeo(new ze(1.55,.14,Math.abs(r)/a+.08),this.matDarkSteel,e,t+d*i,n+c*d*Math.abs(r))}let l=Math.hypot(i,r),h=Math.atan2(i,Math.abs(r))*(o?1:-1);for(let u of[-.78,.78])this.pushStaticGeo(new ze(.08,.08,l),this.matYellowSteel,e+u,t+i*.5+.92,n+c*Math.abs(r)*.5,h)}addElevatedCatwalk(e,t,n,i,r,o=0){this.pushStaticGeo(new ze(i,.34,r),this.matDarkSteel,e,t,n);let a=o===0?[-1,1]:[o];for(let c of a)this.pushStaticGeo(new ze(.09,.09,r),this.matYellowSteel,e+c*(i*.5-.08),t+1.05,n),this.pushStaticGeo(new ze(.07,.07,r),this.matYellowSteel,e+c*(i*.5-.08),t+.55,n)}buildStartingGridComplex(e){let t=e.startingGrid.banks.clone(!0),n=e.startingGrid.arch.clone(!0);n.position.z=Mf;let i=e.startingGrid.robots.clone(!0);for(let r of[t,n,i])r.traverse(o=>{o instanceof Te&&(o.castShadow=!0,o.receiveShadow=!0)}),this.root.add(r)}buildChicanesAndConveyorComplex(e){this.pushStaticGeo(new Ye(12,18,34,2,.24),this.matConcrete,-22.5,-1.5,-78),this.pushStaticGeo(new Ye(9,8.5,18,2,.2),this.matDarkSteel,-21,11.5,-82),this.pushStaticGeo(new Ye(13,21,28,2,.24),this.matEmeraldSteel,23.5,0,-118),this.addIndustrialStaircase(16.2,0,-108,7.2,11,!1),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-28,-10.5,-195,Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",28,-10.5,-235,-Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-30,-10.5,-340,Math.PI*.5,1.45),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",30,-10.5,-372,-Math.PI*.5,1.45);for(let t of[-172,-268]){let n=new tt(.72,.72,54,18);n.rotateZ(Math.PI*.5),this.pushStaticGeo(n,this.matEmeraldSteel,0,15.8,t);for(let i of[-1,1])this.pushStaticGeo(new Ye(1.8,26.5,1.8,2,.1),this.matDarkSteel,i*24.5,2.75,t)}for(let t of[-1,1])this.spawnKitBatched(e,"Kit_Floodlight_Mast",t*12.2,2,-144,t<0?-.5:.5,1.1),this.spawnKitBatched(e,"Kit_Speaker_Mast",t*11.8,4,-284,t<0?1.1:-1.1,1);this.spawnKitBatched(e,"Kit_Crate_Yellow",-9.6,2,-140,.25,.92),this.spawnKitBatched(e,"Kit_Crate_Emerald",9.6,4,-280,-.2,.92)}addProcessingMesh=(e,t,n,i=!0,r=!1)=>{this.pushStaticGeo(e,t,...n,0,0,0,1,1,1,i,9,r)};buildSortingFactoryComplex(e){qf(this.addProcessingMesh,this.processingMaterials);for(let t of nn){let n=t.kind==="BAC_JAUNE"?"portal_bac_jaune":t.kind==="REEMPLOI"?"portal_reemploi":"portal_optique",i=e.envTextures.get(n),r=t.kind==="BAC_JAUNE"?16056064:t.kind==="REEMPLOI"?47224:1077503;if(t.z!==-550){let h=new xt({color:r}),u=new Hn;u.moveTo(-1.24,-.46),u.lineTo(0,.07),u.lineTo(1.24,-.46),u.lineTo(1.24,-.16),u.lineTo(0,.39),u.lineTo(-1.24,-.16),u.closePath();for(let d of[4,8,12,16]){let f=t.z+d,p=pn(t.x,f,0),x=pn(t.x,f+.5,0).y-pn(t.x,f-.5,0).y;this.pushStaticGeo(new Vs(u),h,t.x,p.y+.028,f,-Math.PI/2+Math.atan(-x),0,0,1,1,1,!1)}}let o=new fe({color:r,roughness:.26,metalness:.24,emissive:new ue(r),emissiveIntensity:.14});for(let h of[-1,1])this.pushStaticGeo(new Ye(.72,t.height+1.85,1.05,2,.1),o,t.x+h*(t.width*.5),t.yBase+(t.height+1.85)*.5,t.z),this.pushStaticGeo(new Ye(1.02,.48,1.28,2,.08),this.matDarkSteel,t.x+h*(t.width*.5),t.yBase+.24,t.z);this.pushStaticGeo(new Ye(t.width+.85,2.55,1.12,2,.12),o,t.x,t.yBase+t.height+1.12,t.z);let a=new fe({map:i,roughness:.24,emissiveMap:i,emissive:new ue(16777215),emissiveIntensity:.26});for(let h of[1,-1]){let u=new Te(new et(t.width+.4,2.25),a);u.position.set(t.x,t.yBase+t.height+1.12,t.z+h*.58),h<0&&(u.rotation.y=Math.PI),this.addCourseObject(u)}let c=new xt({color:r,transparent:!0,opacity:.1,side:Lt,depthWrite:!1}),l=new Te(new et(t.width-.65,t.height-.2),c);l.position.set(t.x,t.yBase+t.height*.5,t.z),this.addCourseObject(l)}}buildCompactorAndAscentSuperstructure(e){let t=e.envTextures.get("sign_chevrons"),n=new fe({map:t,emissiveMap:t,emissive:new ue(16777215),emissiveIntensity:.2,roughness:.32});this.pushStaticGeo(new Ye(11,26,56,2,.24),this.matDarkSteel,25.5,3,-668),this.pushStaticGeo(new et(18,3.2),n,19.9,13,-668,0,-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new Ye(11,28,54,2,.24),this.matConcrete,-25.5,4,-746),this.pushStaticGeo(new et(18,3.2),n,-19.9,14,-746,0,Math.PI*.5,0,1,1,1,!1,9,!0),Ff(this.addProcessingMesh,this.processingMaterials)}buildCrushingDescentComplex(e){$f(this.addProcessingMesh,this.processingMaterials,e.descentReceiver,e.descentGranulator,this.root)}buildFinishStadiumComplex(e){let t=Pt[Pt.length-1],n=Hf("ARRIV\xC9E",t.width*.5);n.position.set(0,4,Tt),this.addCourseObject(n);let i=e.envTextures.get("billboard_pack_attack"),r=new fe({map:i,roughness:.28,emissiveMap:i,emissive:new ue(16777215),emissiveIntensity:.2});for(let o of[-1,1]){this.pushStaticGeo(new Ye(10.5,16.5,42,2,.24),this.matDarkSteel,o*18.8,-2,Tt-4),this.pushStaticGeo(new Ye(9.6,12.5,34,2,.24),this.matConcrete,o*19.6,12.4,Tt-4),this.pushStaticGeo(new et(26,3),this.matWindowGlow,o*14.75,12.2,Tt-4,0,o<0?Math.PI*.5:-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new Ye(12.2,1.1,35.5,2,.14),this.matEmeraldSteel,o*18.2,19.1,Tt-4),this.pushStaticGeo(new Ye(12.6,.55,36,2,.08),this.matYellowSteel,o*18.2,19.9,Tt-4);let a=new Te(new et(14,3.5),r);a.position.set(o*13.5,8.2,Tt-4),a.rotation.y=o<0?Math.PI*.5:-Math.PI*.5,this.addCourseObject(a),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,Tt+14,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,Tt-22,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Speaker_Mast",o*12.6,4,Tt+11.5,o<0?1.2:-1.2,1.02),this.spawnKitBatched(e,"Kit_Crate_Yellow",o*12.8,4,Tt-14,o*.2,1.05),this.spawnKitBatched(e,"Kit_Crate_Emerald",o*12.6,4,Tt-17,-o*.15,1)}this.pushStaticGeo(new Ye(28,26,14,2,.26),this.matDarkSteel,0,6,Tt-76),this.pushStaticGeo(new et(22,3.8),this.matWindowGlow,0,13.5,Tt-68.9,0,0,0,1,1,1,!1,9,!0),this.pushStaticGeo(new Ye(29,1.4,15,2,.14),this.matEmeraldSteel,0,19.5,Tt-76);for(let o of[-1,1])this.pushStaticGeo(new tt(5,5.2,36,24),this.matConcreteWarm,o*21,8,Tt-72),this.pushStaticGeo(new tt(5.3,5.3,1.8,24),this.matYellowSteel,o*21,26.2,Tt-72)}buildStaticBarriers(e){let t=e.envTextures.get("hazard_stripes"),n=e.envTextures.get("sign_chevrons"),i=new fe({map:t,roughness:.36,metalness:.18}),r=new fe({map:n,roughness:.32,metalness:.22});for(let o of Ji){let a=o.rotY??0,c=o.yBase+o.height*.5,l=o.style==="emerald"?this.matEmeraldSteel:this.matDarkSteel,h=this.processingMaterials.rubber,u=Math.min(.14,Math.min(o.width,o.height,o.depth)*.14);if(this.pushStaticGeo(new Ye(o.width,o.height,o.depth-.05,2,u),l,o.x,c,o.z,0,a),o.style!=="divider"){let d=o.style==="emerald"?r:i,f=Math.min(.27,o.height*.15);for(let p of[-1,1]){let x=p*(o.depth*.5-.009);this.pushStaticGeo(new et(o.width-f*2.9,o.height-f*1.88),d,o.x+Math.sin(a)*x,c,o.z+Math.cos(a)*x,0,a+(p<0?Math.PI:0),0,1,1,1,!1,4,!0)}for(let p of[-1,1]){let x=p*(o.width/2-f*.46);this.pushStaticGeo(new Ye(f*.95,o.height*.91,o.depth,2,.06),h,o.x+Math.cos(a)*x,c,o.z-Math.sin(a)*x,0,a)}}o.style!=="divider"&&this.pushStaticGeo(new Ye(o.width+.24,.2,o.depth+.24,2,.05),this.matDarkSteel,o.x,o.yBase+.1,o.z,0,o.rotY??0,0,1,1,1,!1)}}buildDynamicMachinery(e){let t=e.envTextures.get("hazard_stripes"),n=e.envTextures.get("sign_chevrons"),i=e.envTextures.get("sweeper_zone_decal"),r=new fe({map:t,color:15521662,roughness:.52,metalness:.07}),o=new fe({map:n,roughness:.34}),a=new xt({map:i,transparent:!0,opacity:.59,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(let p of ji){let x=e.sweeperTemplate.clone(!0);x.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),x.position.set(p.x,p.yBase,p.z),p.scale&&x.scale.setScalar(p.scale),this.addCourseObject(x);let m=x.getObjectByName("Pivot_Rotor")??x;this.animatedSweepers.push({spec:p,rotor:m});let g=p.armRadius*2.08,S=new et(g,g);S.rotateX(-Math.PI*.5);let E=new Te(S,a);E.position.set(p.x,p.yBase+.02,p.z),this.addCourseObject(E)}let c=new fe({color:10776120,roughness:.93}),l=new fe({color:12421717,roughness:.9}),h=new fe({color:15189900,roughness:.75}),u=new fe({color:15854553,roughness:.88});for(let p of ci){let x=new St,m=p.cargo?new Te(new ze(p.width,p.height,p.depth),[c,c,l,c,l,l]):new Te(new Ye(p.width,p.height,p.depth,2,.12),this.matDarkSteel);if(m.castShadow=!0,m.receiveShadow=!0,x.add(m),p.cargo){let g=new Te(new ze(.22,.012,p.depth+.014),h);g.position.y=p.height*.5,x.add(g);for(let S of[-1,1]){let E=new Te(new ze(.22,p.height*.29,.012),h);E.position.set(0,p.height*.355,S*p.depth*.5);let y=new Te(new ze(.42,.23,.014),u);y.position.set(.48,.11,S*p.depth*.5),x.add(E,y)}}else{let g=new Te(new Ye(p.width-.19,p.height*.58,.09,2,.035),r);g.position.set(0,.03,p.depth*.5-.025),g.receiveShadow=!0,x.add(g);let S=new Te(new ze(p.width-.21,.085,.035),this.matBrushedAlu);S.position.set(0,p.height*.41,p.depth*.5+.005),S.receiveShadow=!0,x.add(S)}if(x.position.set(p.xBase,p.yBase+p.height*.5,p.z),this.addCourseObject(x),this.animatedPushers.push({spec:p,mesh:x}),this.pushStaticGeo(new ze(p.amplitudeX*2+p.width*.8,.06,p.cargo?1.3:.42),this.matDarkSteel,p.xBase,p.yBase+.03,p.z,0,0,0,1,1,1,!1),p.cargo)for(let g=-p.amplitudeX;g<=p.amplitudeX;g+=.62)this.pushStaticGeo(new tt(.085,.085,1.24,8),this.matBrushedAlu,p.xBase+g,p.yBase+.012,p.z,Math.PI/2,0,0,1,1,1,!1)}for(let p of ai){let x=new St,m=p.zStart-p.zEnd,g=new Te(new Ye(p.width,.76,m,2,.08),[o,o,this.matYellowSteel,this.matDarkSteel,o,o]);g.position.y=-.38,g.castShadow=!0,g.receiveShadow=!0,x.add(g);let S=new Te(new ze(p.width*.82,.45,m*.88),this.matDarkSteel);S.position.y=-.92,x.add(S),x.position.set(p.xBase,p.yBase,(p.zStart+p.zEnd)*.5),this.addCourseObject(x),this.animatedPlatforms.push({spec:p,group:x})}let d=this.cloneTiledTexture(t,4,1),f=new fe({map:d,roughness:.28,metalness:.3});for(let p of Qi){let x=new tt(p.radius,p.radius,p.width,28);x.rotateZ(Math.PI*.5);let m=new Te(x,f);m.position.set(p.x,p.yCenter,p.z),m.castShadow=!0,m.receiveShadow=!0,this.addCourseObject(m),this.animatedRollers.push({spec:p,mesh:m});for(let g of[-1,1])this.pushStaticGeo(new Ye(.62,1.55,1.35,2,.08),this.matDarkSteel,p.x+g*(p.width*.5+.28),p.yCenter-.35,p.z)}for(let p of es){if(p.id==="rob_start_L"||p.id==="rob_start_R")continue;let x=Yf(e.robotArmTemplate,p);this.addCourseObject(x.arm),this.animatedRobots.push(x)}for(let p of Hr){let x=p.z<-970&&p.z>-1140&&p.windRange===0,m=x?jf():e.fanTemplate.clone(!0);m.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)});let g=x?p.x+(p.x<0?-2.3:.9):p.x;m.position.set(g,p.yBase,p.z),m.rotation.y=p.rotY,this.addCourseObject(m);let S=m.getObjectByName("Pivot_Rotor")??m;this.animatedFans.push({spec:p,rotor:S})}}buildBoostPadsAndTokens(e){let t=e.envTextures.get("boost_pad"),n=new fe({map:t,roughness:.22,emissiveMap:t,emissive:new ue(16777215),emissiveIntensity:.44});for(let o of ts)this.pushStaticGeo(new Ye(o.width+.32,.12,o.length+.32,2,.04),this.matDarkSteel,o.x,o.y+.02,o.z,o.slopePitchRad??0,0,0,1,1,1,!1),this.pushStaticGeo(new ze(o.width,.14,o.length),n,o.x,o.y+.045,o.z,o.slopePitchRad??0,0,0,1,1,1,!1,4,!0);let i=new la(.52,0),r=new fe({color:on.electricYellowInt,emissive:new ue(8978176),emissiveIntensity:.55,roughness:.16,metalness:.45});for(let o of kr){let a=new Te(i,r);a.position.set(o.x,o.y,o.z),a.castShadow=!0,this.addCourseObject(a),this.tokenMeshes.set(o.id,a)}}buildCheckpointBanners(){let e=new fe({color:on.emeraldGreenInt,emissive:new ue(on.emeraldGreenInt),emissiveIntensity:.22,roughness:.3});for(let t of li)if(t.index!==0)for(let n of[-1,1])this.pushStaticGeo(new tt(.14,.16,5.2,12),this.matDarkSteel,n*11.2,t.respawnY+2,t.zTrigger),this.pushStaticGeo(new Ye(1.85,.92,.14,2,.04),e,n*10.2,t.respawnY+4.1,t.zTrigger)}update(e,t,n,i,r=n.z){this.skyDome.position.set(n.x,n.y*.35,n.z),this.startSkyBlend.value=Ce.smoothstep(r,-68,-36);for(let o of this.conveyorTextures)o.tex.offset.y=(o.tex.offset.y+o.speed*t)%1;for(let o of this.animatedSweepers)o.rotor.rotation.y=e*o.spec.angularVel;for(let o of this.animatedPushers){let a=Vr(o.spec,e);Nt(o.mesh.position,a.x,o.spec.yBase+o.spec.height*.5,o.spec.z)}for(let o of this.animatedPlatforms){let a=Gr(o.spec,e);Nt(o.group.position,a.x,a.y,(o.spec.zStart+o.spec.zEnd)*.5)}for(let o of this.animatedRollers)o.mesh.rotation.x=e*o.spec.spinSpeed;for(let o of this.animatedRobots)o.pose(e);for(let o of this.animatedFans)o.rotor.rotation.z=e*o.spec.spinSpeed;for(let[o,a]of this.tokenMeshes.entries()){let c=i?i.has(o):!1;a.visible=!c,c||(a.rotation.y=e*2.8,a.position.y+=Math.sin(e*4.5+a.position.z)*.0025)}}};var Xa=class{phase="TITLE";selectedFactionIdx=0;selectedSkinIdx=0;selectedAccessoryIdx=0;engine;assets;audio;world;physics=new Pa;arcadeCam=new Ia;particles;controller;ui;racers=[];racerEntities=[];botBrains=[];autoPilotPlayer=!1;playerTestBrain=null;raceTime=0;countdownTimer=0;lastCountdownBeep=4;accumulator=0;raceSeed=2026;garageGroup=null;garagePedestal=null;garageOrbitYaw=.35;garageDragging=!1;garageLastX=0;showcaseGroup=null;frameTimesMs=[];cpuStepMs=[];constructor(e,t,n,i,r){this.engine=e,this.assets=t,this.audio=n,this.ui=i,this.world=new Wa(t,e.scene),this.particles=new Fa(e.scene),this.controller=new Na(r),this.ui.onPlayClicked=()=>this.enterGarage(),this.ui.onGarageChanged=(o,a,c)=>{this.selectedFactionIdx=o,this.selectedSkinIdx=a,this.selectedAccessoryIdx=c,this.rebuildGarageAvatar()},this.ui.onStartRaceClicked=()=>this.startRace(Date.now()&65535),this.ui.onBackToTitleClicked=()=>this.enterTitle(),this.ui.onReplayClicked=()=>this.startRace(this.raceSeed+137&65535),this.ui.onResumeClicked=()=>{this.phase==="PAUSED"&&(this.phase="RACING",this.controller.gameplayActive=!0)},this.controller.onRestartRequested=()=>{(this.phase==="RACING"||this.phase==="COUNTDOWN")&&this.startRace(this.raceSeed+31&65535)},this.controller.onPauseRequested=()=>{this.phase==="RACING"?(this.phase="PAUSED",this.controller.gameplayActive=!1,this.ui.showPauseModal()):this.phase==="PAUSED"&&(this.ui.hidePauseModal(),this.phase="RACING",this.controller.gameplayActive=!0)},r.addEventListener("pointerdown",o=>{this.phase==="GARAGE"&&(this.garageDragging=!0,this.garageLastX=o.clientX)}),window.addEventListener("pointerup",()=>{this.garageDragging=!1}),window.addEventListener("pointermove",o=>{if(this.phase==="GARAGE"&&this.garageDragging){let a=o.clientX-this.garageLastX;this.garageLastX=o.clientX,this.garageOrbitYaw+=a*.012}}),this.enterTitle()}clearActiveRacers(){for(let e of this.racerEntities)e.dispose(this.engine.scene);this.racerEntities.length=0,this.racers.length=0,this.botBrains.length=0,this.particles.clear()}clearGarageAndShowcase(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null),this.garagePedestal&&(this.engine.scene.remove(this.garagePedestal),this.garagePedestal=null),this.showcaseGroup&&(this.engine.scene.remove(this.showcaseGroup),this.showcaseGroup=null)}enterTitle(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="TITLE",this.engine.setDepthOfField("off"),this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.audio.playMusic("music_menu"),this.ui.showTitleScreen(),this.engine.camera.fov=55,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,6.5,22),this.engine.camera.lookAt(0,4,-18),this.engine.updateSunTarget(0,2,-6)}enterGarage(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="GARAGE",this.engine.setDepthOfField("garage"),this.controller.gameplayActive=!1,this.audio.playMusic("music_menu");let e=new tt(1.15,1.32,.28,36),t=new fe({color:1382429,roughness:.28,metalness:.65});this.garagePedestal=new Te(e,t),this.garagePedestal.position.set(0,.14,6),this.garagePedestal.receiveShadow=!0,this.garagePedestal.castShadow=!0;let n=new Te(new ua(1.18,.045,12,40),new xt({color:16056064}));n.rotation.x=Math.PI*.5,n.position.y=.13,this.garagePedestal.add(n),this.engine.scene.add(this.garagePedestal),this.garageOrbitYaw=.28,this.rebuildGarageAvatar(),this.ui.showGarageScreen(this.selectedFactionIdx,this.selectedSkinIdx,this.selectedAccessoryIdx),this.engine.camera.fov=44,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.45,9.65),this.engine.camera.lookAt(0,.92,6),this.engine.updateSunTarget(0,1,5)}rebuildGarageAvatar(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null);let e=tn[this.selectedFactionIdx],t=qr(this.assets,e,this.selectedSkinIdx,this.selectedAccessoryIdx);t.animPivot.rotation.y=Math.PI,t.root.position.set(0,.28,6),this.garageGroup=t.root,this.engine.scene.add(this.garageGroup)}startRace(e=2026){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.raceSeed=e,this.raceTime=0,this.countdownTimer=3.4,this.lastCountdownBeep=4,this.accumulator=0,this.controller.resetCameraOffsets(),this.controller.gameplayActive=!0;let t=[];t.push({factionIdx:this.selectedFactionIdx,skinIdx:this.selectedSkinIdx,accIdx:this.selectedAccessoryIdx,isPlayer:!0}),t.push({factionIdx:this.selectedFactionIdx,skinIdx:(this.selectedSkinIdx+1)%4,accIdx:(e+2)%7+1,isPlayer:!1});for(let o=0;o<6;o++){if(o===this.selectedFactionIdx)continue;let a=(e+o)%4,c=(a+1+o%2)%4;t.push({factionIdx:o,skinIdx:a,accIdx:o%7+1,isPlayer:!1}),t.push({factionIdx:o,skinIdx:c,accIdx:0,isPlayer:!1})}let n=Ef.map(o=>t[o]),i=0;for(let[o,a]of Aa.entries()){let c=n[o],l=kh[i%kh.length],h=c.isPlayer?"PLAYER_01":l.callsign;c.isPlayer||(i+=1);let u=this.physics.createRacerState(o,c.isPlayer,h,c.factionIdx,c.skinIdx,c.accIdx,a.x,a.z);this.racers.push(u),this.racerEntities.push(new Ba(this.assets,u,this.engine.scene)),this.botBrains.push(c.isPlayer?null:new Yr(o,l.profile,e))}this.playerTestBrain=new Yr(this.getPlayerState().index,"AGGRESSIVE",e+999);let r=this.getPlayerState();this.arcadeCam.snapStartingGrid(),this.phase="COUNTDOWN",this.audio.playMusic("music_race"),this.ui.showGameplayHUD(r.faction)}getPlayerState(){return this.racers.find(e=>e.isPlayer)??this.racers[0]}updateFrame(e){let t=Math.min(.05,Math.max(.001,e)),n=performance.now();if(this.phase==="TITLE"){this.raceTime+=t;let f=Math.sin(this.raceTime*.25)*3.5;this.engine.camera.position.set(f,6.2,20),this.engine.camera.lookAt(0,4.2,-18),this.world.update(this.raceTime,t,this.engine.camera.position),this.engine.render();return}if(this.phase==="GARAGE"){this.raceTime+=t,this.garageDragging||(this.garageOrbitYaw+=t*.55),this.garageGroup&&(this.garageGroup.rotation.y=this.garageOrbitYaw,this.garageGroup.position.y=.28+Math.sin(this.raceTime*2.4)*.025);let f=tn[this.selectedFactionIdx],p=.28+f.heightMeters*.54;this.engine.camera.position.set(0,p+.36,9.25+f.heightMeters*.55),this.engine.camera.lookAt(0,p,6),this.world.update(this.raceTime,t,this.engine.camera.position),this.engine.render();return}if(this.phase==="SHOWCASE"){this.world.update(this.raceTime,0,this.engine.camera.position),this.engine.render();return}if(this.phase==="PAUSED"||this.phase==="RESULTS"){this.engine.render();return}let i=this.getPlayerState(),r=null;if(this.phase==="COUNTDOWN"){this.countdownTimer-=t;let f=Math.ceil(this.countdownTimer);f>=1&&f<=3?(r=String(f),f<this.lastCountdownBeep&&(this.lastCountdownBeep=f,this.audio.playSfx("countdown_beep",.85))):this.countdownTimer<=.4&&(r="GO !",this.lastCountdownBeep>0&&(this.lastCountdownBeep=0,this.audio.playSfx("countdown_go",.95))),this.countdownTimer<=0&&(this.phase="RACING",r=null,this.ui.showToast("TRI OR DIE \u2014 C\u2019EST PARTI !","Franchissez les bons portiques CITEO pour activer le Super Boost !",!1,2.5))}let o=this.phase==="RACING";this.accumulator+=t;let a=xe.fixedDt;for(;this.accumulator>=a;){this.accumulator-=a,o&&(this.raceTime+=a);let f=this.racers.map((x,m)=>x.isPlayer?this.autoPilotPlayer&&this.playerTestBrain?this.playerTestBrain.computeInput(x,this.racers,this.raceTime,a,this.physics):this.controller.sampleInput(this.arcadeCam.currentYaw,a):this.botBrains[m].computeInput(x,this.racers,this.raceTime,a,this.physics)),p=this.physics.step(this.racers,f,this.raceTime,a,o);this.handlePhysicsEvents(p,i)}let c=this.phase==="COUNTDOWN"?Ce.smoothstep(this.countdownTimer,.8,1.55):0;for(let f of this.racerEntities)f.syncVisuals(this.raceTime,t,c);let l=this.phase==="COUNTDOWN"&&this.countdownTimer>1.3;this.arcadeCam.updateGameplay(this.engine.camera,i,this.controller.cameraYawOffset,this.controller.cameraPitchOffset,this.phase==="COUNTDOWN"?3.4-this.countdownTimer:this.raceTime,l,t),this.engine.updateSunTarget(i.x,i.y,i.z),this.world.update(this.raceTime,o?t:0,this.engine.camera.position,i.collectedTokens,i.z),this.particles.update(t),this.particles.updateBoost(i,this.raceTime,t);let h=Math.hypot(i.vx,i.vz);this.engine.setDepthOfField("race",c,h),this.audio.updateSpeedWind(o?h:0,i.onDownhill),this.ui.updateHUD(this.racers,i,this.raceTime,r),i.finished&&this.raceTime-i.finishTime>=1.75&&(this.phase="RESULTS",this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.ui.showResultsScreen(this.racers,i));let u=performance.now();this.engine.render();let d=performance.now();this.cpuStepMs.length<600&&(this.cpuStepMs.push(u-n),this.frameTimesMs.push(d-n))}handlePhysicsEvents(e,t){for(let n of e){let i=this.racers[n.racerIndex],r=Math.hypot(n.x-t.x,n.z-t.z),o=n.racerIndex===t.index||r<16;switch(n.kind){case"JUMP":n.racerIndex===t.index&&(this.audio.playSfx("jump",.68),this.particles.spawnBurst(n.x,n.y,n.z,15461606,6,3.8));break;case"LAND":n.racerIndex===t.index&&this.audio.playSfx("land",.55);break;case"DASH":o&&(this.audio.playSfx("dash",n.racerIndex===t.index?.82:.28),this.particles.spawnBurst(n.x,n.y+.4,n.z,16056064,10,6.5));break;case"BOOST_PAD":o&&(n.racerIndex===t.index&&this.audio.playSfx("boost_pad",.8),this.particles.spawnShockRing(n.x,n.y,n.z,16056064,3.4));break;case"TOKEN":n.racerIndex===t.index&&(this.audio.playSfx("ui_click",.65,1.35),this.particles.spawnBurst(n.x,n.y,n.z,47224,10,5));break;case"OPTIMAL_SORT":case"OPTIQUE_SORT":this.particles.spawnShockRing(n.x,n.y,n.z,47224,4.5),this.particles.spawnBurst(n.x,n.y+1,n.z,16056064,16,8),n.racerIndex===t.index&&(this.audio.playSfx("sort_success",.92),n.message&&this.ui.showToast(n.message,n.subMessage??"",!1,3));break;case"WRONG_SORT":n.racerIndex===t.index&&(this.audio.playSfx("sort_wrong",.85),n.message&&this.ui.showToast(n.message,n.subMessage??"",!0,3.2));break;case"CHECKPOINT":n.racerIndex===t.index&&(this.audio.playSfx("checkpoint",.72),n.message&&this.ui.showToast(n.message,"",!1,1.6));break;case"RESPAWN":n.racerIndex===t.index&&(this.audio.playSfx("respawn",.8),this.ui.showToast("RETOUR AU CHECKPOINT","",!0,1.6));break;case"OBSTACLE_HIT":case"RACER_BUMP":if(o){let a=n.racerIndex===t.index?.85:Math.max(.15,.5*(1-r/18));this.audio.playSfx(i.faction.materialSfx,a,.92+Math.random()*.16),this.particles.spawnBurst(n.x,n.y+.5,n.z,i.faction.colorInt,8,5.5),n.racerIndex===t.index&&this.arcadeCam.triggerImpactShake(n.kind==="OBSTACLE_HIT"?.24:.11,.18)}break;case"FINISH":this.particles.spawnBurst(n.x,n.y+1.2,n.z,16056064,26,9.5),this.particles.spawnBurst(n.x,n.y+1.5,n.z,47224,22,8.5),n.racerIndex===t.index&&(this.audio.playSfx("finish_fanfare",.95),this.ui.showToast("LIGNE D\u2019ARRIV\xC9E FRANCHIE !","",!1,2));break}}}stageHeroRoster6(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new St,t=[-2.95,-1.85,-.78,.35,1.48,2.75];tn.forEach((n,i)=>{let r=qr(this.assets,n,0,0);r.animPivot.rotation.y=Math.PI+(i-2.5)*-.08,r.root.position.set(t[i],0,4),e.add(r.root)}),this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.38,10.6),this.engine.camera.lookAt(0,1.46,3.5),this.engine.updateSunTarget(0,1,2),this.world.update(2.4,0,this.engine.camera.position),this.engine.render()}stageSkinShowcase24(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new St,t=[-4.2,-2.55,-.92,.72,2.35,4.15];for(let n=0;n<4;n++){let i=5.6-n*1.95,r=n*.58,o=new Te(new ze(10.8,.58,1.85),new fe({color:n%2===0?1711652:2501427,roughness:.45}));o.position.set(0,r-.29,i),o.receiveShadow=!0,n>0&&e.add(o),tn.forEach((a,c)=>{let l=n===0?c%7+1:0,h=qr(this.assets,a,n,l);h.animPivot.rotation.y=Math.PI,h.root.position.set(t[c],r,i),e.add(h.root)})}this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,3.85,13.8),this.engine.camera.lookAt(0,1.55,2.6),this.engine.updateSunTarget(0,2,2),this.world.update(1.2,0,this.engine.camera.position),this.engine.render()}fastForwardSimulation(e){let t=xe.fixedDt;this.phase="RACING",this.countdownTimer=0,this.autoPilotPlayer=!0;let n=this.getPlayerState();for(;this.raceTime<e&&!n.finished;){this.raceTime+=t;let i=this.racers.map((r,o)=>r.isPlayer?this.playerTestBrain.computeInput(r,this.racers,this.raceTime,t,this.physics):this.botBrains[o].computeInput(r,this.racers,this.raceTime,t,this.physics));this.physics.step(this.racers,i,this.raceTime,t,!0)}this.autoPilotPlayer=!1;for(let i of this.racerEntities)i.syncVisuals(this.raceTime,t);this.arcadeCam.snapBehindRacer(n),this.arcadeCam.updateGameplay(this.engine.camera,n,0,0,this.raceTime,!1,.1),this.engine.updateSunTarget(n.x,n.y,n.z),this.world.update(this.raceTime,.016,this.engine.camera.position,n.collectedTokens,n.z),this.ui.updateHUD(this.racers,n,this.raceTime,null),this.engine.setDepthOfField("race",0,Math.hypot(n.vx,n.vz)),this.engine.render()}};var ep="pack_attack_citeo_records_v1";function Ya(s){let e=Math.max(0,s),t=Math.floor(e/60),n=Math.floor(e%60),i=Math.floor(e*10%10);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}.${i}`}var qa=class{root;speedOverlay;audio;engine;hudTimerEl=null;hudSectionEl=null;hudPosEl=null;hudStandingsEl=null;hudCountdownEl=null;hudToastEl=null;hudTriScoreEl=null;hudBoostFills=[];hudRouteEl=null;routeCue="";toastExpireAt=0;particleRaf=0;onPlayClicked=null;onGarageChanged=null;onStartRaceClicked=null;onBackToTitleClicked=null;onReplayClicked=null;onResumeClicked=null;constructor(e,t,n,i){this.root=e,this.speedOverlay=t,this.audio=n,this.engine=i}standingsSignature="";clearRoot(){this.standingsSignature="",this.particleRaf&&(cancelAnimationFrame(this.particleRaf),this.particleRaf=0),this.root.innerHTML="",this.hudTimerEl=null,this.hudBoostFills=[],this.hudRouteEl=null,this.routeCue="",this.speedOverlay.classList.add("hidden")}getPackAttackLogoSvg(){return`
      <svg class="logo-hero-svg" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PACK ATTACK">
        <!-- Emerald Bottom Accents & Diagonal Slashes -->
        <polygon points="285,228 655,228 625,286 255,286" fill="#00B878" />
        <polygon points="88,228 124,228 96,286 60,286" fill="#F4FF00" />
        <polygon points="140,228 176,228 148,286 112,286" fill="#F4FF00" />
        <polygon points="192,228 228,228 200,286 164,286" fill="#F4FF00" />
        <!-- Dominant Angular Electric Yellow Lightning Block -->
        <polygon points="68,18 762,18 726,112 798,112 742,232 22,232" fill="#F4FF00" />
        <!-- Corner Technical Framing Ticks -->
        <polyline points="8,42 8,8 42,8" fill="none" stroke="#F4FF00" stroke-width="4" />
        <polyline points="818,8 852,8 852,42" fill="none" stroke="#F4FF00" stroke-width="4" />
        <polyline points="8,258 8,292 42,292" fill="none" stroke="#00B878" stroke-width="4" />
        <polyline points="818,292 852,292 852,258" fill="none" stroke="#00B878" stroke-width="4" />
        <!-- Heavy Italic Impact Typography -->
        <text x="96" y="118" fill="#101010" font-family="PackDisplay, sans-serif" font-size="108" font-style="italic" font-weight="900" letter-spacing="2">PACK</text>
        <text x="64" y="214" fill="#101010" font-family="PackDisplay, sans-serif" font-size="108" font-style="italic" font-weight="900" letter-spacing="1">ATTACK</text>
        <text x="706" y="168" fill="#101010" font-family="PackBold, sans-serif" font-size="32" font-weight="700">\xAE</text>
      </svg>
    `}showTitleScreen(){this.clearRoot();let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
      <canvas class="title-particles" id="title-particles"></canvas>
      <div class="title-topbar">
        <div class="brand-kicker">
          <div class="emerald-slashes"><span></span><span></span><span></span></div>
          <span>PACK ATTACK\xAE // CITEO GAME UNIVERSE</span>
        </div>
        <div class="brand-kicker">
          <span style="color:#F4FF00;">AR\xC8NE 01 : TRI OR DIE</span>
          <span>+</span>
        </div>
      </div>

      <div class="title-center">
        ${this.getPackAttackLogoSvg()}
        <div class="title-tagline">COMP\xC9TITION D\u2019OBSTACLES INDUSTRIELLE \xB7 6 FACTIONS \xB7 12 PARTICIPANTS</div>
        <button class="cta-primary" id="btn-play">JOUER <span>&rsaquo;</span></button>
        <div class="title-secondary-nav">
          <button class="nav-link-btn" id="btn-options">OPTIONS</button>
          <button class="nav-link-btn" id="btn-records">CLASSEMENT</button>
          <button class="nav-link-btn" id="btn-help">AIDE</button>
        </div>
      </div>

      <div class="title-footer">
        <span>CITEO \xB7 LES 3R : R\xC9DUIRE \xB7 R\xC9EMPLOYER \xB7 RECYCLER</span>
        <span>CONTR\xD4LES : FL\xC8CHES / ZQSD / WASD \xB7 ESPACE SAUT \xB7 SHIFT DASH</span>
      </div>
    `,this.root.appendChild(e),this.bindButton("#btn-play",()=>this.onPlayClicked?.()),this.bindButton("#btn-options",()=>this.showOptionsModal(()=>this.showTitleScreen())),this.bindButton("#btn-records",()=>this.showRecordsModal(()=>this.showTitleScreen())),this.bindButton("#btn-help",()=>this.showHelpModal(()=>this.showTitleScreen())),this.startTitleParticles(e.querySelector("#title-particles"))}startTitleParticles(e){let t=e.getContext("2d");if(!t)return;e.width=window.innerWidth||1920,e.height=window.innerHeight||1080;let n=Array.from({length:42},(r,o)=>({x:o*197%100*.01*e.width,y:o*311%100*.01*e.height,vx:(o%2===0?1:-1)*(.2+o%5*.08),vy:-.35-o%4*.12,sz:2+o%3*1.5,col:o%3===0?"#F4FF00":"#00B878"})),i=()=>{t.clearRect(0,0,e.width,e.height);for(let r of n)r.x=(r.x+r.vx+e.width)%e.width,r.y=(r.y+r.vy+e.height)%e.height,t.fillStyle=r.col,t.globalAlpha=.42,t.fillRect(r.x,r.y,r.sz*2.2,r.sz);this.particleRaf=requestAnimationFrame(i)};this.particleRaf=requestAnimationFrame(i)}showGarageScreen(e,t,n){this.clearRoot();let i=tn[e],r=document.createElement("div");r.className="garage-overlay",r.innerHTML=`
      <div class="garage-header">
        <div>
          <span class="panel-tag">S\xC9LECTION D\u2019AVATAR \xB7 24 SKINS OFFICIELS</span>
          <h1 style="margin-top:4px;">CHOISISSEZ VOTRE EMBALLAGE H\xC9ROS</h1>
        </div>
        <div style="font-family:PackMono,monospace;font-size:13px;color:#00B878;">
          AR\xC8NE : TRI OR DIE (12 COMP\xC9TITEURS)
        </div>
      </div>

      <!-- Left Panel: 6 Official Factions -->
      <div class="garage-panel">
        <span class="panel-tag">01 \u2014 LES SIX \xC9QUIPES</span>
        <div class="faction-grid">
          ${tn.map((o,a)=>`
              <button class="faction-card ${a===e?"active":""}" data-fac="${a}">
                <span class="fac-num" style="background:${o.colorHex};color:${a===0||a===3||a===4?"#101010":"#FFFFFF"};">${o.id}</span>
                <div class="fac-meta">
                  <strong>${o.name}</strong>
                  <small>${o.frenchSubtitle}</small>
                </div>
              </button>
            `).join("")}
        </div>
      </div>

      <!-- Center 3D Viewport Hint -->
      <div class="garage-center-hint">
        GLISSEZ LA SOURIS POUR INSPECTER LE MOD\xC8LE 3D \xC0 360\xB0 \xB7 GABARIT ${Math.round(i.heightMeters*100)}%
      </div>

      <!-- Right Panel: 4 Skins + 8 Modular Accessories + CITEO Rule -->
      <div class="garage-panel">
        <span class="panel-tag">02 \u2014 VARIANTES DE SKIN (4/\xC9QUIPE)</span>
        <div class="skin-btn-grid">
          ${i.skinNames.map((o,a)=>`
                <button class="option-chip ${a===t?"active":""}" data-skin="${a}">
                  0${a+1} \xB7 ${o}
                </button>
              `).join("")}
        </div>

        <span class="panel-tag" style="margin-top:6px;">03 \u2014 ACCESSOIRES COSM\xC9TIQUES</span>
        <div class="skin-btn-grid">
          ${$i.map((o,a)=>`
              <button class="option-chip ${a===n?"active":""}" data-acc="${a}">
                ${o.label}
              </button>
            `).join("")}
        </div>

        <div class="citeo-box">
          <strong>GESTE RESPONSABLE CITEO \u2014 ${i.name}</strong>
          <div>${i.behaviorRule}</div>
          <div style="margin-top:5px;color:#EBECE6;opacity:0.9;">
            Portique optimal en course :
            <b style="color:#F4FF00;">${i.optimalPortal==="BAC_JAUNE"?"PORTIQUE BAC JAUNE":"PORTIQUE R\xC9EMPLOI & CONSIGNE"}</b>
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <button class="nav-link-btn" id="btn-garage-back">&lsaquo; RETOUR ACCUEIL</button>
        <button class="cta-primary" id="btn-start-race">LANCER TRI OR DIE &rsaquo;</button>
      </div>
    `,this.root.appendChild(r),r.querySelectorAll("[data-fac]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.fac);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(a,t,n),this.showGarageScreen(a,t,n)})}),r.querySelectorAll("[data-skin]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.skin);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,a,n),this.showGarageScreen(e,a,n)})}),r.querySelectorAll("[data-acc]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.acc);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,t,a),this.showGarageScreen(e,t,a)})}),this.bindButton("#btn-garage-back",()=>this.onBackToTitleClicked?.()),this.bindButton("#btn-start-race",()=>this.onStartRaceClicked?.())}showGameplayHUD(e){this.clearRoot();let t=document.createElement("div");t.className="hud-root",t.innerHTML=`
      <div>
        <div class="hud-top-row">
          <div class="hud-mode-box">
            <div class="round-lbl" id="hud-section-lbl">+ SEC 01 / 09 \xB7 GRILLE DE D\xC9PART</div>
            <div class="arena-lbl">TRI OR DIE</div>
          </div>

          <div class="hud-timer-box" id="hud-timer">00:00.0</div>

          <div class="hud-right-group">
            <div class="hud-pos-badge" id="hud-pos">01 / 12</div>
            <div class="hud-home-badge">
              <div style="font-size:10px;opacity:0.78;">AVANTAGE TERRAIN</div>
              <div style="display:flex;align-items:center;gap:5px;">
                <span>THE RECYCLERS</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#101010" stroke-width="2.6"><polygon points="12,3 21,19 3,19"/></svg>
              </div>
            </div>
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
        <div class="hud-player-card" style="background:${e.colorHex};color:${e.index===0||e.index===3||e.index===4?"#101010":"#FFFFFF"};">
          <div class="pc-top">PLAYER_01 \xB7 <span id="hud-tri-score">TRI : 0 PTS</span></div>
          <div class="pc-fac">${e.id} \xB7 ${e.name}</div>
        </div>

        <div class="hud-boost-cluster">
          <div class="boost-header">
            <span>BOOST 3R</span>
            <span style="color:#F4FF00;display:inline-flex;align-items:center;gap:4px;">[MAJ] DASH <svg width="11" height="13" viewBox="0 0 16 20" fill="#F4FF00"><polygon points="10,0 1,11 8,11 5,20 15,8 8,8"/></svg></span>
          </div>
          <div class="boost-segments">
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
          </div>
        </div>
      </div>
    `,this.root.appendChild(t),this.hudTimerEl=t.querySelector("#hud-timer"),this.hudSectionEl=t.querySelector("#hud-section-lbl"),this.hudPosEl=t.querySelector("#hud-pos"),this.hudStandingsEl=t.querySelector("#hud-standings"),this.hudCountdownEl=t.querySelector("#hud-countdown"),this.hudToastEl=t.querySelector("#hud-toast"),this.hudTriScoreEl=t.querySelector("#hud-tri-score"),this.hudBoostFills=Array.from(t.querySelectorAll(".boost-seg-fill")),this.hudRouteEl=t.querySelector("#hud-route")}showToast(e,t="",n=!1,i=2.4){if(!this.hudToastEl)return;let r=this.hudToastEl.querySelector("#hud-toast-main"),o=this.hudToastEl.querySelector("#hud-toast-sub");r&&(r.textContent=e),o&&(o.textContent=t),this.hudToastEl.classList.toggle("warn",n),this.hudToastEl.classList.remove("hidden"),this.toastExpireAt=performance.now()+i*1e3}updateHUD(e,t,n,i){if(this.hudTimerEl&&(this.hudTimerEl.textContent=Ya(n)),this.hudPosEl&&(this.hudPosEl.textContent=`${String(t.liveRank).padStart(2,"0")} / ${e.length}`),this.hudTriScoreEl&&(this.hudTriScoreEl.textContent=`TRI : ${t.triScore} PTS`),this.hudSectionEl){let f=Wh[0];for(let p of Wh)if(t.z<=p.zStart&&t.z>=p.zEnd){f=p;break}this.hudSectionEl.textContent=`+ SEC 0${f.id} / 09 \xB7 ${f.name}`}this.hudCountdownEl&&(i?(this.hudCountdownEl.textContent=i,this.hudCountdownEl.classList.remove("hidden")):this.hudCountdownEl.classList.add("hidden")),this.hudToastEl&&!this.hudToastEl.classList.contains("hidden")&&performance.now()>this.toastExpireAt&&this.hudToastEl.classList.add("hidden");let r=t.z<-130&&t.z>-232||t.z<-270&&t.z>-407||t.z<-947&&t.z>-1050||t.z<-1146&&t.z>-1248;this.hudToastEl?.classList.toggle("is-route-toast",r);let o=nn.find(f=>f.kind===t.faction.optimalPortal&&t.z>f.z+1.8&&t.z<=f.z+58),a=t.z<-1146&&t.z>-1190,c=o?.id??(a?"shortcut":"");this.hudRouteEl&&this.routeCue!==c&&(this.routeCue=c,this.hudRouteEl.classList.toggle("hidden",c===""),this.hudRouteEl.classList.toggle("reuse",o?.kind==="REEMPLOI"),this.hudRouteEl.textContent=o?o.x<0?`\u2190 ${o.label} \xB7 SUPER BOOST`:`SUPER BOOST \xB7 ${o.label} \u2192`:"\u2191 RACCOURCI CENTRAL \xB7 SAUTER");for(let f=0;f<this.hudBoostFills.length;f++){let p=Math.max(0,Math.min(1,t.boostEnergy-f));this.hudBoostFills[f].style.width=`${Math.round(p*100)}%`}if(this.hudStandingsEl){let f=[...e].sort((x,m)=>x.liveRank-m.liveRank).slice(0,6),p=f.map(x=>x.index).join(",");p!==this.standingsSignature&&(this.standingsSignature=p,this.hudStandingsEl.innerHTML=f.map(x=>{let m=x.faction.index===0||x.faction.index===3||x.faction.index===4;return`
              <div class="standing-pill ${x.isPlayer?"is-player":""}">
                <span class="sp-fac" style="background:${x.faction.colorHex};color:${m?"#101010":"#FFF"};">
                  #${x.liveRank} \xB7 ${x.faction.id}
                </span>
                <span class="sp-name">${x.isPlayer?"VOUS":x.callsign}</span>
              </div>
            `}).join(""))}let l=Math.hypot(t.vx,t.vz),h=t.dashTimer>0||t.boostTimer>0,u=Math.max(0,Math.min(1,(l-15)/11)),d=t.finished?0:Math.max(h?.47:0,u*.64,t.draftStrength*.22);this.speedOverlay.classList.remove("hidden"),this.speedOverlay.classList.toggle("boosting",h),this.speedOverlay.classList.toggle("active",d>0),this.speedOverlay.style.opacity=String(d)}showResultsScreen(e,t){this.savePlayerRecord(t),this.clearRoot();let n=[...e].sort((o,a)=>o.liveRank-a.liveRank),i=t.liveRank===1?"er":"e",r=document.createElement("div");r.className="modal-backdrop",r.innerHTML=`
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <span class="panel-tag">R\xC9SULTATS OFFICIELS \xB7 TRI OR DIE</span>
            <h2 style="margin-top:6px;">ARRIV\xC9E : ${t.liveRank}${i} SUR ${e.length}</h2>
          </div>
          <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-label="Troph\xE9e">
            <path d="M18 10H46V26C46 34.5 39.8 41 32 41C24.2 41 18 34.5 18 26V10Z" fill="#F4FF00"/>
            <path d="M18 14H10V23C10 28 13.5 31 18 31" stroke="#F4FF00" stroke-width="4"/>
            <path d="M46 14H54V23C54 28 50.5 31 46 31" stroke="#F4FF00" stroke-width="4"/>
            <rect x="28" y="41" width="8" height="10" fill="#00B878"/>
            <polygon points="18,51 46,51 49,58 15,58" fill="#F4FF00"/>
          </svg>
        </div>

        <div class="results-summary-grid">
          <div class="stat-tile">
            <span>CLASSEMENT COURSE</span>
            <strong style="color:#F4FF00;">#${t.liveRank} / ${e.length}</strong>
          </div>
          <div class="stat-tile">
            <span>CHRONO OFFICIEL</span>
            <strong>${Ya(t.finishTime)}</strong>
          </div>
          <div class="stat-tile">
            <span>SCORE \xC9CO-TRI CITEO</span>
            <strong style="color:#00B878;">${t.triScore} PTS (${t.correctSorts} TRI)</strong>
          </div>
        </div>

        <div class="citeo-box">
          <strong>BILAN CITEO \u2014 ${t.faction.name} (${t.faction.frenchSubtitle})</strong>
          <div>${t.faction.citeoTip}</div>
        </div>

        <table class="results-table">
          <thead>
            <tr>
              <th>RANG</th>
              <th>PARTICIPANT</th>
              <th>\xC9QUIPE / EMBALLAGE</th>
              <th>TEMPS</th>
              <th>POINTS TRI CITEO</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(o=>`
                  <tr class="${o.isPlayer?"is-player-row":""}">
                    <td>#${o.liveRank}</td>
                    <td>${o.isPlayer?"PLAYER_01 (VOUS)":o.callsign}</td>
                    <td><span style="color:${o.faction.colorHex};">&#9632;</span> ${o.faction.id} \xB7 ${o.faction.name}</td>
                    <td style="font-family:PackMono,monospace;">${o.finished?Ya(o.finishTime):"EN COURSE"}</td>
                    <td style="font-family:PackMono,monospace;">${o.triScore} pts</td>
                  </tr>
                `).join("")}
          </tbody>
        </table>

        <div class="btn-row">
          <button class="nav-link-btn" id="btn-res-menu">MENU PRINCIPAL</button>
          <button class="cta-primary" id="btn-res-replay" style="font-size:22px;padding:10px 38px;">REJOUER &rsaquo;</button>
        </div>
      </div>
    `,this.root.appendChild(r),this.bindButton("#btn-res-menu",()=>this.onBackToTitleClicked?.()),this.bindButton("#btn-res-replay",()=>this.onReplayClicked?.())}showPauseModal(){if(this.root.querySelector("#pause-modal"))return;let t=document.createElement("div");t.id="pause-modal",t.className="modal-backdrop",t.innerHTML=`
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
    `}wireAudioAndQualityControls(e){let t=e.querySelector("#opt-master"),n=e.querySelector("#opt-music"),i=e.querySelector("#opt-sfx"),r=e.querySelector("#opt-mute");t?.addEventListener("input",()=>{this.audio.masterVol=Number(t.value)/100,this.audio.syncGains()}),n?.addEventListener("input",()=>{this.audio.musicVol=Number(n.value)/100,this.audio.syncGains()}),i?.addEventListener("input",()=>{this.audio.sfxVol=Number(i.value)/100,this.audio.syncGains()}),r?.addEventListener("click",()=>{this.audio.muted=!this.audio.muted,this.audio.syncGains(),r.classList.toggle("active",this.audio.muted),r.textContent=this.audio.muted?"SON COUP\xC9":"SON ACTIF"}),e.querySelectorAll("[data-qual]").forEach(o=>{o.addEventListener("click",()=>{let a=o.dataset.qual;this.engine.setQuality(a),e.querySelectorAll("[data-qual]").forEach(c=>c.classList.remove("active")),o.classList.add("active")})})}showOptionsModal(e){this.clearRoot();let t=document.createElement("div");t.className="modal-backdrop",t.innerHTML=`
      <div class="modal-card" style="max-width:620px;">
        <span class="panel-tag">PARAM\xC8TRES SYST\xC8ME</span>
        <h2>OPTIONS AUDIO & GRAPHIQUES</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="cta-primary" id="btn-opt-close" style="font-size:20px;padding:10px 34px;">VALIDER</button>
        </div>
      </div>
    `,this.root.appendChild(t),this.wireAudioAndQualityControls(t),this.bindButton("#btn-opt-close",e)}showRecordsModal(e){this.clearRoot();let t=this.loadRecords(),n=document.createElement("div");n.className="modal-backdrop",n.innerHTML=`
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
                          <td style="font-family:PackMono,monospace;">${Ya(i.timeSec)}</td>
                          <td style="color:#00B878;font-family:PackMono,monospace;">${i.triScore} pts</td>
                        </tr>
                      `).join("")}
                </tbody>
              </table>`}
        <div class="btn-row">
          <button class="cta-primary" id="btn-rec-close" style="font-size:20px;padding:10px 34px;">RETOUR</button>
        </div>
      </div>
    `,this.root.appendChild(n),this.bindButton("#btn-rec-close",e)}showHelpModal(e){this.clearRoot();let t=document.createElement("div");t.className="modal-backdrop",t.innerHTML=`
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
    `,this.root.appendChild(t),this.bindButton("#btn-help-close",e)}savePlayerRecord(e){try{let t=this.loadRecords();t.push({date:new Date().toISOString(),factionName:`${e.faction.id} \xB7 ${e.faction.name}`,rank:e.liveRank,timeSec:e.finishTime,triScore:e.triScore}),t.sort((n,i)=>n.timeSec-i.timeSec),localStorage.setItem(ep,JSON.stringify(t.slice(0,8)))}catch{}}loadRecords(){try{let e=localStorage.getItem(ep);return e?JSON.parse(e):[]}catch{return[]}}bindButton(e,t){let n=this.root.querySelector(e);n&&(n.addEventListener("mouseenter",()=>this.audio.playSfx("ui_hover",.45)),n.addEventListener("click",()=>{this.audio.playSfx("ui_click",.8),t()}))}};async function $v(){let s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer"),t=document.getElementById("speed-lines-overlay");e.innerHTML=`
    <div class="title-screen" style="justify-content:center;align-items:center;gap:20px;">
      <div style="font-family:PackDisplay,sans-serif;font-size:52px;color:#F4FF00;letter-spacing:0.05em;">
        PACK ATTACK\xAE
      </div>
      <div id="boot-lbl" style="font-family:PackMono,monospace;font-size:14px;color:#EBECE6;">
        INITIALISATION DE L\u2019AR\xC8NE TRI OR DIE...
      </div>
      <div style="width:360px;height:12px;background:rgba(255,255,255,0.12);transform:skewX(-20deg);overflow:hidden;">
        <div id="boot-bar" style="width:5%;height:100%;background:#00B878;transition:width 0.12s;"></div>
      </div>
    </div>
  `;let n=document.getElementById("boot-lbl"),i=document.getElementById("boot-bar"),r=new Ca(s),o=new wa,a=new Ta,[c]=await Promise.all([a.loadAll((f,p)=>{i&&(i.style.width=`${f}%`),n&&(n.textContent=`CHARGEMENT (${f}%) \xB7 ${p.toUpperCase()}`)}),o.preload(),document.fonts.load("italic 900 32px PackDisplay")]),l=new qa(e,t,o,r),h=new Xa(r,c,o,l,s);window.__PACK_ATTACK__={ready:!0,manager:h,engine:r,getRendererStats:()=>({calls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,geometries:r.renderer.info.memory.geometries,textures:r.renderer.info.memory.textures})};let u=performance.now(),d=f=>{let p=(f-u)*.001;u=f,h.updateFrame(p),requestAnimationFrame(d)};requestAnimationFrame(d)}$v().catch(s=>{console.error("PACK ATTACK: \xE9chec de l\u2019initialisation",s);let e=document.getElementById("boot-lbl"),t=document.getElementById("boot-bar");e&&(e.textContent="INITIALISATION IMPOSSIBLE \xB7 V\xC9RIFIEZ WEBGL 2 ET RECHARGEZ LA PAGE."),t&&t.remove()});})();
