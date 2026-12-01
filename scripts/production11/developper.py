"""Pack the 2D CubeUV and the constant-resolution octahedral roughness slices.
Opaque lossless PNG carries sqrt(linear / 6). Row zero stays texture row zero.
Usage: python developper.py /tmp/sonde"""
import json, sys
from pathlib import Path
from PIL import Image

out = Path(__file__).resolve().parents[2] / 'assets/art/client11'
out.mkdir(exist_ok=True)
for name in ('cube', 'octa'):
    root = Path(sys.argv[1]); spec = json.loads((root/(name+'.json')).read_text())
    data = Image.frombytes('RGBA', (spec['width'], spec['height']), (root/(name+'.rgba')).read_bytes()).convert('RGB')
    assert all(lo < 80 and hi > 70 for lo, hi in data.getextrema()), data.getextrema()
    data.save(out/(name+'.png'), optimize=True)
# Project the diffuse end of the SAME probe onto an order-two basis. Weighted
# least squares includes the Jacobian of the unfolded octahedral directions.
import numpy as np
n=96
uv=np.linspace(-1,1,n)
x,y=np.meshgrid(uv,uv);z=1-np.abs(x)-np.abs(y);back=z<0
x,y=np.where(back,(1-np.abs(y))*np.sign(x),x),np.where(back,(1-np.abs(x))*np.sign(y),y)
r=np.sqrt(x*x+y*y+z*z);x,y,z=x/r,y/r,z/r
A=np.stack([np.ones_like(x),x,y,z,x*y,y*z,z*x,x*x-y*y,3*z*z-1],axis=-1).reshape(-1,9)
w=r.reshape(-1,1)**-1.5
rgb=(np.asarray(data)[-n:].reshape(-1,3)/255.)**2*6
coeff=np.linalg.lstsq(w*A,w*rgb,rcond=None)[0]
terms=['1.','d.x','d.y','d.z','(d.x*d.y)','(d.y*d.z)','(d.z*d.x)','(d.x*d.x-d.y*d.y)','(3.*d.z*d.z-1.)']
glsl=' + '.join('vec3('+','.join('%.7f'%v for v in c)+')*'+term for c,term in zip(coeff,terms))
p=out.parents[2]/'src/core/SkyIrradiance.ts';p.write_text('// Generated from the 10 Showcase PMREM by developper.py.\nexport const skyDiffuse=`vec3 dayDiffuse(vec3 d){return max(vec3(0.),'+glsl+');}`;\n')
print('linear-RGB diffuse fit RMS:',np.sqrt(np.mean((A@coeff-rgb)**2)))
