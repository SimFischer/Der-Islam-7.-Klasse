// Lichteffekte, wenn eine Figur aus ihrer Karte steigt: Lichtsäule, Funken und ein Stern am Boden.
import * as T from "../vendor/three/three.module.min.js";
import { RAENGE, rangVon } from "./karten.js";
import { figur as geschnitzt } from "./figuren.js";
import { ding } from "./gegenstaende.js";

export const GESCHNITZT = ["sternkundiger", "brunnen", "duerre", "sandsturm"];
export const lichtVon = art => RAENGE[rangVon(art)].licht;
// Wie groß der Auftritt ausfällt
export const wucht = art => ({ gewoehnlich: 1, schatz: 1.7, selten: 1.6, episch: 2.3, legendaer: 3.2 })[rangVon(art)];

// Die Figur ohne Sockel, so groß wie es auf ihrer Karte geht
const kiste = new T.Box3(), masse = {};
export function stehend(art, wer = 0) {
  const f = GESCHNITZT.includes(art) ? geschnitzt(art, wer) : ding(art, wer, false);
  masse[art] ||= GESCHNITZT.includes(art) ? 1.22 : (kiste.setFromObject(f), Math.min(2.1, 1.62 / Math.max(kiste.max.x - kiste.min.x, (kiste.max.z - kiste.min.z) * .8), 2.7 / kiste.max.y));
  f.userData.gross = masse[art]; f.userData.zurueck = GESCHNITZT.includes(art) ? .1 : .26; return f;
}

const hell = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, side: T.DoubleSide };
const saeuleGeo = (() => { const g = new T.CylinderGeometry(1, .72, 1, 4, 1, true); g.rotateY(Math.PI / 4); g.translate(0, .5, 0); return g; })();
const sternBild = (() => { let t; return () => { if (t) return t; const f = document.createElement("canvas"); f.width = f.height = 256; const c = f.getContext("2d"); c.translate(128, 128); c.strokeStyle = "#fff"; c.lineJoin = "round";
  for (const [r, b, a] of [[116, 5, 1], [96, 2, .7], [58, 4, .9]]) { c.globalAlpha = a; c.lineWidth = b; c.beginPath(); for (let i = 0; i < 16; i++) { const w = i * Math.PI / 8, q = i % 2 ? r * .74 : r; c.lineTo(Math.sin(w) * q, Math.cos(w) * q); } c.closePath(); c.stroke(); }
  return t = new T.CanvasTexture(f); }; })();
const funkenGeo = (() => { const n = 150, a = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) a[i] = Math.random(); const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(a, 3)); return g; })();

// stark: 1 = gewöhnlich, 2 = neue Karte. mass() liefert die Punktgröße für die Bildhöhe.
export function aufstieg({ eltern, ort, farbe, stark = 1, lauf, mass, lose }) {
  const g = new T.Group(); g.position.copy(ort); eltern.add(g); lose.add(g);
  const f = new T.Color(farbe), licht = new T.Mesh(saeuleGeo, new T.ShaderMaterial({ ...hell, side: T.BackSide, uniforms: { farbe: { value: f }, kraft: { value: 0 }, zeit: { value: 0 } },
    vertexShader: "varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform vec3 farbe; uniform float kraft,zeit; varying vec2 u; void main(){ float s=.6+.25*sin(u.x*88.+zeit*3.)+.15*sin(u.x*37.-zeit*5.); gl_FragColor=vec4(mix(farbe,vec3(1.),.25*(1.-u.y)),pow(1.-u.y,1.7)*s*kraft);
      #include <colorspace_fragment>
    }` }));
  licht.scale.set(1.28, 2.6 + stark * .7, 1.75); licht.renderOrder = 4;
  const stern = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ ...hell, map: sternBild(), color: f })); stern.rotation.x = -Math.PI / 2; stern.position.y = .05; stern.renderOrder = 3;
  const funken = new T.Points(funkenGeo, new T.ShaderMaterial({ ...hell, uniforms: { t: { value: 0 }, mass: { value: mass() }, farbe: { value: f }, weit: { value: stark } },
    vertexShader: `uniform float t,mass,weit; varying float a; void main(){ float s=clamp(t*1.5-position.z*.5,0.,1.), w=position.x*6.283+t*3.; float r=(.35+position.y*.7)*(1.+s*weit*1.1);
      vec3 p=vec3(cos(w)*r,s*(1.5+position.y*2.)*(.7+.4*weit)-s*s*.7,sin(w)*r*1.2); a=sin(s*3.1416)*(.6+.4*sin(t*50.+position.x*90.)); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=mass*(.035+.07*position.x*position.z)*(.8+.3*weit)/-m.z; }`,
    fragmentShader: `uniform vec3 farbe; varying float a; void main(){ vec2 q=abs(gl_PointCoord-.5); float d=min(length(q)*2.,(q.x*q.y)*60.+max(q.x,q.y)*2.); gl_FragColor=vec4(mix(farbe,vec3(1.),.45),a*smoothstep(1.,.0,d));
      #include <colorspace_fragment>
    }` })); funken.frustumCulled = false; funken.renderOrder = 7;
  g.add(licht, stern, funken);
  return lauf(1.9 + stark * .3, t => {
    licht.material.uniforms.kraft.value = Math.sin(Math.min(1, t * 1.15) * Math.PI) ** .7 * Math.min(.85, .55 + stark * .12); licht.material.uniforms.zeit.value = t * 4;
    stern.scale.setScalar(.7 + (1 - (1 - t) ** 3) * (.9 + stark * .5)); stern.rotation.z = t * 1.4; stern.material.opacity = (1 - t) * .95; funken.material.uniforms.t.value = t;
  }, t => t).then(() => { eltern.remove(g); lose.delete(g); stern.geometry.dispose(); [licht, stern, funken].forEach(o => o.material.dispose()); });
}
// Bleibt unter wertvollen Figuren liegen und dreht sich langsam
export function sternScheibe(farbe, gross) {
  const m = new T.Mesh(new T.PlaneGeometry(gross, gross), new T.MeshBasicMaterial({ ...hell, map: sternBild(), color: farbe, opacity: .6 })); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; return m;
}
