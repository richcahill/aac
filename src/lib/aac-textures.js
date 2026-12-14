// AAC animated textures: Acoustics, Optics, Thermal, Haptics.
// Standalone: no images, no dependencies. Each texture is drawn by a WebGL fragment shader,
// so it is resolution independent and fills any canvas size (it crops to cover, never stretches).
//
//   import { mountTexture } from './aac-textures.js'
//   const tex = mountTexture(document.querySelector('canvas'), 'thermal')
//   tex.pause(); tex.play(); tex.destroy()
//
// Options: { speed = 1, opacity = 0.8, base, maxDpr = 2, time = 8 }
// opacity fades the texture toward `base` ([r, g, b] in 0..1, defaults to each card's own colour) for a softer look.
// It pauses itself off screen and in hidden tabs, and shows a still frame under prefers-reduced-motion.

const VERT = `attribute vec2 p;uniform float asp;varying vec2 v;
void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);
if(asp>1.)v.y=.5+(v.y-.5)/asp;else v.x=.5+(v.x-.5)*asp;
gl_Position=vec4(p,0.,1.);}`

const COMMON = `
precision highp float;
varying vec2 v;
uniform float t;
uniform vec2 res;
uniform vec3 uBase;
uniform float uOp;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float fbm3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s/.875;}
float grain(){return h12(gl_FragCoord.xy+.5)-.5;}
`

const SHADERS = {
  acoustics: `
// Acoustics: cream paper, soft window shadows with fine horizontal banding, faint panel lines
float slab(vec2 p,vec2 c,vec2 hs,vec2 s){
  vec2 q=abs(p-c)-hs;
  return (1.-smoothstep(-s.x*.6,s.x,q.x))*(1.-smoothstep(-s.y*.6,s.y,q.y));
}
void main(){
  vec2 p=v, u=v*vec2(898.,902.);
  vec2 L=vec2(.3*sin(t*.13+0.0)+.12*sin(t*.31+0.0),.28*cos(t*.11+0.0)+.12*sin(t*.27+0.0))*.035;   // the light source wanders slowly, shadows slide the other way
  float gust=.55+.9*vn(vec2(t*.18,1.7));
  vec2 b=-L+vec2(sin(t*.31)*.036+sin(t*.83+1.)*.014, sin(t*.23+1.)*.016)*gust;  // sway in gusts, like a blind in a breeze
  // warp the slabs so the edges read as soft, smeared light rather than boxes
  vec2 w=p+vec2((fbm3(p*vec2(2.5,7.)+vec2(t*.09,0.))-.5)*.09,(fbm3(p*vec2(5.,3.)+9.)-.5)*.03);
  float S=0.;
  S=max(S,.72*slab(w,vec2(.52,.11)+b,vec2(.17,.075),vec2(.10,.045)));
  S=max(S,.55*slab(w,vec2(.30,.04)+b*.9,vec2(.08,.05),vec2(.08,.05)));
  S=max(S,.62*slab(w,vec2(.99,.10)+b,vec2(.09,.10),vec2(.06,.06)));
  S=max(S,.60*slab(w,vec2(.15,.335)+b*.8,vec2(.22,.06),vec2(.10,.035)));
  S=max(S,.42*slab(w,vec2(.40,.72)+b*.9,vec2(.19,.15),vec2(.12,.08)));
  S=max(S,.30*slab(w,vec2(.66,.63)+b,vec2(.07,.12),vec2(.08,.06)));
  S=max(S,.48*slab(w,vec2(.95,.60)+b*1.1,vec2(.07,.16),vec2(.06,.08)));
  S=max(S,.42*slab(w,vec2(.47,.935)+b,vec2(.27,.02),vec2(.12,.02)));
  S=max(S,.22*slab(w,vec2(.05,.80)+b,vec2(.06,.12),vec2(.08,.1)));
  S*=.7+.55*fbm(p*vec2(1.6,4.)+vec2(t*.05,3.));
  float per=max(3.,4.4*res.y/902.);                             // stripe period in screen pixels, never finer than 3px
  float band=smoothstep(.25,.95,sin(gl_FragCoord.y*6.2832/per+fbm(p*vec2(3.,30.))*2.));   // scan-like banding inside the shade
  S*=1.-.3*band*smoothstep(.08,.4,S);
  vec3 cream=vec3(.957,.946,.913), khaki=vec3(.68,.63,.46);
  vec3 col=mix(cream,khaki,clamp(S,0.,1.));
  // faint panel lines on the paper
  float ln=0., lw=max(.8,.75*902./res.y);                       // keep lines at least ~1 screen pixel wide
  float xs[6];xs[0]=.055;xs[1]=.17;xs[2]=.45;xs[3]=.61;xs[4]=.795;xs[5]=.992;
  for(int i=0;i<6;i++){
    float x=xs[i]*898.+(vn(vec2(float(i)*7.,u.y*.01))-.5)*2.;
    ln=max(ln,exp(-pow((u.x-x)/lw,2.))*(.4+.6*vn(vec2(float(i),u.y*.006))));
  }
  float hl=exp(-pow((u.y-.452*902.)/lw,2.))*step(u.x,.62*898.)*.8;
  ln=max(ln,hl);
  col*=1.-(.11+.12*S)*ln;
  col*=1.+(fbm(u*.08)-.5)*.025;                          // paper tooth
  col+=grain()*.03;
  gl_FragColor=vec4(mix(uBase,col,uOp),1.);
}
`,
  optics: `
// Optics: streaked blue watercolour radiating from the top left corner, granulating paper
void main(){
  vec2 p=v, u=v*vec2(898.,902.);
  vec2 O=vec2(-.75,-.95)+vec2(.3*sin(t*.13+2.1)+.12*sin(t*.31+0.7),.28*cos(t*.11+1.3)+.12*sin(t*.27+3.1))*.25;   // far-off source that wanders, so the strands slowly lean
  vec2 d=p-O; float r=length(d), a=atan(d.y,d.x);
  float flow=t*.12;
  vec2 wp=p+vec2(fbm(p*2.+vec2(0.,t*.06)),fbm(p*2.+5.2+t*.02))*.12;
  a+=.10*(fbm(wp*2.2)-.5);
  float s=fbm(vec2(a*9.,log(r)*1.6-flow));
  float s2=fbm(vec2(a*22.+3.,log(r)*3.-flow*1.4));
  float c=fbm(wp*1.5+vec2(-t*.045,t*.028));
  float D=.46*s+.12*s2+.42*c;
  D+=(1.-smoothstep(.0,.55,length(p-vec2(.02,.03))))*.38; // deep blue pooled in the top left
  D+=smoothstep(.55,1.,p.y)*smoothstep(.2,.9,p.x)*.05;
  float g1=vn(u*.9), g2=vn(u*.3), g3=vn(u*.07);
  D+=((.45*g1+.35*g2+.2*g3)-.5)*.24;       // watercolour granulation
  vec3 w=vec3(.855,.886,.902), l=vec3(.765,.808,.851), m=vec3(.62,.67,.76), k=vec3(.40,.44,.64);
  vec3 col=mix(w,l,smoothstep(.38,.6,D));
  col=mix(col,m,smoothstep(.6,.8,D));
  col=mix(col,k,smoothstep(.8,1.05,D));
  col+=grain()*.035;
  gl_FragColor=vec4(mix(uBase,col,uOp),1.);
}
`,
  thermal: `
// Thermal: water pooled and beaded on warm copper.
// The water is one smooth height field built only from smooth functions (no noise lattice, no
// distance tricks), so its lighting has no creases. Lit like a normal map, from the top left.
const vec2 LD=vec2(-.62,-.78);
vec4 ball(int i){                            // x, y, radius, stretch: a few blobs per puddle
  if(i==0)return vec4(.18,.07,.085,1.3);
  if(i==1)return vec4(.32,.08,.08,1.2);
  if(i==2)return vec4(.06,.34,.11,1.4);
  if(i==3)return vec4(.13,.48,.085,1.3);
  if(i==4)return vec4(.40,.47,.085,.85);
  if(i==5)return vec4(.70,.19,.085,1.1);
  if(i==6)return vec4(.80,.37,.13,.9);
  if(i==7)return vec4(.91,.60,.12,1.1);
  if(i==8)return vec4(.66,.01,.06,2.);
  if(i==9)return vec4(.26,.79,.10,.9);
  if(i==10)return vec4(.40,.92,.13,1.2);
  if(i==11)return vec4(.55,.99,.09,1.3);
  return vec4(1.,.96,.07,1.);
}
float field(vec2 p){                          // 0 at the waterline, rising to 1 in the middle of a pool
  p+=vec2(sin(p.y*5.1+t*.11)+.5*sin(p.y*11.3+p.x*3.1+1.),sin(p.x*4.3-t*.09+2.)+.5*sin(p.x*9.7+p.y*4.3))*.02;
  float F=0.;
  for(int i=0;i<13;i++){
    float fi=float(i);
    vec4 B=ball(i);
    vec2 c=B.xy+vec2(sin(t*.09+fi*2.1),cos(t*.07+fi*1.3))*.05;
    vec2 q=(p-c)/vec2(B.w,1.);
    float k=B.z*B.z*2./(dot(q,q)+1e-5);
    F+=k*k;                                   // sharp falloff keeps neighbouring pools apart
  }
  return 1.-pow(F+1e-6,-.25);
}
vec3 copper(vec2 p){                          // smooth, airbrushed copper
  float m=.5+.25*sin(p.x*2.3+p.y*1.7+1.)+.25*sin(p.x*1.1-p.y*2.9+4.);
  vec3 c=vec3(.80,.62,.44)*(.9+.14*m);
  return c*(1.-.06*smoothstep(.3,1.,p.x)*smoothstep(.6,0.,p.y));
}
vec3 drops(vec2 p,vec3 col,float cell,float dens,float r0,float r1,float sd,float mask){
  vec2 g=p/cell, id0=floor(g);
  float best=9., br=1.; vec2 bq=vec2(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 id=id0+vec2(i,j);
    vec2 rn=h22(id+sd);
    if(h12(id+sd+7.1)>dens)continue;
    vec2 c=(id+.2+.6*rn)*cell;
    float r=mix(r0,r1,pow(h12(id+sd+3.3),2.))*cell;
    r*=.9+.1*sin(t*.2+rn.x*6.28);                              // beads swell and shrink a little
    vec2 q=(p-c)/max(r,1e-4); float dq=length(q);
    if(dq<best){best=dq;bq=q;br=r;}
  }
  float away=max(dot(bq/max(best,1e-4),-LD),0.);
  if(best<1.){
    vec3 N=normalize(vec3(bq,sqrt(1.-best*best)*1.4));
    vec3 w=copper(p-bq*br*.9)*1.07;                              // a bead is a lens: it bends the copper under it
    w=mix(w,vec3(.53,.28,.17),smoothstep(.3,1.,best)*(.15+.6*away)*.75);
    w*=1.+.12*smoothstep(.1,.9,dot(bq,-LD))*(1.-best);           // light gathered on the far side
    float sp=pow(max(dot(reflect(normalize(vec3(-LD,-1.2)),N),vec3(0,0,-1)),0.),24.);
    float a=mask*smoothstep(1.,.72,best);                        // soft edge
    col=mix(col,w,a)+a*sp*.3;
  }else if(best<1.7){
    col*=1.-mask*.14*smoothstep(1.7,1.,best)*away;               // soft contact shadow
  }
  return col;
}
void main(){
  vec2 p=v;
  float e=1.5/res.y;
  float G=field(p);
  vec2 dG=vec2(field(p+vec2(e,0.))-G,field(p+vec2(0.,e))-G)/e;
  vec2 gn=dG/max(length(dG),1e-4);                                 // points into the pool
  const float W=.3;                                                // how far in the edge keeps rising
  float x=clamp(G/W,0.,1.);
  float hgt=x*x*x*(x*(x*6.-15.)+10.);                              // very smooth rise
  vec2 slope=dG*(30.*x*x*(1.-x)*(1.-x)/W)*.016;
  vec3 n=normalize(vec3(-slope,1.));
  vec3 Ld=normalize(vec3(LD,.85));
  float sh=dot(n,Ld)/Ld.z;                                         // 1 on flat water
  float dark=max(dot(gn,LD),0.);
  vec3 dry=copper(p);
  dry*=1.-.16*smoothstep(-.22,0.,G)*dark*(1.-hgt);                 // soft shadow on the copper
  vec3 wet=copper(p+slope*.03)*1.04+.008;                          // the ground shifts under the water
  wet=mix(wet,vec3(.52,.25,.14),clamp((1.-sh)*1.2,0.,.72));        // far slope goes deep and warm
  wet*=1.+max(sh-1.,0.)*.1;                                        // near slope catches a little light
  wet+=pow(max(dot(n,normalize(Ld+vec3(0.,0.,1.))),0.),40.)*.06*hgt*(1.-hgt)*4.; // soft sheen on the slope
  float h=smoothstep(0.,.12,hgt);
  vec3 col=mix(dry,wet,h);
  col=drops(p,col,.16,.22,.2,.33,11.,1.-h);
  col=drops(p,col,.075,.26,.18,.38,23.,1.-h);
  col=drops(p,col,.03,.3,.12,.26,37.,1.-h);
  col+=grain()*.025;
  gl_FragColor=vec4(mix(uBase,col,uOp),1.);
}
`,
  haptics: `
// Haptics: fingertip prints on a white surface. Flat grey pads, soft edges that break into
// dry, fibrous streaks, a few hairline scratches. Prints slowly ease in and out, like breath on glass.
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float cap(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float wn,st,fm;                                   // shared edge noise: wobble, fibre streaks, where fibres show
float cov(float d,float a){                       // a = how firmly it is pressed, 0..1
  d+=(1.-a)*.02+(wn-.5)*.03+(st-.5)*.05*fm;
  return a*(1.-smoothstep(-.016,.02,d));
}
float tap(float ph,float per){                    // pressure eases in and out, never quite gone
  return .68+.32*sin(6.2832*(t/(per*2.2)+ph));
}
void main(){
  vec2 p=v;
  vec2 p0=p;
  p+=(vec2(fbm3(p*2.3+1.+t*.018),fbm3(p*2.3+9.-t*.013))-.5)*.13;          // organic, hand-pressed outlines
  wn=fbm3(p*5.+2.);
  float ang=.8+fbm3(p*1.2+7.)*2.;
  vec2 q=rot(ang)*p;
  st=.6*vn(vec2(q.x*7.,q.y*150.))+.4*vn(vec2(q.x*11.+3.,q.y*310.));
  fm=smoothstep(.42,.62,fbm3(p*3.2+11.+t*.025));
  float S=0.;
  // top left: three pads meeting like a cross
  S=max(S,cov(cap(p,vec2(.345,-.02),vec2(.35,.17),.062),tap(.00,11.)));
  S=max(S,.8*cov(cap(p,vec2(.20,.29),vec2(.35,.25),.072),tap(.12,11.)));
  S=max(S,cov(cap(p,vec2(.345,.31),vec2(.35,.39),.068),tap(.22,11.)));
  // top right pad, and the big palm print with a dry centre
  S=max(S,cov(cap(p,vec2(.63,.065),vec2(1.02,.03),.052),tap(.5,13.)));
  float ring=smin(cap(p,vec2(.60,.22),vec2(.98,.20),.075),cap(p,vec2(.60,.40),vec2(1.,.42),.085),.06);
  ring=smin(ring,cap(p,vec2(.555,.27),vec2(.56,.36),.06),.05);
  ring=smin(ring,cap(p,vec2(.96,.26),vec2(.97,.36),.09),.05);
  float hole=(length((p-vec2(.735,.315))/vec2(.115,.055))-1.)*.055;
  float aR=tap(.65,14.);
  S=max(S,cov(max(ring,-hole-(st-.5)*.05),aR));
  // bottom left: a pad with a smeared tail
  float bl=smin(cap(p,vec2(.385,.60),vec2(.31,.71),.075),cap(p,vec2(.27,.77),vec2(.11,.95),.05),.05);
  S=max(S,cov(bl,tap(.3,12.)));
  S=max(S,.9*cov(cap(p,vec2(.295,.86),vec2(.27,.97),.05),tap(.38,12.)));
  // bottom right: heel of the hand, plus one pad above it
  float br=smin(cap(p,vec2(.50,.81),vec2(1.02,.79),.085),cap(p,vec2(.52,.96),vec2(1.02,.96),.09),.07);
  S=max(S,cov(br,tap(.8,15.)));
  S=max(S,cov(cap(p,vec2(.672,.655),vec2(.68,.73),.058),tap(.87,15.)));
  // hairline scratches wipe thin lines through the prints
  float sc=0.;
  for(int i=0;i<3;i++){
    float fi=float(i);
    vec2 r=rot(.5+fi*1.1)*p0*vec2(22.,1.); r.x+=(vn(vec2(r.y*6.,fi))-.5)*.3;
    float id=floor(r.x), on=step(.9,h12(vec2(id,fi)))*smoothstep(.62,.75,vn(vec2(id*3.,r.y*5.+fi)));
    sc=max(sc,on*(1.-smoothstep(.0,.03,abs(fract(r.x)-.5))));
  }
  S*=1.-.55*sc;
  S*=.86+.2*fbm3(p*2.2+4.);                                       // uneven pressure
  float fr=clamp(S*(1.-S)*4.,0.,1.);
  S=mix(S,step(h12(gl_FragCoord.xy),S),.1*fr);                     // a little spray in the soft edge
  vec3 wht=vec3(.985,.985,.982), gry=vec3(.77,.785,.772);
  vec3 col=mix(wht,gry,clamp(S,0.,1.));
  col+=grain()*.022;
  gl_FragColor=vec4(mix(uBase,col,uOp),1.);
}
`,
}

const BASE = {
  acoustics: [0.929, 0.91, 0.855],
  optics: [0.851, 0.882, 0.902],
  thermal: [0.894, 0.78, 0.643],
  haptics: [0.863, 0.871, 0.863],
}

export const textureNames = Object.keys(SHADERS)

export function mountTexture(canvas, name, { speed = 1, opacity = 0.8, base = BASE[name], maxDpr = 2, time = 8 } = {}) {
  const src = SHADERS[name]
  if (!src) throw new Error(`Unknown texture "${name}". Use one of: ${textureNames.join(', ')}`)
  const gl = canvas.getContext('webgl', { antialias: false })
  if (!gl) return { play() {}, pause() {}, destroy() {}, supported: false }

  const compile = (type, text) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, text)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const prog = gl.createProgram()
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, COMMON + src))
  gl.linkProgram(prog)
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const uT = gl.getUniformLocation(prog, 't')
  const uRes = gl.getUniformLocation(prog, 'res')
  const uAsp = gl.getUniformLocation(prog, 'asp')
  gl.uniform3f(gl.getUniformLocation(prog, 'uBase'), base[0], base[1], base[2])
  gl.uniform1f(gl.getUniformLocation(prog, 'uOp'), opacity)

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let t = time, last = 0, raf = 0, playing = !still, visible = true, dead = false

  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h) }
    const side = Math.max(w, h) // the texture is square and covers the canvas
    gl.uniform1f(uT, t)
    gl.uniform2f(uRes, side, side)
    gl.uniform1f(uAsp, w / h)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  const frame = now => {
    raf = 0
    if (dead) return
    t += Math.min((now - last) / 1000, 0.1) * speed * 1.7
    last = now
    draw()
    kick()
  }
  const kick = () => {
    if (!raf && playing && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(frame) }
  }
  const io = new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; kick() })
  io.observe(canvas)
  const ro = new ResizeObserver(() => draw())
  ro.observe(canvas)
  const onVis = () => kick()
  document.addEventListener('visibilitychange', onVis)
  draw()
  kick()

  return {
    supported: true,
    play() { playing = true; kick() },
    pause() { playing = false },
    destroy() {
      dead = true
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    },
  }
}
