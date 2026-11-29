import * as T from 'three';
import { Jig, P } from './Fabrication';

/** FEFCO-style four upright folds, fluted cut edges, inner kick flaps,
 * overlapping (or sprung) outer flaps. Origin is the contact box centre.
 * Three rigid dies share geometry between freight, sorter jaws and side lines. */
export function stockroom(material:T.Material){
  const templates=[0,1,2].map(k=>{
    const j=new Jig(),kraft=0xc89961,cut=0x9a6e40,glue=0xdcc397,t=.012;
    function flap(a:P,b:P,c:P,d:P,tile:number){if((b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2])<0){[b,d]=[d,b];}const back=(p:P):P=>[p[0],p[1]-t,p[2]];j.quad(a,b,c,d,0xffffff,0,tile);j.quad(back(d),back(c),back(b),back(a),cut);for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])j.quad(p,back(p),back(q),q,glue);}
    const xmax=.497,front=.496,y=-.49,top=k===1?.33:.461;
    j.box(0,y+.018,0,.98,.037,.98,cut,2);
    // The side seam stays visible at the fold, without double-sided materials.
    for(const sign of [-1,1]){
      const z=sign*front,x=sign*xmax;
      j.box(0,(y+top)/2,z-sign*.009,.99,top-y,.017,kraft,2);
      j.box(x-sign*.009,(y+top)/2,0,.017,top-y,.966,kraft,2);
      j.front(0,(top+y)/2,z+sign*.001,.985,top-y,8+k,sign<0?Math.PI:0);
      j.front(x+sign*.001,(top+y)/2,0,.964,top-y,8+(k+1)%3,sign*Math.PI/2);
      // Short dust flaps fold in from the ends first.
      const zz=sign*.23;flap([-.47,top-.012,zz],[.47,top-.012,zz],[.483,top-.013,z],[ -.483,top-.013,z],11);
      if(k===1){ // open return tray: visible liner, bundled cores, cut flute.
        for(let n=0;n<34;n++){const xx=-.47+n*.028;j.box(xx,top-.002,z,.012,.006,.018,cut);}
      }
    }
    if(k===1){
      for(const sx of [-1,1]){const x=sx*.485,tip=sx*.35;
        flap([x,top,-.48],[x,top,.48],[tip,.494,.448],[tip,.494,-.445],11);
      }
      for(const x of [-.21,0,.21])for(const z of [-.10,.11])j.lathe(x,-.30,z,[[.08,0],[.082,.61],[.059,.61],[.059,.56]],0xc19b6c,12,2);
    }else{
      for(const sign of [-1,1]){
        const a=sign*.491,b=sign*(k===0?.009:.022);
        const x0=Math.min(a,b),x1=Math.max(a,b);flap([x0,.48,.485],[x1,.477,.485],[x1,.485,-.487],[x0,.483,-.487],11);
      }
      if(k===0){j.box(0,.488,0,.098,.010,.979,glue);for(const s of [-1,1])j.box(0,.34,s*.499,.098,.29,.007,glue);}
      else for(const x of [-.31,.31]){j.box(x,.494,0,.031,.009,.99,0x40534c);for(const s of [-1,1])j.box(x,-.002,s*.499,.031,.98,.008,0x40534c);}
    }
    // Separate die-cut folded corner protectors on the heavy strapped return;
    // no bulky second box hiding the shipping print or the free flap.
    if(k===2)for(const s of [-1,1])for(const q of [-1,1]){
      j.box(s*.451,.438,q*.49,.09,.104,.014,0xb78c52,2);
      j.box(s*.49,.438,q*.451,.014,.104,.09,0xa97843,2);
      j.box(s*.452,.486,q*.45,.095,.011,.10,0xd0ad74,2);
    }
    // End grain of the double wall and scored hinge catches. These are
    // pieces of the die, not decals hanging in the racer's collision volume.
    for(const side of [-1,1]){const x=side*.486;
      for(let n=0;n<19;n++){const zz=-.454+n*.049; j.quad([x-.011,top+.003,zz],[x+.011,top+.003,zz+.012],[x+.011,top+.003,zz+.026],[x-.011,top+.003,zz+.015],cut,2);}
      j.box(side*.454,(top+y)*.5,.495,.019,top-y-.035,.006,0x996a3c,2);
      if(k===2){j.cast(side*.31,.391,.495,.069,.083,.013,.004,0xb8b9a6,1);}
    }
    return j.finish(material,['Colis scellé','Bac à mandrins','Caisse cerclée'][k]);
  });return (k:number,w:number,h:number,d:number)=>{const mesh=templates[k%3].clone();mesh.scale.set(w,h,d);return mesh;};
}
export type Stockroom=ReturnType<typeof stockroom>;
