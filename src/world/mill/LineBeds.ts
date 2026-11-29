import * as T from 'three';
import { deckCenterAt, type DeckSegment } from '../../config/courseData';
import { C, Jig, mix, P } from './Fabrication';

/** The physics deck is the envelope tangent to these flights, rollers, die
 * strips or grating. The sub-foot gaps are real geometry, not alpha holes on
 * an opaque slab. Larger openings are precisely the gaps in courseData. */
export function buildLineBed(d:DeckSegment,paint:T.Material,far=false){
  const j=new Jig(),length=d.zStart-d.zEnd,w=d.width,half=w/2;
  const at=(x:number,s:number,h=0):P=>[deckCenterAt(d,d.zStart-s)+x,mix(d.yStart,d.yEnd,s/length)+h,d.zStart-s];
  const quad=(x0:number,x1:number,s0:number,s1:number,h:number,c:number,f=0)=>j.quad(at(x0,s0,h),at(x1,s0,h),at(x1,s1,h),at(x0,s1,h),c,f);
  // Square-edged pressings with a continuous lip and independent gussets.
  function plate(x0:number,x1:number,s0:number,s1:number,h:number,t:number,c:number,f=0){const n=Math.max(1,Math.ceil((s1-s0)/3.3));for(let k=0;k<n;k++){
    const a=mix(s0,s1,k/n),b=mix(s0,s1,(k+1)/n);quad(x0,x1,a,b,h,c,f);
    if(far && t<.42)continue;
    for(const [x,dir] of [[x0,-1],[x1,1]]){const u=dir<0?a:b,v=dir<0?b:a;j.quad(at(x,u,h),at(x,v,h),at(x,v,h-t),at(x,u,h-t),c,f);}if(k===0)j.quad(at(x0,a,h-t),at(x1,a,h-t),at(x1,a,h),at(x0,a,h),c,f);if(k===n-1)j.quad(at(x1,b,h-t),at(x0,b,h-t),at(x0,b,h),at(x1,b,h),c,f);
  }}
  const divider=(d.id.includes('_belt_')||d.id.includes('short'));
  const family=d.id==='s8_belt_aiguillage'?'rubber':d.crossDrive?'cross':d.id.startsWith('s5_table_')||d.id==='s9_belt_pointe'||d.id==='s9_belt_reception'?'rubber':d.section===5&&d.conveyorVelZ&&!d.id.includes('_belt_')?'roller':d.driveKey?'rubber':d.section===6&&d.id.includes('_belt_')?'rubber':d.id.includes('_mail_')?'roller':d.section===8?'chute':d.section===7?'chain':d.section===4?'grate':d.section===3?(d.conveyorVelZ?(d.id.includes('short')?'rubber':'roller'):'table'):d.section===2?(d.conveyorVelX?'cross':'die'):d.section===5?(d.id==='s5_belt_C'?'roller':divider?'rubber':'scale'):d.section===6?(d.conveyorVelX?'cross':d.id.includes('return')?'roller':d.id==='s6_transfer_pit'?'grate':'die'):d.section===9?(d.id.includes('side')?'roller':d.id.includes('short')?'rubber':'dock'):'table';
  // The driven narrow inserts are not a second viaduct above the moving bed.
  const overlay=d.id.includes('_belt_');const depth=overlay?.18:family==='die'?1.45:family==='chute'?1.03:family==='grate'?.90:.71;
  const edge=family==='die'?C.gold:family==='chute'?C.white:family==='dock'?C.blue:C.jade;
  for(const side of [-1,1]){
    const x=side*(half-.10);plate(x-.097,x+.097,0,length,-.029,depth,edge);plate(x-.14,x+.14,0,length,-depth,.11,C.ink);
  }
  if(d.cheekFoot){ // Pressed side cheeks close the accelerating wedge down to
    // the two mail belts. Their top is FLUSH; these are not new guardrails.
    const count=Math.ceil(length/1.7);for(const side of [-1,1])for(let i=0;i<count;i++){
      const a=length*i/count,b=length*(i+1)/count,x=side*(half-.008),
        low=(s:number)=>mix(d.cheekFoot![0]-d.yStart,d.cheekFoot![1]-d.yEnd,s/length);
      const corners=[at(x,a,-.016),at(x,b,-.016),at(x,b,low(b)),at(x,a,low(a))] as [P,P,P,P];
      if(side>0)corners.reverse();j.quad(...corners,i%3===0?C.iron:C.jade,1);
      j.span(at(x,a,-.105),at(x,b,-.105),.042,.079,C.gold);
    }}
  if(!overlay&&!far)for(let s=.38;s<length;s+=3.3)j.span(at(-half+.08,s,-depth+.10),at(half-.08,s,-depth+.10),.22,.28,C.iron);
  if(family==='grate'){
    // Open maintenance grating: flat bearings, cross ties and periodic tread
    // plates. The lower material return can be seen through the entire span.
    const bars=Math.max(5,Math.ceil(w/.24)),pitch=(w-.34)/bars;
    for(let i=0;i<bars;i++){const x=-half+.17+(i+.5)*pitch;plate(x-.044,x+.044,0,length,-.009,.122, i%5===0?0x939c99:0x788887,1);}
    for(let s=.14;s<length;s+=.54)plate(-half+.1,half-.1,s,Math.min(s+.063,length),-.045,.073,C.iron,1);
    if(d.section===6){ // inspection strips interrupt the broad transfer tread
      for(let k=0;k<3;k++){const x=-half+w*(k+.5)/3,pitch=2.6;for(let s=0;s<length-.02;s+=pitch)plate(x-w*.106,x+w*.106,s,Math.min(s+pitch-.07,length),.013,.12,k===1?0x92a2a0:0x6d8381,0);}
    }
    for(let s=1.6;s<length-.2;s+=4.3)plate(-half+.12,half-.12,s,s+.18,.004,.06,edge);
  }else if(family==='roller'||family==='cross'){
    if(family==='roller'){
      const count=Math.ceil(length/.42),pitch=length/count,r=pitch*.466;
      for(let i=0;i<count;i++){const s=(i+.5)*pitch;j.rod(at(-half+.12,s,-r),at(half-.12,s,-r),r,i%8===0?C.iron:0xb4c3c6,r,far?6:12,1);
        if(!far&&i%5===0)for(const side of [-1,1])j.rod(at(side*(half-.38),s,-r),at(side*(half-.16),s,-r),r+.003,C.tyre,r+.003,12,2);}
      if(!far){for(let i=1;i<count;i+=7){const s=(i+.5)*pitch;for(const side of [-1,1]){
        const p=at(side*(half-.072),s,-r);j.box(p[0],p[1]-.037,p[2],.164,r*1.56,.34,C.jade);j.rod(at(side*(half-.15),s,-r),at(side*(half+.017),s,-r),r*.61,C.iron,r*.61,12,1);j.rod(at(side*(half+.015),s,-r),at(side*(half+.035),s,-r),r*.31,C.zinc,r*.31,6,1);}}}
    }else{
      const count=Math.ceil(w/.48),pitch=(w-.30)/count,r=pitch*.46,rows=Math.ceil(length/3.2);
      for(let i=0;i<count;i++)for(let k=0;k<rows;k++){const x=-half+.15+(i+.5)*pitch;j.rod(at(x,k*length/rows+.04,-r),at(x,(k+1)*length/rows-.04,-r),r,k%3===1?C.iron:0xb4c3c6,r,far?6:12,1);}
    }
  }else if(family==='rubber'){
    // Return belt, vulcanised splices and recessed flange. The animated top
    // is supplied by the single shared scrolling tread material.
    plate(-half+.13,half-.13,0,length,-.045,.12,C.tyre,2);
    if(!overlay)plate(-half+.18,half-.18,.12,length-.12,-depth+.14,.08,C.tyre,2);
  }else if(family==='chain'){
    const n=Math.ceil(length/1.45),p=length/n;
    for(let i=0;i<n;i++){
      const a=i*p,b=(i+1)*p;plate(-half+.30,half-.3,a+.021,b-.022,-.012,.18,i%9===0?C.cream:0x68797b);plate(-half+.3,half-.3,b-.13,b-.035,.015,.055,C.zinc,1);
      for(const side of [-1,1]){const x=side*(half-.25);plate(x-.15,x+.15,a,b,-.009,.26,C.ink);if(i%3!==0)plate(x-.12,x+.12,a+.16,b-.16,.014,.08,C.gold);}
    }
  }else if(family==='chute'){
    const n=Math.ceil(length/3.8);for(let i=0;i<n;i++){
      const a=i*length/n,b=(i+1)*length/n;plate(-half+.12,half-.12,a+.014,b-.013,-.005,.26, d.id.includes('dispatch')||d.id==='s8_runoff'?(i%4===0?0x859695:0x92a09b):i%4===0?0xaebcc2:0xc2ccce,0);
      // Replaceable edge runners: wear insert cleats, not a reflective sheet.
      if(!far)for(const side of [-1,1]){const x=side*(half-.44);quad(x-.115,x+.115,a+.15,b-.16,.006,0x9ba8a4,4);if(i%2===0)quad(x-.073,x+.073,a+.26,a+.40,.009,C.iron,5);}
      // Stamped glide channels, flush rivet lines, cross-lapped expansion seams.
      for(const x of [-w*.24,0,w*.24])quad(x-.032,x+.032,a+.12,b-.12,.005,0x738b8c,1);
      if(i%3===0)for(const side of [-1,1])quad(side*w*.38-.09,side*w*.38+.09,a+.26,b-.26,.01,C.jade);
      for(const side of [-1,1]){if(side<0?!d.hasLeftRail:!d.hasRightRail)continue;const x=side*(half+.012),out=x+side*.51;
        const pts=[at(x,a,-.06),at(out,a,.72),at(out,b,.72),at(x,b,-.06)] as [P,P,P,P];if(side<0)pts.reverse();j.quad(...pts,i%3===0?C.gold:C.cream);}
    }
  }else{
    const die=family==='die',dock=family==='dock',scale=family==='scale';
    const n=Math.ceil(length/(die?2.9:dock?4.2:5.1)),tracks=die?4:scale?5:3,p=(w-.32)/tracks;
    for(let i=0;i<n;i++)for(let k=0;k<tracks;k++){
      const a=i*length/n,b=(i+1)*length/n,x0=-half+.16+k*p,x1=x0+p-.055;
      const coat=die?([0x617374,0x718282,0x81908b][(k+i%2)%3]):dock?([0x627472,0x87918a,0x697a7b][k%3]):scale?(k===2?0x536c6a:i%3===0?0x91a09a:0x85938d):0x798c8a;
      plate(x0,x1,a+.034,b-.033,-.002,die?.39:.16,coat,die?5:scale?1:dock?6:0);
      if(dock||scale){ // Recessed shadow, then a rubbed satin lip on the joint.
        quad(x0+.065,x1-.065,b-.12,b-.046,.002,0x425657,2);quad(x0+.10,x1-.10,a+.046,a+.098,.004,0x9da9a6,1);
        if(!far && i%3===1){const side=k===0?.23:.74,xx=x0+p*side;for(let a0=0;a0<3;a0++)quad(xx+a0*.069,xx+a0*.069+.027,a+.38,b-.61-a0*.22,.005,0x76847e,1);}}
      if(die){
        for(const x of [x0+.21,x1-.21]){quad(x-.033,x+.033,a+.24,b-.24,.005,C.iron);if(!far&&i%2===0)j.rod(at(x,a+.27,.007),at(x,a+.27,.019),.064,C.ink,.064,6);}
      }else if(scale){
        // Removable load-cell covers, countersunk corners and numbered datum strips.
        const x=x0+p*.5;for(const sx of [-1,1]){const xx=x+sx*p*.39;if(!far)for(const ss of [a+.22,b-.22])j.rod(at(xx,ss,.004),at(xx,ss,.012),.053,C.iron,.053,6);}
        if(k!==2){quad(x-.17,x+.17,a+.20,a+.30,.007,C.zinc);quad(x-.09,x+.09,b-.76,b-.48,.008,C.jade);}
      }else if((k===0||k===tracks-1)&&i%2===0){quad(x0+.23,x0+.36,a+.18,b-.22,.005,dock?C.cream:C.gold);}
    }
  }
  // Local ink belongs on the running stock, not a floating billboard. Leave
  // clear the inspected gate markings and central belt overlay.
  if(!['roller','grate','rubber','cross'].includes(family)&&!d.id.includes('gates')){
    for(let s=4;s<length-1.8;s+=8.8){for(const x of (family==='scale'?[-w*.30,w*.30]:[0])){const width=Math.min(3.2,w*.52);for(const h of [-1,1]){const a=at(x,s+1.2,.024),b=at(x+h*width*.5,s,.024),c=at(x+h*width*.5,s+.47,.024),e=at(x,s+1.68,.024);if(h>0)j.quad(a,b,c,e,family==='chute'?C.jade:C.gold);else j.quad(e,c,b,a,family==='chute'?C.jade:C.gold);}}}
  }
  const mesh=j.finish(paint,'Lit '+family+' • '+d.id,true);return {mesh,driven:family==='rubber'};
}

/** Fine EPDM herringbone and a yellow timing tab. Real linear velocity, not
 * the old roller print passing through a second set of physical rollers. */
export function beltStock(){const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const c=canvas.getContext('2d')!;
  c.fillStyle='#303c3c';c.fillRect(0,0,256,256);for(let k=-96;k<290;k+=9){c.beginPath();c.moveTo(0,k);c.lineTo(128,k+23);c.lineTo(256,k);c.lineWidth=2;c.strokeStyle='#485253';c.stroke();}
  for(const k of [-1,1]){c.beginPath();c.moveTo(128,143);c.lineTo(128+k*67,109);c.lineTo(128+k*67,123);c.lineTo(128,157);c.closePath();c.fillStyle='#75847a';c.fill();}
  // Diagonal scarf joint with staggered belt staples. Muted at a distance.
  for(let q=0;q<24;q++){const xx=q*11,yy=180-q*1.55;c.fillStyle='#202d2b';c.fillRect(xx,yy,11,3);if(q%2===0){c.fillStyle='#72827c';c.fillRect(xx+2,yy-2,3,7);}}
  c.fillStyle='#697575';c.fillRect(0,250,256,2);c.fillStyle='#e9c245';c.fillRect(4,6,5,47);c.fillRect(247,6,5,47);const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t;}
