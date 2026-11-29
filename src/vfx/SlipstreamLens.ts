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
      fine: { value: 1 },
    },
    vertexShader:
      "varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform sampler2D plate;uniform vec2 axis;uniform float gain,clock,fine;varying vec2 st;
 void main(){vec2 p=st-axis;vec3 src=texture2D(plate,st).rgb;float edge=smoothstep(.20,.51,max(abs(st.x-.5),abs(st.y-.5)*.84));
 float hero=smoothstep(.09,.23,length((st-vec2(.5,.22))*vec2(1.5,1.)));float g=edge*gain*hero;
 if(g<.006){gl_FragColor=vec4(src,1.);return;}vec2 streak=p*g*.153;vec3 sum=src*2.;float weight=2.;
 for(int i=1;i<=8;i++){if(fine<.5&&i>4)break;float t=float(i)/mix(4.,8.,fine);float w=1.-.6*t;sum+=texture2D(plate,st-streak*t).rgb*w;weight+=w;}
 float phi=atan(p.y,p.x);float seg=floor((phi+3.142)*18.);float seed=fract(sin(seg*71.327)*4375.71);float spoke=1.-smoothstep(.009,.046,abs(fract((phi+3.142)*18.)-.5));float race=fract(length(p)*3.4-clock*(.9+seed*.8)+seed*12.);float dash=smoothstep(.4,.73,race)*(1.-smoothstep(.82,1.,race));
 gl_FragColor=vec4(mix(src,sum/weight,min(1.,g*1.7))+g*spoke*dash*step(.58,seed)*vec3(.43,.40,.30),1.);}`,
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
    this.material.uniforms.fine.value = fluid ? 0 : 1;
    this.material.uniforms.gain.value = this.strength * this.gain;
    this.material.uniforms.clock.value = this.time;
    this.pass.render(renderer);
  }
}
