/* Werkzeug für die kleinen Welten auf den Drehscheiben (modelle.js).
   Eine Welt ist ein einziges Netz mit eigenem Licht. Schatten und dunkle Ecken werden
   beim Bauen einmal ausgerechnet und in die Punkte geschrieben, danach kostet es nichts mehr. */
import * as T from "./vendor/three/three.module.min.js";
import { bogenLoch, tief } from "./bauteile.js";
import { drechsel, rohr } from "./feinformen.js";

const PI = Math.PI, W = PI / 2;
export const R = .335;
export const ART = { matt: 0, wasser: 1, metall: 2, licht: 3, erde: 4, mauer: 5, kiswa: 6, stoff: 7, marmor: 8, fenster: 9, blatt: 10, seite: 11, holz: 12, schreiben: 13, zeile: 14, glasur: 15, lampenglas: 16, perle: 17 };
const ZEIT = { value: 6 };

/* ---------- Oberfläche und Licht ---------- */
const PUNKTE = `
attribute vec3 farbe; attribute vec4 eig; varying vec3 vF, vN, vNv, vP, vB; varying vec4 vE; varying vec2 vU; uniform float zeit;
void main(){ vec3 p=position; float a=eig.x; vF=farbe; vE=eig; vU=uv; vP=position; vN=normal;
  if(a>6.5&&a<7.5){ float f=1.-uv.y; p+=normal*(sin(uv.x*6.+zeit*2.1+eig.w*6.)*.6+sin(uv.x*11.-zeit*2.7+uv.y*5.)*.35)*.013*f; }
  if(a>9.5&&a<10.5) p.xz+=vec2(sin(zeit*1.4+p.x*22.+eig.w*6.),cos(zeit*1.1+p.z*19.))*.013*max(p.y,0.);
  vec4 mv=modelViewMatrix*vec4(p,1.); vNv=normalMatrix*normal; vB=-mv.xyz; gl_Position=projectionMatrix*mv; }`;
const FLAECHE = `
varying vec3 vF, vN, vNv, vP, vB; varying vec4 vE; varying vec2 vU;
uniform float zeit, kraft, schnitt, seite; uniform vec3 sonne, sonneV, sonneF, himmelF, bodenF;
float h1(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ra(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
float stern(vec2 p,float r){ vec2 q=abs(p); return min(max(q.x,q.y),(q.x+q.y)*.7071)-r; }
void main(){
  if((vP.y-schnitt)*seite>0.) discard;
  vec3 n=normalize(vN), nv=normalize(vNv), b=normalize(vB), c=vF, zu=vec3(0.); if(!gl_FrontFacing){ n=-n; nv=-nv; }
  float a=floor(vE.x+.5), glanz=0., hart=30., o=vE.y, durch=0.; vec3 f16=vec3(0.);
  if(a==1.){
    vec2 q=vP.xz*34.; float t=zeit*.8, w1=ra(vec3(q+vec2(t,t*.6),t*.5)), w2=ra(vec3(q*2.1-vec2(t*.9,-t*.4),t*.7));
    vec2 d=vec2(w1-.5,w2-.5); nv=normalize(nv+vec3(d.x*.55,d.y*.25,d.y*.3)); n=normalize(n+vec3(d.x,0.,d.y)*.5);
    float tiefe=clamp(vE.w,0.,1.), saum=smoothstep(.2,.02,tiefe+.09*sin(zeit*1.3+w1*5.)*.6); c=mix(vec3(.2,.55,.52),c,smoothstep(0.,.6,tiefe)); c*=.8+.4*w1; c=mix(c,vec3(.9,.97,.95),saum*.75);
    zu+=himmelF*pow(1.-max(dot(nv,b),0.),3.)*.5; glanz=1.6; hart=70.; }
  else if(a==2.){ float s=reflect(-b,nv).y; c*=.6+.75*smoothstep(-.4,.8,s); zu+=c*smoothstep(.55,.95,s)*.6; glanz=1.7; hart=34.; }
  else if(a==4.){ float r=ra(vP*70.)*.45+ra(vP*170.)*.35+ra(vP*24.)*.4; c*=.66+.58*r; float steil=smoothstep(.75,.45,n.y); c*=1.-steil*.22*smoothstep(.2,.8,.5+.5*sin(vP.y*230.+ra(vP*26.)*9.)); }
  else if(a==5.){ float u=abs(n.x)>abs(n.z)?vP.z:vP.x, y=vP.y/.016, z=floor(y), x=u/.034+mod(z,2.)*.5; if(abs(n.y)<.6){ vec2 f=abs(fract(vec2(x,y))-.5); float fuge=max(smoothstep(.45,.49,f.x),smoothstep(.4,.48,f.y)); c*=(.88+.2*h1(vec3(floor(x),z,1.)))*(1.-.24*fuge); } c*=.86+.26*ra(vP*120.); }
  else if(a==6.){
    vec2 q=vU*vec2(14.,16.); float w=abs(fract(q.y+abs(fract(q.x)-.5)*1.4)-.5); c*=.75+.7*smoothstep(.2,.3,w)*smoothstep(.45,.35,w); float falte=.5+.5*sin(vU.x*46.+sin(vU.y*3.)*.6); c*=.8+.35*falte;
    float v=(vU.y-.66)/.12; if(v>0.&&v<1.){ vec2 g=vec2(vU.x*7.,v); vec2 m=vec2(fract(g.x)-.5,(v-.5)*.86); float s=abs(stern(m,.24))-.035, k=abs(stern(m,.1))-.03; float ran=min(min(v,1.-v)-.0,1.); float gold=step(s,0.)+step(k,0.)+step(ran,.11)+step(abs(abs(fract(g.x)-.5)-.5),.03)*step(.2,v)*step(v,.8); c=mix(vec3(.05,.045,.04),vec3(.95,.62,.2),clamp(gold,0.,1.)); glanz=gold*.7; }
    float v2=(vU.y-.57)/.045; if(v2>0.&&v2<1.){ float g=fract(vU.x*9.); float gold=step(abs(g-.5),.3)*step(abs(abs(v2-.5)-.28),.12); c=mix(c,vec3(.9,.6,.22),gold); } hart=22.; }
  else if(a==7.){ c*=.93+.1*sin(vU.x*240.)*sin(vU.y*240.); durch=.45; }
  else if(a==8.){ float v=ra(vP*26.+ra(vP*9.)*3.); c*=.93+.09*ra(vP*60.); c=mix(c,c*vec3(.82,.8,.78),smoothstep(.07,0.,abs(v-.5))*.6); glanz=.5; hart=50.; zu+=himmelF*pow(1.-max(dot(nv,b),0.),4.)*.14; }
  else if(a==10.){ c*=.72+.5*ra(vP*90.+vE.w*9.); durch=.35; }
  else if(a==11.){
    vec2 d=min(vU,1.-vU)*vec2(1.,1.25); float r=min(d.x,d.y); vec3 blatt=c; c=mix(c,vec3(.86,.55,.16),step(.045,r)*step(r,.062)); if(r>.062&&r<.115){ float l=d.x<d.y?vU.y*18.:vU.x*14.; vec2 m=vec2(fract(l)-.5,(r-.0885)/.053); c=mix(vec3(.08,.3,.34),vec3(.92,.62,.2),step(stern(m,.26),0.)); } if(r>.115&&r<.127) c=vec3(.86,.55,.16);
    if(r>.15){ float z=(vU.y-.15)/.7*9., s=fract(z)-.5, x=vU.x*60.+floor(z)*17.; float strich=step(abs(s+.16*(ra(vec3(x*.8,floor(z),2.))-.5)),.09+.1*ra(vec3(x,floor(z),4.)))*step(.3,ra(vec3(x*.55,floor(z),7.))); c=mix(c,vec3(.12,.07,.05),strich*.85); } c*=.96+.06*ra(vP*80.); durch=.15; }
  else if(a==12.){ c*=.74+.45*ra(vP*vec3(28.,210.,210.)+vE.w*7.); glanz=.18; hart=24.; }
  else if(a==13.||a==14.){ float x=vU.x*vE.w, s=(vU.y-.5)*2.; if(a==13.&&fract(zeit/11.)<fract(vE.w)*.62+.05+vU.x*.1&&kraft<.5) discard; x=vU.x*46.+floor(vE.w*40.)*9.; if(abs(s+1.1*(ra(vec3(x*.5,vE.w*31.,1.))-.5))>.28+.4*ra(vec3(x,vE.w*17.,3.))||ra(vec3(x*.36,vE.w*23.,5.))<.27) discard; }
  else if(a==15.){ vec2 z=vec2(floor(vE.w),fract(vE.w)*100.), q=vU*z, m=fract(q)-.5; float d=stern(m,.33), k=stern(m,.13), e=stern(abs(m)-.5,.1), w=.035; vec3 creme=vec3(.93,.85,.68), gold=vec3(.95,.62,.17), tief=c*.55;
    c=mix(c,tief,step(.5,fract((m.x+m.y)*6.))*.18); c=mix(c,creme,step(d,0.)); c=mix(c,gold,step(abs(d),w)); c=mix(c,tief,step(k,0.)); c=mix(c,gold,step(abs(k),w*.7)); c=mix(c,gold,step(e,0.)); c=mix(c,vec3(.6,.14,.08),step(e,-.045)); c*=.93+.1*ra(vP*70.); glanz=.8; hart=60.; zu+=himmelF*pow(1.-max(dot(nv,b),0.),3.)*.25; }
  else if(a==16.){ vec2 q=vU*vec2(8.,3.), m=fract(q)-.5; float d=stern(m,.36), k=stern(m,.16); vec3 glas=c; float innen=.6+.4*max(dot(nv,b),0.), an=.16+1.25*kraft; vec3 hellF=mix(glas,vec3(1.,.93,.7),.45*kraft); f16=mix(hellF*an*innen, vec3(1.,.9,.6)*an*innen, step(k,0.)); float rahmen=max(step(abs(d),.05),step(abs(k),.03)); c=vec3(.75,.47,.14); glanz=rahmen; if(rahmen<.5){ zu+=f16; c=glas*.12; } }
  else if(a==17.){ float w=ra(vP*30.+ra(vP*14.)*4.); c=mix(c*.6,mix(c,vec3(1.),.35),smoothstep(.35,.75,w)); zu+=c*pow(1.-abs(dot(nv,b)),2.)*.7+c*.12; glanz=2.2; hart=90.; }
  float d=dot(n,sonne), s=max(mix(d,abs(d)*.8+.2,durch),0.)*vE.z; vec3 l=mix(bodenF,himmelF,n.y*.5+.5)*o+sonneF*s, f=c*l+zu*o;
  f+=glanz*pow(max(dot(nv,normalize(normalize(sonneV)+b)),0.),hart)*sonneF*(.25+.75*vE.z)*(a==2.||a==6.?c*1.4:vec3(.6));
  if(a==3.){ float w=.88+.12*sin(zeit*(3.+vE.w*2.)+vE.w*20.)*sin(zeit*7.3+vE.w*9.); f=c*w*(1.1+.5*kraft); }
  if(a==9.){ float w=fract(zeit/10.), an=max(smoothstep(vE.w*.62,vE.w*.62+.05,w)*(1.-smoothstep(.9,.99,w)),kraft); f=mix(vec3(.05,.03,.02),c*1.25,an); }
  if(schnitt<50.) f+=vec3(1.,.72,.25)*exp(-abs(vP.y-schnitt)*70.)*1.6;
  gl_FragColor=vec4(f,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const urform = new T.ShaderMaterial({ vertexShader: PUNKTE, fragmentShader: FLAECHE, side: T.DoubleSide, uniforms: { zeit: ZEIT, kraft: { value: 0 }, schnitt: { value: 99 }, seite: { value: 1 }, sonne: { value: null }, sonneV: { value: null }, sonneF: { value: null }, himmelF: { value: null }, bodenF: { value: null } } });
export const TAGLICHT = { sonne: [-.55, .75, .6], sonneF: "#ffe6bd", stark: 2.05, himmel: "#d6dfe4", boden: "#b28a64", hell: 1.02 };
export const ABENDLICHT = { sonne: [-.85, .42, .42], sonneF: "#ffb06a", stark: 2.15, himmel: "#bfb3cc", boden: "#a06e55", hell: 1.05 };
export const NACHTLICHT = { sonne: [-.5, .8, .5], sonneF: "#8fb0e6", stark: 1.5, himmel: "#8aa2d2", boden: "#54496a", hell: 1 };
export const LAMPENLICHT = { sonne: [-.5, .8, .5], sonneF: "#ffd39a", stark: 2.0, himmel: "#e6cfae", boden: "#8a5a3c", hell: 1.05 };

const LICHTPUNKT = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { px: { value: 900 } },
  vertexShader: `attribute vec4 wie; attribute vec3 farbe; varying vec4 vC; uniform float px; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=wie.x*px*projectionMatrix[1][1]/max(.1,-mv.z)*.6; vC=vec4(farbe,wie.y); }`,
  fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=exp(-d*d*5.)*.55+exp(-d*d*60.)*1.1; gl_FragColor=vec4((vC.rgb*a+vec3(1.,.95,.8)*exp(-d*d*70.)*.6)*vC.a*(1.-d*d),1.); }` });
export const kleineZeit = (t, px) => { ZEIT.value = t; LICHTPUNKT.uniforms.px.value = px; };

/* ---------- Rauschen für Gelände ---------- */
const streu = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function rau(x, y) {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return (streu(i, j) * (1 - u) + streu(i + 1, j) * u) * (1 - v) + (streu(i, j + 1) * (1 - u) + streu(i + 1, j + 1) * u) * v;
}
export const berg = (x, y, n = 4) => { let s = 0, a = .5, f = 1; for (let i = 0; i < n; i++) { s += a * (1 - Math.abs(rau(x * f + i * 7, y * f - i * 5) * 2 - 1)); a *= .5; f *= 2.05; } return s; };
export const wolke = (x, y, n = 3) => { let s = 0, a = .5, f = 1; for (let i = 0; i < n; i++) { s += a * rau(x * f + i * 9, y * f + i * 4); a *= .5; f *= 2.1; } return s; };
export const weich = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const zufallsfolge = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* ---------- Formen ---------- */
/* Kasten mit weichen Kanten und genug Punkten für weiche Schatten */
function quader(b, h, t, r, fein) {
  const halb = [b / 2, h / 2, t / 2]; r = Math.min(r, ...halb.map(x => x * .8));
  const teilung = halb.map(l => { const n = Math.max(1, Math.min(16, Math.round(2 * (l - r) / fein))), a = [-l]; for (let i = 0; i <= n; i++) a.push(-l + r + 2 * (l - r) * i / n); a.push(l); return a; });
  const p = [], nn = [], uv = [], idx = [];
  for (const [i, j, k, s] of [[0, 1, 2, 1], [0, 1, 2, -1], [2, 1, 0, 1], [2, 1, 0, -1], [0, 2, 1, 1], [0, 2, 1, -1]]) {
    const A = teilung[i], B = teilung[j], von = p.length / 3, recht = (i === 0 && j === 1) ? s > 0 : s < 0;
    for (const y of B) for (const x of A) {
      const q = [0, 0, 0]; q[i] = x; q[j] = y; q[k] = s * halb[k];
      const m = q.map((c, e) => Math.max(-(halb[e] - r), Math.min(halb[e] - r, c))), d = q.map((c, e) => c - m[e]), l = Math.hypot(...d) || 1;
      p.push(...m.map((c, e) => c + d[e] / l * r)); nn.push(...d.map(c => c / l)); const u = (x + halb[i]) / 2 / halb[i]; uv.push(recht ? u : 1 - u, (y + halb[j]) / 2 / halb[j]);
    }
    for (let y = 0; y < B.length - 1; y++) for (let x = 0; x < A.length - 1; x++) { const a = von + y * A.length + x, c = a + A.length; recht ? idx.push(a, a + 1, c, a + 1, c + 1, c) : idx.push(a, c, a + 1, a + 1, c, c + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nn, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
/* Stück eines Rings mit Höhe: von Winkel a bis e (0 zeigt nach rechts, gegen den Uhrzeigersinn) */
function ringstueck(ri, ra, h, a = 0, e = PI * 2, n = 48) {
  const p = [], idx = [], quer = [[ri, 0], [ri, h], [ra, h], [ra, 0]];
  for (let s = 0; s < 3; s++) { const von = p.length / 3; for (let i = 0; i <= n; i++) { const w = a + (e - a) * i / n; for (const q of [s, s + 1]) p.push(Math.cos(w) * quer[q][0], quer[q][1], -Math.sin(w) * quer[q][0]); } for (let i = 0; i < n; i++) { const o = von + i * 2; idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
  if (e - a < PI * 1.99) for (const w of [a, e]) { const o = p.length / 3; for (const [r, y] of quer) p.push(Math.cos(w) * r, y, -Math.sin(w) * r); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ---------- Dunkle Ecken und Schatten ---------- */
const N = 64, NY = 56, Z = .0125, raum = new Uint8Array(N * NY * N), RICHTUNGEN = [...Array(26)].map((_, i) => { const y = 1 - (i + .5) / 13, r = Math.sqrt(1 - y * y), w = i * 2.39996; return [Math.cos(w) * r, y, Math.sin(w) * r]; });
const zelle = (x, y, z) => { const i = Math.floor(x / Z + N / 2), j = Math.floor(y / Z + 3), k = Math.floor(z / Z + N / 2); return i < 0 || j < 0 || k < 0 || i >= N || j >= NY || k >= N ? -1 : (i * NY + j) * N + k; };
function backen(p, n, idx, eig, sonne, ohne) {
  raum.fill(0);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3; if (ohne.has(eig[idx[i] * 4])) continue;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const m = Math.min(90, Math.ceil(Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz)) / (Z * .8)));
    for (let q = 0; q <= m; q++) for (let r = 0; r <= m - q; r++) { const z = zelle(p[a] + (ux * q + vx * r) / m, p[a + 1] + (uy * q + vy * r) / m, p[a + 2] + (uz * q + vz * r) / m); if (z >= 0) raum[z] = 1; }
  }
  const L = Math.hypot(...sonne), s = sonne.map(c => c / L), seiten = [[0, 0, 0], [.07, .02, -.05], [-.06, .03, .07]], menge = p.length / 3, ao = new Float32Array(menge), sch = new Float32Array(menge);
  for (let i = 0; i < menge; i++) {
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], nx = n[i * 3], ny = n[i * 3 + 1], nz = n[i * 3 + 2], ox = x + nx * Z * 1.8, oy = y + ny * Z * 1.8, oz = z + nz * Z * 1.8; let g = 0, zu = 0;
    for (const [dx, dy, dz] of RICHTUNGEN) { const w = dx * nx + dy * ny + dz * nz; if (w < .12) continue; g += w; for (const l of [.6, 1.6, 3, 5, 8]) { const v = zelle(ox + dx * l * Z, oy + dy * l * Z, oz + dz * l * Z); if (v >= 0 && raum[v]) { zu += w * (1 - l * .085); break; } } }
    ao[i] = Math.max(.12, 1 - 1.05 * zu / (g || 1));
    let hell = 0; for (const [a, b, c] of seiten) { let frei = 1; for (let l = .4; l < 34; l++) { const v = zelle(ox + (s[0] + a) * l * Z, oy + (s[1] + b) * l * Z, oz + (s[2] + c) * l * Z); if (v < 0) break; if (raum[v]) { frei = 0; break; } } hell += frei / 3; }
    sch[i] = hell;
  }
  /* einmal glätten */
  for (const f of [ao, sch]) { const su = new Float32Array(menge), za = new Float32Array(menge); for (let i = 0; i < idx.length; i += 3) { const a = idx[i], b = idx[i + 1], c = idx[i + 2], m = f[a] + f[b] + f[c]; su[a] += m; su[b] += m; su[c] += m; za[a] += 3; za[b] += 3; za[c] += 3; } for (let i = 0; i < menge; i++) if (za[i]) f[i] = f[i] * .35 + su[i] / za[i] * .65; }
  for (let i = 0; i < menge; i++) { eig[i * 4 + 1] = ao[i]; eig[i * 4 + 2] = sch[i]; }
}

/* ---------- Der Baukasten ---------- */
const NICHT = new Set([ART.licht, ART.fenster, ART.schreiben, ART.zeile, ART.wasser]);
export class Kleinwelt {
  constructor(licht = TAGLICHT) { this.licht = licht; this.liste = []; this.bilder = []; this.g = new T.Group(); this.kraft = 0; this.stoff = null; }
  dazu(geo, farbe, { ort = [0, 0, 0], dreh = [0, 0, 0], gr = 1, art = 0, ph = 0 } = {}) {
    if (!geo.attributes.normal) geo.computeVertexNormals();
    geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...ort), new T.Quaternion().setFromEuler(new T.Euler(...dreh)), Array.isArray(gr) ? new T.Vector3(...gr) : new T.Vector3(gr, gr, gr)));
    this.liste.push({ geo, c: new T.Color(farbe), art, ph }); return this;
  }
  /* y ist immer die Unterkante */
  kiste(b, h, t, farbe, [x, y, z], { r = .004, fein = .022, dreh = 0, ...mehr } = {}) { return this.dazu(quader(b, h, t, r, fein), farbe, { ort: [x, y + h / 2, z], dreh: [0, dreh, 0], ...mehr }); }
  rund(punkte, farbe, ort, { n = 24, glatt = 0, ...mehr } = {}) { return this.dazu(drechsel(punkte, n, glatt), farbe, { ort, ...mehr }); }
  ring(ri, ra, h, farbe, ort = [0, 0, 0], { a, e, n, ...mehr } = {}) { return this.dazu(ringstueck(ri, ra, h, a, e, n), farbe, { ort, ...mehr }); }
  seil(punkte, r, farbe, { n = 14, s = 6, ...mehr } = {}) { return this.dazu(rohr(punkte, r, n, s), farbe, mehr); }
  scheibe(form, d, farbe, mehr) { return this.dazu(tief(form, d), farbe, mehr); }
  kuppel(r, farbe, [x, y, z], { art = 0, spitze = true, n = 26 } = {}) {
    this.rund([[r * 1.02, 0], [r * 1.05, r * .12], [r * 1.06, r * .35], [r * .9, r * .78], [r * .5, r * 1.12], [r * .12, r * 1.3], [0, r * 1.36]], farbe, [x, y, z], { glatt: 3, n, art });
    if (spitze) this.rund([[0, 0], [r * .05, 0], [r * .1, r * .1], [r * .03, r * .2], [r * .06, r * .28], [0, r * .46]], "#f2b23e", [x, y + r * 1.32, z], { n: 10, art: ART.metall }); return this;
  }
  /* Wand mit Spitzbögen, n Öffnungen */
  arkade(n, weite, h, t, farbe, [x, y, z], { dreh = 0, art = ART.mauer, off = .7, hoch = .72 } = {}) {
    const f = new T.Shape(), b = n * weite; f.moveTo(-b / 2, 0);
    for (let i = 0; i < n; i++) { const m = (i + .5 - n / 2) * weite, w = weite * off / 2, k = h * hoch * .55, o = h * hoch; f.lineTo(m - w, 0); f.lineTo(m - w, k); f.quadraticCurveTo(m - w, k + (o - k) * .7, m, o); f.quadraticCurveTo(m + w, k + (o - k) * .7, m + w, k); f.lineTo(m + w, 0); }
    f.lineTo(b / 2, 0); f.lineTo(b / 2, h); for (let i = 1; i < n * 2; i++) f.lineTo(b / 2 - i * weite / 2, h); f.lineTo(-b / 2, h); f.closePath();
    const g = tief(f, t, 5); g.translate(0, 0, -t / 2); return this.dazu(g, farbe, { ort: [x, y, z], dreh: [0, dreh, 0], art });
  }
  /* Bogenförmige Fläche: Tür, Fenster oder Licht */
  oeffnung(b, h, farbe, [x, y, z], { dreh = 0, art = 0, ph = 0, neig = 0 } = {}) { const f = new T.Shape(bogenLoch(0, b, h * .6, h).getPoints(6)); return this.dazu(new T.ShapeGeometry(f), farbe, { ort: [x, y, z], dreh: [neig, dreh, 0], art, ph }); }
  stein(r, farbe, [x, y, z], { s = 1, hoch = .75, art = ART.erde } = {}) {
    const g = new T.SphereGeometry(r, 11, 8), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = p.getX(i) / r, b = p.getY(i) / r, c = p.getZ(i) / r, f = .78 + .42 * rau(a * 1.7 + s * 3.1 + c * .6, b * 1.9 + c * 1.4 + s); p.setXYZ(i, a * f * r, b * f * hoch * r, c * f * r); }
    g.computeVertexNormals(); return this.dazu(g, farbe, { ort: [x, y, z], dreh: [0, s * 1.7, 0], art });
  }
  palme(x, y, z, h = .22, ph = 0) {
    const nx = Math.cos(ph * 5) * h * .12, nz = Math.sin(ph * 5) * h * .12;
    this.seil([[x, y - .005, z], [x + nx * .2, y + h * .35, z + nz * .2], [x + nx * .55, y + h * .7, z + nz * .55], [x + nx, y + h, z + nz]], h * .034, "#8d6742", { n: 16, s: 8, art: ART.mauer });
    for (let i = 0; i < 13; i++) {
      const w = i * 2.4 + ph, l = h * (.52 + .12 * rau(i, ph)), hoch = i < 5 ? .2 : i < 9 ? .1 : 0, m = 9, p = [], idx = [];
      for (let j = 0; j <= m; j++) { const t = j / m, r = l * t, yy = l * (hoch + .32) * Math.sin(t * PI * .62) - l * t * t * (.72 - hoch), b = l * .17 * Math.sin(PI * Math.min(1, t * .92 + .08)) ** .7; const c = Math.cos(w), s = Math.sin(w); for (const v of [-1, 0, 1]) p.push(x + nx + c * r - s * b * v, y + h + yy - Math.abs(v) * b * .45, z + nz + s * r + c * b * v); if (j < m) { const o = j * 3; idx.push(o, o + 1, o + 3, o + 1, o + 4, o + 3, o + 1, o + 2, o + 4, o + 2, o + 5, o + 4); } }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); this.dazu(g, i % 3 ? "#5f8a3e" : "#7c9c46", { art: ART.blatt, ph });
    }
    for (let i = 0; i < 5; i++) this.dazu(new T.SphereGeometry(h * .025, 7, 5), "#b5692f", { ort: [x + nx + Math.cos(i * 1.3) * h * .05, y + h * .955, z + nz + Math.sin(i * 1.3) * h * .05] });
    return this;
  }
  baum(x, y, z, r = .045, farbe = "#5c8045", ph = 0) {
    this.seil([[x, y - .004, z], [x + r * .1, y + r * .7, z], [x, y + r * 1.4, z]], r * .13, "#73512f", { n: 5, s: 6, art: ART.holz });
    for (let i = 0; i < 6; i++) { const w = i * 2.1 + ph * 6, q = i ? r * .5 : 0; this.stein(r * (i ? .62 : .8), farbe, [x + Math.cos(w) * q, y + r * 1.75 + (i % 3 - 1) * r * .28, z + Math.sin(w) * q], { s: i + ph * 7, hoch: .85, art: ART.blatt }); } return this;
  }
  zelt(b, h, farbe, [x, y, z], dreh = 0) {
    const s = b / 2, p = [-s, 0, -s, s, 0, -s, s, 0, s, -s, 0, s], o = [0, h, 0], g = new T.BufferGeometry(), q = [], uv = [];
    for (let i = 0; i < 4; i++) { const a = p.slice(i * 3, i * 3 + 3), e = p.slice((i + 1) % 4 * 3, (i + 1) % 4 * 3 + 3), w = h * .42, a2 = [a[0], w, a[2]], e2 = [e[0], w, e[2]], ma = [a[0] * .5, w + (h - w) * .36, a[2] * .5], me = [e[0] * .5, w + (h - w) * .36, e[2] * .5]; for (const v of [a, e2, e, a, a2, e2, a2, me, e2, a2, ma, me, ma, o, me]) { q.push(...v); uv.push(0, 1); } }
    g.setAttribute("position", new T.Float32BufferAttribute(q, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); this.dazu(g, farbe, { ort: [x, y, z], dreh: [0, dreh, 0], art: ART.stoff });
    return this.oeffnung(b * .34, h * .4, "#5a4433", [x + Math.sin(dreh) * (s + .001), y, z + Math.cos(dreh) * (s + .001)], { dreh });
  }
  /* Stoffbahn, oben fest */
  tuch(b, h, farbe, ort, { dreh = [0, 0, 0], ph = 0, falten = .006, durch = 0 } = {}) {
    const g = new T.PlaneGeometry(b, h, 18, 12), p = g.attributes.position; g.translate(0, -h / 2, 0);
    for (let i = 0; i < p.count; i++) { const v = -p.getY(i) / h, u = p.getX(i) / b; p.setZ(i, falten * (.4 + v) * Math.sin(u * 22 + ph * 9)); p.setY(i, p.getY(i) - durch * (1 - 4 * u * u) * (1 - v)); }
    g.computeVertexNormals(); return this.dazu(g, farbe, { ort, dreh, art: ART.stoff, ph });
  }
  haus(x, y, z, b, h, t, farbe, { dreh = 0, ph = 0, zinnen = true, fenster = 2 } = {}) {
    const c = Math.cos(dreh), s = Math.sin(dreh), o = (a, v, w) => [x + a * c + w * s, y + v, z - a * s + w * c];
    this.kiste(b, h, t, farbe, [x, y, z], { dreh, art: ART.mauer, r: .005 });
    if (zinnen) { for (const w of [-1, 1]) { this.kiste(b, .014, .009, farbe, o(0, h - .001, w * (t / 2 - .005)), { dreh, r: .003 }); this.kiste(.009, .014, t, farbe, o(w * (b / 2 - .005), h - .001, 0), { dreh, r: .003 }); } }
    this.oeffnung(b * .24, h * .46, "#4d3120", o(-b * .2, 0, t / 2 + .0015), { dreh }); this.dazu(new T.BoxGeometry(b * .3, .005, .012), "#8a5a35", { ort: o(-b * .2, h * .49, t / 2), dreh: [0, dreh, 0], art: ART.holz });
    for (let i = 0; i < fenster; i++) this.oeffnung(b * .13, h * .2, "#ffca72", o(b * (.06 + i * .22), h * .56, t / 2 + .0015), { dreh, art: ART.fenster, ph });
    for (let i = 0; i < 3; i++) this.dazu(new T.CylinderGeometry(.003, .003, .012, 5), "#6e4a2c", { ort: o((i - 1) * b * .3, h * .88, t / 2 + .004), dreh: [W, 0, 0] }); return this;
  }
  krug(x, y, z, h = .05, farbe = "#b8683c") { this.rund([[0, 0], [h * .2, 0], [h * .42, h * .3], [h * .4, h * .55], [h * .16, h * .78], [h * .15, h * .88], [h * .24, h], [h * .17, h * .98], [h * .1, h * .8]], farbe, [x, y, z], { glatt: 2, n: 18 }); for (const w of [-1, 1]) this.seil([[x + w * h * .15, y + h * .88, z], [x + w * h * .36, y + h * .84, z], [x + w * h * .38, y + h * .6, z]], h * .035, farbe, { n: 6, s: 5 }); return this; }
  /* Runde Landschaft. h liefert die Höhe, f die Farbe */
  gelaende(h, f, { ringe = 40, sektoren = 100, r = R, art = ART.erde, rand = ["#a9764a", "#8a5b38", "#c39a66"], meer } = {}) {
    const p = [], c = [], idx = [], n = [], nn = (x, z) => { const e = .004, v = new T.Vector3(h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)).normalize(); return v; }, farbe = new T.Color();
    for (let i = 0; i <= ringe; i++) for (let j = 0; j <= sektoren; j++) { const q = r * i / ringe, w = j / sektoren * PI * 2, x = Math.cos(w) * q, z = -Math.sin(w) * q, y = h(x, z), v = nn(x, z); p.push(x, y, z); n.push(v.x, v.y, v.z); farbe.set(f(x, z, y, v.y)); c.push(farbe.r, farbe.g, farbe.b); if (i < ringe && j < sektoren) { const o = i * (sektoren + 1) + j, u = o + sektoren + 1; idx.push(o, u, o + 1, o + 1, u, u + 1); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("farbe", new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); this.dazu(g, "#fff", { art });
    /* Der Rand zeigt die Erdschichten */
    const m = 5, a = [], b = [], ix = []; for (let j = 0; j <= sektoren; j++) for (let i = 0; i <= m; i++) { const w = j / sektoren * PI * 2, x = Math.cos(w) * r, z = -Math.sin(w) * r, y = h(x, z) * i / m; a.push(x, y, z); farbe.set(rand[(i + (rau(j * .15, 3) > .55 ? 1 : 0)) % rand.length]); b.push(farbe.r, farbe.g, farbe.b); if (j < sektoren && i < m) { const o = j * (m + 1) + i, u = o + m + 1; ix.push(o, u, o + 1, o + 1, u, u + 1); } }
    const s = new T.BufferGeometry(); s.setAttribute("position", new T.Float32BufferAttribute(a, 3)); s.setAttribute("farbe", new T.Float32BufferAttribute(b, 3)); s.setIndex(ix); s.computeVertexNormals(); this.dazu(s, "#fff", { art });
    if (meer !== undefined) {
      const q = [], t = [], id = [], R2 = 26, S2 = 80; for (let i = 0; i <= R2; i++) for (let j = 0; j <= S2; j++) { const k = (r + .001) * i / R2, w = j / S2 * PI * 2, x = Math.cos(w) * k, z = -Math.sin(w) * k; q.push(x, meer, z); t.push((meer - h(x, z)) / .045); if (i < R2 && j < S2) { const o = i * (S2 + 1) + j, u = o + S2 + 1; id.push(o, u, o + 1, o + 1, u, u + 1); } }
      const v = new T.BufferGeometry(); v.setAttribute("position", new T.Float32BufferAttribute(q, 3)); v.setAttribute("phase", new T.Float32BufferAttribute(t, 1)); v.setIndex(id); this.dazu(v, "#0f5f78", { art: ART.wasser });
      this.ring(r - .004, r + .001, meer, "#1d7186", [0, 0, 0], { n: 80 });
    }
    return this;
  }
  /* Alles bisher Gebaute zu einem Netz zusammenfassen */
  netz(ziel = this.g) {
    let v = 0, i = 0; for (const t of this.liste) { v += t.geo.attributes.position.count; i += t.geo.index ? t.geo.index.count : t.geo.attributes.position.count; }
    const p = new Float32Array(v * 3), n = new Float32Array(v * 3), uv = new Float32Array(v * 2), f = new Float32Array(v * 3), e = new Float32Array(v * 4), idx = new Uint32Array(i); let vo = 0, io = 0;
    for (const { geo, c, art, ph } of this.liste) {
      const a = geo.attributes, m = a.position.count; p.set(a.position.array, vo * 3); n.set(a.normal.array, vo * 3); if (a.uv) uv.set(a.uv.array, vo * 2);
      for (let k = 0; k < m; k++) { const o = vo + k; f[o * 3] = a.farbe ? a.farbe.array[k * 3] : c.r; f[o * 3 + 1] = a.farbe ? a.farbe.array[k * 3 + 1] : c.g; f[o * 3 + 2] = a.farbe ? a.farbe.array[k * 3 + 2] : c.b; e[o * 4] = art; e[o * 4 + 1] = e[o * 4 + 2] = 1; e[o * 4 + 3] = a.phase ? a.phase.array[k] : ph; }
      if (geo.index) for (let k = 0; k < geo.index.count; k++) idx[io++] = geo.index.array[k] + vo; else for (let k = 0; k < m; k++) idx[io++] = vo + k;
      vo += m; geo.dispose();
    }
    this.liste = []; const l = this.licht; backen(p, n, idx, e, l.sonne, NICHT);
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(n, 3)); g.setAttribute("uv", new T.BufferAttribute(uv, 2)); g.setAttribute("farbe", new T.BufferAttribute(f, 3)); g.setAttribute("eig", new T.BufferAttribute(e, 4)); g.setIndex(new T.BufferAttribute(idx, 1));
    if (!this.stoff) {
      const m = this.stoff = urform.clone(), s = new T.Vector3(...l.sonne).normalize(), hell = l.hell; m.userData.eigen = true;
      m.uniforms.zeit = ZEIT; m.uniforms.sonne.value = s; m.uniforms.sonneV.value = new T.Vector3(); m.uniforms.sonneF.value = new T.Color(l.sonneF).multiplyScalar(l.stark); m.uniforms.himmelF.value = new T.Color(l.himmel).multiplyScalar(hell); m.uniforms.bodenF.value = new T.Color(l.boden).multiplyScalar(hell * .8);
    }
    const netz = new T.Mesh(g, this.stoff), s = this.stoff.uniforms; netz.onBeforeRender = (_, __, kamera) => { s.sonneV.value.copy(s.sonne.value).transformDirection(this.g.matrixWorld).transformDirection(kamera.matrixWorldInverse); };
    ziel.add(netz); return netz;
  }
  /* Ein bewegliches Stück: bauen füllt es, bewegen(netz, zeit, kraft) stellt es für jedes Bild */
  stueck(bauen, bewegen) { const alt = this.liste; this.liste = []; bauen(this); const n = this.netz(); this.liste = alt; if (bewegen) { bewegen(n, ZEIT.value, 0); this.bilder.push((t, k) => bewegen(n, t, k)); } return n; }
  /* Kleine Lichter. wo(i, zeit, kraft) liefert [x, y, z, Größe, Helligkeit] */
  lichter(menge, wo, farbe = "#ffc45e") {
    const g = new T.BufferGeometry(), p = new T.BufferAttribute(new Float32Array(menge * 3), 3), w = new T.BufferAttribute(new Float32Array(menge * 4), 4), f = new Float32Array(menge * 3), farben = [].concat(farbe).map(c => new T.Color().setStyle(c, T.LinearSRGBColorSpace));
    for (let i = 0; i < menge; i++) farben[i % farben.length].toArray(f, i * 3);
    g.setAttribute("position", p); g.setAttribute("wie", w); g.setAttribute("farbe", new T.BufferAttribute(f, 3)); const n = new T.Points(g, LICHTPUNKT); n.frustumCulled = false; n.renderOrder = 4; this.g.add(n);
    const bild = (t, k) => { for (let i = 0; i < menge; i++) { const [x, y, z, gr, an] = wo(i, t, k); p.setXYZ(i, x, y, z); w.setXYZW(i, gr, an, 0, 0); } p.needsUpdate = w.needsUpdate = true; };
    bild(ZEIT.value, 0); this.bilder.push(bild); return this;
  }
  fertig() { if (this.liste.length) this.netz(); return this; }
  bild(t) { for (const b of this.bilder) b(t, this.kraft); if (this.stoff) this.stoff.uniforms.kraft.value = this.kraft; }
}
