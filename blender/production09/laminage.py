"""One mipmapped stock atlas. RG = tangent X/Y, B = roughness, A = metal.
Tiles correspond to manufacturing processes, NOT to faction colour. Fields are
periodic, then packed with two wrapped guard pixels for grazing UV footprints."""
from pathlib import Path
import numpy as np
from PIL import Image
R=Path(__file__).resolve().parents[2];out=R/'assets/textures/manufacture09';n=188;Y,X=np.mgrid[:n,:n]/n;rng=np.random.default_rng(9081);atlas=np.empty((384,768,4),np.uint8)
def noise(x=1,y=1):
    fre=np.fft.fftfreq(n);power=np.exp(-((fre[None,:]*x)**2+(fre[:,None]*y)**2)*4);u=np.fft.ifft2(np.fft.fft2(rng.normal(size=(n,n)))*power).real;return u/max(.01,u.std())
for i,(rough,metal) in enumerate([(.39,.10),(.315,.81),(.80,.015),(.85,.005),(.53,.67),(.47,.46),(.78,.015),(.205,.05)]):
    u=noise(1.4,1.4);sw=noise(8,8);grain=noise(2,16);z=u*.15+sw*.12
    if i==0:z=.24*noise(3,3)+.08*u                     # powder orange peel
    if i==1:z=.56*noise(21,1.25)+.07*u                # lengthwise buff
    if i==2:z=.52*np.cos(2*np.pi*(19*Y+6*abs(X-.5)))+.16*u
    if i==3:z=.29*noise(5,1.5)+.18*grain+.14*sw      # short and long kraft fibres
    if i==4:
        # Broad spangle orientation; no glitter or isolated pure mirror flakes.
        seeds=rng.random((65,2));di=np.stack([(((X-a+.5)%1)-.5)**2+(((Y-b+.5)%1)-.5)**2 for a,b in seeds]);tag=di.argmin(0);z=.31*rng.uniform(-1,1,len(seeds))[tag]+.07*u;sw=.68*rng.uniform(-1,1,len(seeds))[tag]+.2*sw
    if i==5:z=.28*noise(2,8)+.11*u
    if i==6:z=.29*u+.24*np.minimum(0,sw+.36)**2
    if i==7:z=.025*sw+.017*grain
    dx=(np.roll(z,-1,1)-np.roll(z,1,1))*.31;dy=(np.roll(z,-1,0)-np.roll(z,1,0))*.31;inv=1/np.sqrt(1+dx**2+dy**2);tile=np.stack((.5-.5*dx*inv,.5+.5*dy*inv,np.clip(rough+sw*.042+z*.027,.14,.93),(.5+.5*np.clip(metal+sw*.008,0,1))),axis=-1);tile=np.pad(tile,((2,2),(2,2),(0,0)),mode='wrap');atlas[(1-i//4)*192:(2-i//4)*192,i%4*192:(i%4+1)*192]=np.rint(tile*255)
Image.fromarray(atlas).save(out/'huit-finissages.png',optimize=True)
