import * as T from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
/** Shutter drag on the wings of the image. Sample the actual resolved colour
 * on GPU, after lighting and before the browser HUD. No history ghosts on signs,
 * no camera-depth dependency, no second scene draw or CPU pixel readback. */
export class SlipstreamLens {
  strength = 0;
  time = 0;
  readonly target = new T.Vector2(0.5, 0.54);
  gain = 1.15;
  private size = new T.Vector2();
  private copy: T.FramebufferTexture | null = null;
  private material = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      plate: { value: null },
      axis: { value: this.target },
      gain: { value: 0 },
      clock: { value: 0 },
      fine: { value: 1 }, aspect: { value: 1.78 },
    },
    vertexShader:
      "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform sampler2D plate;uniform vec2 axis;uniform float gain,clock,fine,aspect;varying vec2 st;
// One stationary angular lattice for the fine strokes. Their envelopes travel
// outwards, not the vanishing point. Filter the width in pixels at oblique angles.
float engraving(vec2 p,float seed,float freq,float width){
  float phi=atan(p.y,p.x)/6.283185+.5;
  float lane=phi*freq+seed,cell=floor(lane),rnd=fract(sin(cell*19.771+seed*3.)*1938.41);
  float d=abs(fract(lane)-(.25+.50*rnd));float rad=length(p);
  float time=fract(rad*1.78-clock*(.89+.26*rnd)+rnd*6.43);
  float pulse=smoothstep(.29,.39,time)*(1.-smoothstep(.67,.77,time));
  float w=width*(.50+.5*sin(3.14159*clamp((time-.29)/.48,0.,1.)));
  return (1.-smoothstep(w,w+max(.006,min(.056,fwidth(lane))),d))*pulse*step(.34,rnd);
}
void main(){
  vec2 p=st-axis;float edge=smoothstep(.194,.504,max(abs(st.x-.5),abs(st.y-.5)*.82));
  float hero=smoothstep(.095,.245,length((st-vec2(.5,.22))*vec2(1.62,1.)));
  // Track the *projected* direction through a turn. Preserve the full
  // optical kick at the borders but keep signs, next gate and avatar sharp.
  float lane=smoothstep(.18,.38,max(abs(p.x),abs(p.y)*.63));
  float g=min(1.43,edge*hero*lane*gain);
  if(g<.006){gl_FragColor=vec4(texture2D(plate,st).rgb,1.);return;}
  // Inverse radial mapping: the outer projection genuinely expands, even
  // with zero blur radius. Achromatic and identically zero on the sightline.
  vec2 ray=p*vec2(aspect,1.);float r2=dot(ray,ray);
  vec2 sampleAt=axis+p/(1.+g*(.058+.146*r2));
  vec2 streak=p*g*(.092+.046*clamp(r2,0.,1.));vec3 base=texture2D(plate,sampleAt).rgb,sum=base*2.;float mass=2.;
  for(int i=1;i<=8;i++){if(fine<.5&&i>4)break;float t=float(i)/mix(4.,8.,fine),w=1.-.72*t;sum+=texture2D(plate,sampleAt-streak*t).rgb*w;mass+=w;}
  float flash=engraving(ray,0.,73.,.020),hair=engraving(ray,1.73,45.,.011);
  vec3 colour=mix(base,sum/mass,clamp(g*1.23,0.,.94));
  colour=mix(colour,vec3(.99,.985,.79),min(.58,g*(flash*.54+hair*.27)));
  gl_FragColor=vec4(colour,1.);
}
`,
  });
  private pass = new FullScreenQuad(this.material);
  render(renderer: T.WebGLRenderer, fluid: boolean) {
    if (this.strength * this.gain < 0.014) return;
    renderer.getDrawingBufferSize(this.size);
    const { x: w, y: h } = this.size;
    if (
      !this.copy ||
      this.copy.image.width !== w ||
      this.copy.image.height !== h
    ) {
      this.copy?.dispose();
      this.copy = new T.FramebufferTexture(w, h);
      this.copy.minFilter = this.copy.magFilter = T.LinearFilter;
      this.material.uniforms.plate.value = this.copy;
    }
    renderer.copyFramebufferToTexture(this.copy);
    this.material.uniforms.aspect.value=w/h;
    this.material.uniforms.fine.value = fluid ? 0 : 1;
    this.material.uniforms.gain.value = this.strength * this.gain;
    this.material.uniforms.clock.value = this.time;
    this.pass.render(renderer);
  }
}
