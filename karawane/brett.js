// Was das Brett schmückt und was das ganze Brett verändert:
// Teppiche, Lagerfeuer, Steine, dazu Regen mit Fluss und Blumen, Sternschnuppen, Fata Morgana und eine fremde Karawane.
import * as T from "../vendor/three/three.module.min.js";
import { RAUSCH, mix, stufe, buendel } from "./formen.js";
import { kamelBauen, stoffe } from "./figuren.js";
import { schein } from "./hof.js";

const { sin, cos, PI } = Math;
let s = 23; const z = () => (s = s * 16807 % 2147483647) / 2147483647;
const bild = (b, h, malen) => { const c = document.createElement("canvas"); c.width = b; c.height = h; malen(c.getContext("2d"), b, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const stern = (x, a, b, r, f, q = .72) => { x.fillStyle = f; x.beginPath(); for (let i = 0; i < 16; i++) { const w = i * PI / 8, k = i % 2 ? r * q : r; x.lineTo(a + sin(w) * k, b - cos(w) * k); } x.fill(); };

/* ---------- Teppich unter den Waren, je Karawane in ihren Farben ---------- */
const TEPPICH = [{ grund: "#0E4C54", feld: "#7E1E22", rand: "#D9A441", hell: "#F3E2BC", zwei: "#1E7A82" }, { grund: "#4A1634", feld: "#1D3A5C", rand: "#D9A441", hell: "#F0DDB4", zwei: "#A5402A" }];
const teppichBild = f => bild(1024, 576, (x, b, h) => {
  // Fransen an den Schmalseiten, sonst durchsichtig
  for (let y = 10; y < h - 10; y += 9) { x.strokeStyle = y % 2 ? f.hell : "#CDB98C"; x.lineWidth = 4; for (const [a, c] of [[34, 2], [b - 34, b - 2]]) { x.beginPath(); x.moveTo(a, y); x.lineTo(c, y + (z() - .5) * 7); x.stroke(); } }
  const k = (r, farbe) => { x.fillStyle = farbe; x.fillRect(30 + r, r, b - 60 - 2 * r, h - 2 * r); }; k(0, f.grund); k(14, f.rand); k(20, f.feld); k(66, f.rand); k(72, f.hell); k(77, f.grund);
  for (let i = 0; i < 22; i++) for (const y of [43, h - 43]) { const a = 78 + i * (b - 156) / 21; stern(x, a, y, 17, i % 2 ? f.hell : f.rand); stern(x, a, y, 9, f.grund); }
  for (let i = 1; i < 11; i++) for (const a of [73, b - 73]) { const y = 43 + i * (h - 86) / 11; stern(x, a, y, 17, i % 2 ? f.hell : f.rand); stern(x, a, y, 9, f.grund); }
  // Ranken aus Rauten, in der Mitte ein großes Medaillon
  for (let j = 0; j < 5; j++) for (let i = 0; i < 11; i++) { const a = 140 + i * (b - 280) / 10, y = 128 + j * (h - 256) / 4; x.save(); x.translate(a, y); x.rotate(PI / 4); x.fillStyle = (i + j) % 2 ? f.zwei : f.feld; x.fillRect(-19, -19, 38, 38); x.fillStyle = f.rand; x.fillRect(-9, -9, 18, 18); x.restore(); }
  stern(x, b / 2, h / 2, 178, f.rand); stern(x, b / 2, h / 2, 168, f.feld); stern(x, b / 2, h / 2, 122, f.hell); stern(x, b / 2, h / 2, 114, f.zwei); stern(x, b / 2, h / 2, 70, f.rand); stern(x, b / 2, h / 2, 46, f.feld); stern(x, b / 2, h / 2, 20, f.hell);
  x.globalCompositeOperation = "source-atop"; for (let y = 0; y < h; y += 3) { x.fillStyle = `rgba(0,0,0,${.04 + z() * .12})`; x.fillRect(0, y, b, 1); } for (let i = 0; i < 9000; i++) { x.fillStyle = z() > .5 ? "rgba(255,240,210,.09)" : "rgba(0,0,0,.13)"; x.fillRect(z() * b, z() * h, 3, 1); }
});
// Steinplatte mit Einlegearbeit: Hier landen die Karten
const platteBild = bild.bind(null, 512, 704, (x, b, h) => {
  x.fillStyle = "#9C7F55"; x.fillRect(0, 0, b, h); for (let i = 0; i < 5000; i++) { x.fillStyle = z() > .5 ? "rgba(255,245,220,.16)" : "rgba(90,60,30,.12)"; x.fillRect(z() * b, z() * h, 2 + z() * 4, 2 + z() * 3); }
  const r = (d, farbe, l) => { x.strokeStyle = farbe; x.lineWidth = l; x.strokeRect(d, d, b - 2 * d, h - 2 * d); }; r(12, "#8C6A3E", 4); r(36, "#125A62", 26); r(22, "#D9A441", 4); r(51, "#D9A441", 4);
  for (let i = 0; i < 10; i++) for (const y of [36, h - 36]) stern(x, 36 + i * (b - 72) / 9, y, 11, "#F3E2BC"); for (let i = 1; i < 14; i++) for (const a of [36, b - 36]) stern(x, a, 36 + i * (h - 72) / 14, 11, "#F3E2BC");
  stern(x, b / 2, h / 2, 170, "#125A62"); stern(x, b / 2, h / 2, 156, "#D9A441"); stern(x, b / 2, h / 2, 148, "#9C7F55"); stern(x, b / 2, h / 2, 96, "#7E1E22"); stern(x, b / 2, h / 2, 60, "#D9A441");
});

/* ---------- Kleinigkeiten im Sand ---------- */
function streugut(huegel, wer) {
  const t = [], stein = (x, zz, g, f) => { const k = new T.IcosahedronGeometry(1, 1), p = k.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), q = 1 + .22 * sin(a * 3.1 + x * 7) + .18 * cos(b * 4.3 + c * 2.7 + zz * 5); p.setXYZ(i, a * q, b * q, c * q); } k.computeVertexNormals(); t.push([k, f, 0, .92, [x, huegel(x, zz) + g * .22, zz], [z() * 3, z() * 3, 0], [g * 1.2, g * .75, g]]); };
  const STEIN = ["#A8875E", "#8E7050", "#BFA177", "#7C6248"];
  for (const [x, zz, g] of [[-5.5, 3.2, .2], [-5.72, 3.45, .12], [-5.3, 3.5, .08], [5.2, 2.6, .17], [5.42, 2.3, .1], [5.05, 2.25, .07], [-3.1, .42, .1], [-2.93, .3, .06], [4.9, .35, .13], [3.4, 4.25, .12], [3.62, 4.1, .07], [.2, 4.2, .08], [-.05, 4.32, .05], [5.6, 4.35, .16], [1.7, .28, .05], [-4.6, .6, .14], [-4.38, .5, .07]]) stein(x, zz, g, STEIN[Math.floor(z() * 4)]);
  // Büschel aus trockenem Gras
  for (const [x, zz, g] of [[-5.25, 3.25, 1], [5.15, 2.95, 1.1], [4.75, .6, .9], [-3.35, .5, .8], [3.2, 4.2, 1], [-.4, 4.25, .8], [-4.85, .75, 1], [5.5, 1.75, .8], [-2.6, 4.15, .9]]) for (let i = 0; i < 17; i++) { const w = z() * PI * 2, l = (.14 + z() * .17) * g, n = .25 + z() * .6, f = new T.Color("#A9974C").offsetHSL((z() - .5) * .05, 0, (z() - .5) * .16); t.push([new T.ConeGeometry(.009, l, 3).translate(0, l / 2, 0), "#" + f.getHexString(), 0, .9, [x + (z() - .5) * .1, huegel(x, zz) - .01, zz + (z() - .5) * .1], [cos(w) * n, 0, sin(w) * n]]); }
  // Feuerstelle: Steinkreis und Holzscheite, daneben Kessel und Wasserkrüge
  const [fx, fz] = FEUER; for (let i = 0; i < 10; i++) { const w = i * PI / 5; stein(fx + cos(w) * .27, fz + sin(w) * .27, .065 + z() * .02, STEIN[i % 4]); }
  for (let i = 0; i < 5; i++) { const w = i * PI / 2.5 + .3; t.push([new T.CylinderGeometry(.026, .034, .34, 7), i % 2 ? "#3A2014" : "#4E2C19", 0, .9, [fx + cos(w) * .08, .1, fz + sin(w) * .08], [sin(w) * 1.05, 0, -cos(w) * 1.05]]); }
  t.push([new T.SphereGeometry(.13, 18, 12, 0, 7, .9, 2.24), "#3B3330", .75, .45, [fx + .02, .47, fz]], [new T.TorusGeometry(.1, .012, 6, 22), "#C98F35", 1, .35, [fx + .02, .55, fz], [PI / 2, 0, 0]]);
  for (let i = 0; i < 3; i++) { const w = i * PI / 1.5 + .4, c = cos(w), q = sin(w); t.push([new T.CylinderGeometry(.013, .016, .98, 6), "#5B3820", 0, .85, [fx + c * .19, .46, fz + q * .19], [-q * .4, 0, c * .4]]); }
  return buendel(t);
}
export const FEUER = [-2.7, 2.95];

const flammenStoff = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { zeit: { value: 0 }, kraft: { value: 1 } },
  vertexShader: "varying vec2 u; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); vec3 o=(modelViewMatrix*vec4(0.,1.,0.,0.)).xyz; m.xyz+=vec3(1.,0.,0.)*position.x+o*position.y; gl_Position=projectionMatrix*m; }",
  fragmentShader: `uniform float zeit,kraft; varying vec2 u; ${RAUSCH.split("vec3 beule")[0]} void main(){ vec2 p=vec2((u.x-.5)*2.,u.y); float n=rau(vec3(p.x*2.6,p.y*2.8-zeit*2.4,zeit*.7))*.65+rau(vec3(p.x*6.,p.y*6.-zeit*4.2,zeit))*.35;
    float b=(1.-p.y)*.62*smoothstep(0.,.16,p.y)+.02, d=abs(p.x+(n-.5)*.75*p.y); float a=smoothstep(b,b*.25,d)*smoothstep(1.,.35,p.y+(.55-n)*.7); vec3 f=mix(vec3(1.,.2,.02),vec3(1.,.86,.42),smoothstep(.15,.85,a*(1.15-p.y*.75))); gl_FragColor=vec4(f*1.35,a*kraft);
    #include <colorspace_fragment>
  }` });

export function lagerSchmuck(l, huegel) {
  const g = new T.Group(); l.g.add(g); const dreh = l.wer ? PI : 0, hoch = (x, zz) => l.wer ? huegel(-x, -zz) : huegel(x, zz);
  const lege = (b, h, x, zz, mat, y) => { const geo = new T.PlaneGeometry(b, h, 24, 14).rotateX(-PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) + x, c = p.getZ(i) + zz; p.setXYZ(i, p.getX(i), hoch(a, c) + y + .006 * sin(a * 7 + c * 5), p.getZ(i)); } geo.computeVertexNormals(); const m = new T.Mesh(geo, mat); m.position.set(x, 0, zz); m.receiveShadow = true; g.add(m); return m; };
  const tb = teppichBild(TEPPICH[l.wer]), tm = new T.MeshStandardMaterial({ map: tb, bumpMap: tb, bumpScale: .6, roughness: .95, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); const teppich = lege(3.75, 2.15, .4, 2.46, tm, .022); teppich.renderOrder = 1;
  // kleiner Teppich vor dem Zelteingang
  const klein = lege(1.25, .74, -3.62, 3.72, tm, .024); klein.rotation.y = -.55; klein.renderOrder = 1;
  const pb = platteBild(), stein = new T.MeshStandardMaterial({ color: "#A98F66", roughness: .85 }), platte = new T.Mesh(new T.BoxGeometry(2.16, .1, 2.9), [stein, stein, new T.MeshStandardMaterial({ map: pb, bumpMap: pb, bumpScale: 1, roughness: .6 }), stein, stein, stein]); platte.position.set(3.6, 0, 2.35); platte.castShadow = platte.receiveShadow = true; platte.rotation.y = dreh; g.add(platte);
  const kram = new T.Mesh(streugut(hoch, l.wer), stoffe.fest); kram.castShadow = kram.receiveShadow = true; g.add(kram);
  const feuer = new T.Mesh(new T.PlaneGeometry(.5, .62).translate(0, .31, 0), flammenStoff()); feuer.position.set(FEUER[0], .06, FEUER[1]); feuer.renderOrder = 3; feuer.frustumCulled = false; g.add(feuer);
  const glut = schein("#FF8A2E", 2.4); glut.position.set(FEUER[0], .32, FEUER[1]); g.add(glut);
  const hof = new T.Mesh(new T.PlaneGeometry(3.6, 3.6).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: glut.material.map, color: "#FF7A22", transparent: true, depthWrite: false, fog: false, blending: T.AdditiveBlending })); hof.position.set(FEUER[0], .07, FEUER[1]); hof.renderOrder = 2; g.add(hof);
  return { g, teppich, bild(zeit, lampe, sturm) { const k = Math.max(.12, 1 - sturm * .8), f = 1 + .12 * sin(zeit * 9.1 + l.wer) + .08 * sin(zeit * 17.3); feuer.material.uniforms.zeit.value = zeit + l.wer * 5; feuer.material.uniforms.kraft.value = k; feuer.scale.set(1 + sturm * .5, k * f, 1); glut.material.opacity = (.22 + .5 * lampe) * k * f; hof.material.opacity = (.05 + .42 * lampe) * k * f; } };
}

/* ---------- Ereignisse, die beide Karawanen treffen ---------- */
export function ereignisse({ szene, lauf, zu, warte, fahre, freiePose, welt, sand, huegel, reisebilder }) {
  const gleich = t => t, neu = {};
  // Regen: fallende Striche über dem ganzen Brett
  const n = 1500, ort = new Float32Array(n * 6), ende = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = [z(), z(), z()]; ort.set(a, i * 6); ort.set(a, i * 6 + 3); ende[i * 2 + 1] = 1; }
  const rg = new T.BufferGeometry(); rg.setAttribute("position", new T.BufferAttribute(ort, 3)); rg.setAttribute("ende", new T.BufferAttribute(ende, 1));
  const regen = new T.LineSegments(rg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { zeit: { value: 0 }, kraft: { value: 0 } },
    vertexShader: "attribute float ende; uniform float zeit,kraft; varying float v; void main(){ float f=fract(position.y-zeit*(1.1+position.x*.35)); vec3 p=vec3((position.x-.5)*15.+f*.5,f*8.5+ende*.34,(position.z-.5)*12.); v=(1.-ende*.8)*step(position.y*.999,kraft)*smoothstep(0.,.05,f); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
    fragmentShader: "varying float v; void main(){ gl_FragColor=vec4(.78,.88,1.,v*.55); }" })); regen.visible = false; regen.frustumCulled = false; regen.renderOrder = 8; szene.add(regen);
  // Ringe, wo Tropfen aufkommen
  const ringe = new T.InstancedMesh(new T.RingGeometry(.8, 1, 18).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: "#DDF0FF", transparent: true, opacity: .32, depthWrite: false }), 90); ringe.visible = false; ringe.frustumCulled = false; ringe.renderOrder = 2; szene.add(ringe); const rs = Array.from({ length: 90 }, () => [(z() - .5) * 12, (z() - .5) * 9, z(), .7 + z() * .6]);
  // Blumen, die nach dem Regen überall aufgehen
  const bluete = buendel([[new T.CylinderGeometry(.008, .012, .2, 4).translate(0, .1, 0), "#4E7A2A", 0, .8], ...[0, 1, 2, 3, 4, 5].map(i => [new T.CircleGeometry(.052, 5).scale(1, .62, 1).translate(.055, 0, 0).rotateX(-1.2), "#FFFFFF", 0, .6, [0, .2, 0], [0, i * PI / 3, 0]]), [new T.SphereGeometry(.024, 6, 4), "#FFD24A", 0, .6, [0, .212, 0]], ...[0, 2.1, 4.2].map(w => [new T.ConeGeometry(.022, .16, 3).translate(0, .08, 0), "#5E8A34", 0, .8, [0, 0, 0], [cos(w) * .9, 0, sin(w) * .9]])]);
  const BLUMEN = 340, bm = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: T.DoubleSide }), blumen = new T.InstancedMesh(bluete, bm, BLUMEN), h3 = new T.Object3D(), wo = [], bunt = ["#E2362E", "#F7C531", "#FFF6E6", "#A55AC8", "#F08A2C", "#E86A9A"].map(f => new T.Color(f));
  while (wo.length < BLUMEN) { const x = (z() - .5) * 12.2, y = (z() - .5) * 9.1, a = Math.abs(y), v = y < 0 ? -x : x; if (a < .72 || v > -1.6 && v < 2.4 && a > 1.3 && a < 3.6 || v > 2.4 && v < 4.8 && a > .8 && a < 3.9 || Math.hypot(v + 4.55, a - 2.35) < 1.35 || Math.hypot(v + 2.7, a - 2.95) < .45) continue; wo.push([x, y, z() * 6.3, .55 + z() * .55, z()]); blumen.setColorAt(wo.length - 1, bunt[Math.floor(z() * 6)]); }
  blumen.castShadow = false; blumen.receiveShadow = true; blumen.visible = false; blumen.frustumCulled = false; szene.add(blumen);
  // Blätter und Stiele sollen grün bleiben: Die Farbe je Blume gilt nur für weiße Teile
  bm.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace("#include <color_vertex>", "vColor=vec3(1.); vColor*=color; vColor.xyz*=mix(vec3(1.),instanceColor.xyz,step(.9,min(color.r,min(color.g,color.b))));"); };
  const bluehen = t => { blumen.visible = t > .005; if (!blumen.visible) return; wo.forEach(([x, y, w, g, wann], i) => { const k = Math.max(.001, stufe(wann * .6, wann * .6 + .4, t)) * g; h3.position.set(x, huegel(x, y) - .005, y); h3.rotation.set(0, w, 0); h3.scale.set(k, k * (1.1 - .1 * k), k); h3.updateMatrix(); blumen.setMatrixAt(i, h3.matrix); }); blumen.instanceMatrix.needsUpdate = true; };
  // Regenbogen
  const bogen = new T.Mesh(new T.RingGeometry(6.2, 7.5, 90, 1, 0, PI), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { kraft: { value: 0 }, weit: { value: 0 } }, vertexShader: "varying vec3 o; void main(){o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 o; uniform float kraft,weit; void main(){ float r=(length(o.xy)-6.2)/1.3, h=(1.-r)*.78; vec3 f=clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); f=mix(vec3(.8),f,.6); float w=1.-atan(o.y,o.x)/3.14159; float a=smoothstep(0.,.18,r)*smoothstep(1.,.82,r)*smoothstep(weit,weit-.1,w)*smoothstep(0.,.9,o.y); gl_FragColor=vec4(f,a*kraft); }" })); bogen.position.set(0, -.6, -4.4); bogen.visible = false; bogen.renderOrder = 9; szene.add(bogen);

  // Sternschnuppen am Himmel und Funken über dem Brett
  const schnuppen = Array.from({ length: 16 }, (_, i) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1).translate(.5, 0, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { kraft: { value: 0 }, farbe: { value: new T.Color(i % 3 ? "#DDE8FF" : "#FFE2A8") } }, vertexShader: "varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform float kraft; uniform vec3 farbe; varying vec2 u; void main(){ float d=abs(u.y-.5)*2., b=.08+.92*pow(1.-u.x,3.); float a=smoothstep(b,0.,d)*pow(1.-u.x,1.6); gl_FragColor=vec4(farbe+vec3(.5)*pow(1.-u.x,12.),a*kraft); }" })); m.visible = false; m.userData = { x: -14 + z() * 30, y: 8 + z() * 13, l: 4 + z() * 5, wann: i / 16 * .72 + z() * .06 }; szene.add(m); return m; });

  // Fata Morgana: eine Stadt, die flimmert und sich im falschen Wasser spiegelt
  const trugBild = new Image(), trugStoff = new T.Texture(trugBild); trugStoff.colorSpace = T.SRGBColorSpace; trugBild.onload = () => { trugStoff.needsUpdate = true; }; trugBild.src = reisebilder.stadtSamarkand;
  const trug = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { zeit: { value: 0 }, kraft: { value: 0 }, bild: { value: trugStoff } }, vertexShader: "varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float zeit,kraft; uniform sampler2D bild; varying vec2 u; ${RAUSCH.split("vec3 beule")[0]} void main(){ float unten=step(u.y,.36), y=mix((u.y-.36)/.64,(.36-u.y)/.36*.62,unten); float st=mix(.006,.03,unten)+(1.-kraft)*.05; vec2 q=vec2(u.x+sin(y*34.-zeit*4.2)*st+sin(y*71.+zeit*6.)*st*.5,y*.8+.12);
      vec4 b=texture2D(bild,q); float n=rau(vec3(u*vec2(7.,5.),zeit*.5)); float rand=smoothstep(0.,.14,u.x)*smoothstep(1.,.86,u.x)*smoothstep(0.,.1,u.y); float luft=smoothstep(.1,0.,abs(u.y-.36))*.5; vec3 f=mix(b.rgb*1.25+vec3(.1,.07,.02),vec3(.45,.75,.95),unten*.5); float a=max(b.a*mix(.88,.5,unten),luft*rand*.8+unten*rand*.34); f=mix(vec3(.6,.86,1.),f,clamp(b.a+.0,0.,1.));
      gl_FragColor=vec4(f,a*rand*smoothstep(1.-kraft-.25,1.-kraft+.25,n+(kraft-.5)*.6)*min(1.,kraft*1.4));
      #include <colorspace_fragment>
    }` })); trug.position.set(0, 2.35, -.4); trug.scale.set(8.4, 5.4, 1); trug.visible = false; trug.renderOrder = 9; szene.add(trug);

  // Eine fremde Karawane: drei Kamele ziehen durch die Mitte
  let zuege = null;
  const seite = w => [new T.Vector3(0, 5.6 * w, 1.6 + 9.6 * w), new T.Vector3(0, .5, .2)], fern = w => [new T.Vector3(0, 5.2 * w, 1.4 + 11.4 * w), new T.Vector3(0, 1.5, -.5)], blicke = p => (freiePose(p), fahre("frei", 1.1));

  const zugBauen = () => { if (!zuege) { zuege = new T.Group(); for (let i = 0; i < 3; i++) { const k = kamelBauen(i % 2 ? 1 : 0); k.scale.setScalar(1.02); k.userData.versatz = i * 2.75; zuege.add(k); } szene.add(zuege); } zuege.visible = true; };
  const zugStellen = t => zuege.children.forEach((k, i) => { const x = mix(-8.2, 13.8, t) - k.userData.versatz, a = k.userData.tier; k.position.set(x, huegel(x, 0) * .6, .12 * sin(x * .6)); k.rotation.y = -.07 * cos(x * .6); a.weg = x / 1.12 + i * .31; a.gang = 1; a.kaut = 0; a.dreh = .55 * stufe(2.4, .4, Math.abs(x)) * (i % 2 ? 1 : -1); });
  const tun = {
    // Regen füllt das trockene Flusstal, danach blüht die Wüste
    async regen(raeumen) {
      blicke(fern); regen.visible = ringe.visible = true; await Promise.all([zu(welt, { regen: 1 }, 1.4), zu(neu, { faellt: 1 }, 1.5), zu(sand.nass, { value: 1 }, 2.2)]);
      const weg = raeumen(); await Promise.all([zu(sand.fluss, { value: 1 }, 2.6), weg, zu(neu, { bluete: 1 }, 3.4, gleich)]);
      await Promise.all([zu(welt, { regen: 0 }, 1.6), zu(neu, { faellt: 0 }, 1.3)]); regen.visible = ringe.visible = false; bogen.visible = true;
      zu(sand.nass, { value: .35 }, 3); await Promise.all([zu(bogen.material.uniforms.weit, { value: 1.1 }, 1.5), zu(bogen.material.uniforms.kraft, { value: .5 }, .9)]); await warte(1.1); fahre("ganz", 1);
      zu(bogen.material.uniforms.kraft, { value: 0 }, 2.2).then(() => { bogen.visible = false; bogen.material.uniforms.weit.value = 0; });
    },
    async sternschnuppen() {
      await Promise.all([zu(welt, { nacht: 1 }, 1.1), warte(.2).then(() => fahre("himmel", 1.3))]); schnuppen.forEach(m => { m.visible = true; });
      await lauf(4.2, t => schnuppen.forEach(m => { const { x, y, l, wann } = m.userData, q = (t - wann) / .2, a = q < 0 || q > 1 ? 0 : sin(q * PI); m.material.uniforms.kraft.value = a; m.position.set(x - q * 12, y - q * 5.4, -30); m.rotation.z = Math.atan2(5.4, 12); m.scale.set(l * (.4 + a * .8), .34, 1); }), gleich);
      schnuppen.forEach(m => { m.visible = false; }); await Promise.all([fahre("ganz", 1.1), zu(welt, { nacht: 0 }, 1.2)]);
    },
    async fatamorgana() {
      blicke(fern); trug.visible = true; const k = trug.material.uniforms.kraft;
      await Promise.all([zu(welt, { glut: .75 }, 1.3), zu(k, { value: 1 }, 1.9)]); await warte(1.9); await zu(k, { value: 0 }, 1.3); trug.visible = false; await Promise.all([zu(welt, { glut: 0 }, 1), fahre("ganz", 1)]);
    },
    async karawane() {
      zugBauen(); blicke(seite);
      await lauf(8.6, zugStellen, gleich);
      zuege.visible = false; await fahre("ganz", .9);
    }
  };
  Object.assign(neu, { faellt: 0, bluete: 0 });
  return {
    los: (art, raeumen) => tun[art](raeumen),
    // Für das Standbild in der Anleitung. Liefert Kameraort und Blickpunkt.
    stellen(art) {
      if (art === "regen") { sand.fluss.value = 1; sand.nass.value = .6; neu.faellt = .7; neu.bluete = 1; regen.visible = ringe.visible = bogen.visible = true; bogen.material.uniforms.weit.value = 1.1; bogen.material.uniforms.kraft.value = .5; }
      else if (art === "sternschnuppen") { schnuppen.forEach((m, i) => { const { x, y, l } = m.userData; m.visible = true; m.material.uniforms.kraft.value = 1; m.position.set(x * .8, y - 1, -30); m.rotation.z = Math.atan2(5.4, 12); m.scale.set(l * 1.2, .4, 1); }); return [new T.Vector3(0, 4.2, 12.5), new T.Vector3(0, 8.6, -22)]; }
      else if (art === "fatamorgana") { trug.visible = true; trug.material.uniforms.kraft.value = 1; }
      else { zugBauen(); zugStellen(.5); return seite(1); }
      return fern(1.02);
    },
    ebbe: () => Promise.all([zu(sand.fluss, { value: 0 }, 2.2), zu(sand.nass, { value: 0 }, 2.2), zu(neu, { bluete: 0 }, 2.6)]),
    // Alles zurück auf Anfang, auch wenn eine Partie mitten im Regen endet
    weg() { neu.faellt = neu.bluete = 0; sand.fluss.value = sand.nass.value = 0; bluehen(0); for (const o of [regen, ringe, bogen, trug, ...schnuppen]) o.visible = false; if (zuege) zuege.visible = false; bogen.material.uniforms.weit.value = bogen.material.uniforms.kraft.value = trug.material.uniforms.kraft.value = 0; },
    vorstellen: () => { blumen.visible = regen.visible = true; },
    bild(zeit) {
      if (regen.visible) { regen.material.uniforms.zeit.value = zeit; regen.material.uniforms.kraft.value = neu.faellt; ringe.material.opacity = .34 * neu.faellt; rs.forEach(([x, y, v, g], i) => { const p = (zeit * g * 1.5 + v) % 1; h3.position.set(x, huegel(x, y) + .03, y); h3.rotation.set(0, 0, 0); h3.scale.setScalar(.02 + p * .16); h3.updateMatrix(); ringe.setMatrixAt(i, h3.matrix); }); ringe.instanceMatrix.needsUpdate = true; }
      if (neu.bluete !== neu.alt) { neu.alt = neu.bluete; bluehen(neu.bluete); }
      if (trug.visible) trug.material.uniforms.zeit.value = zeit; if (zuege?.visible) for (const k of zuege.children) k.userData.tier.bild(zeit);
    }
  };
}
