/* Der bewegliche Himmel über dem Hof. zeit ist eine Uhrzeit von 0 bis 24. */
import * as T from "./vendor/three/three.module.min.js";

/* Stunde, Himmel oben, Himmel unten, Schein um die Sonne, Grundlicht, Farbe, Sonnenlicht, Farbe, Sterne */
const STUFEN = [
  [0,    "#0b1f30", "#1d4152", "#1d4152", .8,  "#8fb0d0", .55, "#a9c4ea", 1],
  [4,    "#0b1f30", "#1d4152", "#1d4152", .8,  "#8fb0d0", .55, "#a9c4ea", 1],
  [4.8,  "#23466a", "#b57f8c", "#e59a7c", .95, "#a3aed0", 0,   "#ffb070", .35],
  [5.5,  "#3a6a8c", "#dc9f8c", "#f6b184", 1.1, "#bcbad0", 0,   "#ffb070", .05],
  [6,    "#6fa9c4", "#f8cb8e", "#ffd070", 1.3, "#ecd6c0", 1.5, "#ffb765", 0],
  [8,    "#67acd0", "#e8e6d2", "#fff0c4", 1.6, "#ffffff", 2,   "#ffe6b8", 0],
  [12,   "#4f9fcd", "#d6ebee", "#ffffff", 1.8, "#ffffff", 2.3, "#fff4de", 0],
  [15.5, "#5fa8cc", "#f3e5c4", "#fff0c4", 1.7, "#fffaf0", 2.1, "#ffe2ac", 0],
  [17.2, "#6c97b8", "#f6bd7c", "#ffcb6e", 1.4, "#f4dcc6", 1.7, "#ffb765", 0],
  [18,   "#585f92", "#ee8450", "#ff8a48", 1.2, "#e2b6ae", 1.3, "#ff8f4e", 0],
  [18.8, "#26375c", "#94576a", "#b7606a", .95, "#a49cc0", 0,   "#ff8f4e", .3],
  [20,   "#0b1f30", "#1d4152", "#1d4152", .8,  "#8fb0d0", .55, "#a9c4ea", 1],
  [24,   "#0b1f30", "#1d4152", "#1d4152", .8,  "#8fb0d0", .55, "#a9c4ea", 1]
];
const BOGEN = Math.PI / 180;

/* Himmelsrichtung in Grad (90 ist Osten) in eine Richtung im Raum umrechnen.
   Die Gebetsrichtung -z liegt bei 134 Grad. */
export const richtung = grad => [Math.sin((grad - 134) * BOGEN), -Math.cos((grad - 134) * BOGEN)];
export const sonnenGrad = h => 90 + (h - 6) * 15;

export function phase(h, namen) {
  const i = h < 4.2 || h >= 19.4 ? 0 : h < 5.6 ? 1 : h < 6.8 ? 2 : h < 11 ? 3 : h < 13 ? 4 : h < 17.2 ? 5 : h < 18.4 ? 6 : 7;
  return namen[i];
}

export function himmelBauen(szene) {
  const u = { oben: { value: new T.Color() }, unten: { value: new T.Color() }, schein: { value: new T.Color() }, sonne: { value: new T.Vector3() }, mond: { value: new T.Vector3() }, seit: { value: new T.Vector3(1, 0, 0) }, tag: { value: 1 }, nacht: { value: 0 }, mondHell: { value: 0 } };
  const kuppel = new T.Mesh(new T.SphereGeometry(90, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: u,
    vertexShader: "varying vec3 r; void main(){ r = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 r; uniform vec3 seit; uniform vec3 oben, unten, schein, sonne, mond; uniform float mondHell, tag, nacht;
      void main(){
        vec3 d = normalize(r); float h = max(d.y, 0.);
        vec3 f = mix(unten, oben, pow(smoothstep(0., .85, h), .62));
        float nah = max(dot(normalize(vec3(d.x, .0001, d.z)), normalize(vec3(sonne.x, .0001, sonne.z))), 0.);
        f = mix(f, schein, (1. - nacht) * pow(nah, 5.) * exp(-h * 3.4) * .75);
        float w = dot(d, sonne);
        f = mix(f, schein, tag * .55 * pow(max(w, 0.), 60.));
        float strahl = .5 + .5 * sin(atan(dot(d, seit), d.y - sonne.y) * 16.); f += vec3(.5, .3, .08) * tag * smoothstep(.982, .9985, w) * (.35 + .65 * strahl) * .7;
        f = mix(f, mix(schein, vec3(1., .95, .72), .6), tag * smoothstep(.9974, .9978, w));
        float m = smoothstep(.9979, .9983, dot(d, mond)) * (1. - smoothstep(.9979, .9983, dot(d, normalize(mond + vec3(.021, .019, .021)))));
        f += vec3(.11, .12, .13) * mondHell * nacht * pow(max(dot(d, mond), 0.), 160.); f = mix(f, vec3(1., .91, .7), m * mondHell);
        gl_FragColor = vec4(f, 1.);
        #include <colorspace_fragment>
      }`
  }));
  kuppel.renderOrder = -2; kuppel.frustumCulled = false;
  const orte = []; let z = 11; const zuf = () => (z = z * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const a = zuf() * 6.283, y = .14 + zuf() * .8, q = Math.sqrt(1 - y * y); orte.push(80 * q * Math.cos(a), 80 * y, 80 * q * Math.sin(a)); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(orte, 3));
  const sterne = new T.Points(g, new T.PointsMaterial({ color: "#fbe6be", size: 2.4, sizeAttenuation: false, transparent: true, depthWrite: false }));
  sterne.renderOrder = -1;
  szene.add(kuppel, sterne);

  /* Sonnenort zu einer Uhrzeit. Die Scheibe steht etwas tiefer als das Licht, damit man sie ohne Kopfverrenken sieht. */
  const sonnenOrt = (h, ziel) => { const [x, z] = richtung(sonnenGrad(h)), s = (15 + Math.sin((h - 6) / 12 * Math.PI) * 27) * BOGEN; return ziel.set(x * Math.cos(s), Math.sin(s), z * Math.cos(s)); };
  /* Der Weg der Sonne als Kette aus Lichtpunkten, nur im Rätsel zu sehen. Was hinter ihr liegt, leuchtet hell. */
  const PUNKTE = 49, bg = new T.BufferGeometry(), bp = new Float32Array(PUNKTE * 3), bf = new Float32Array(PUNKTE * 3), sv = new T.Vector3();
  for (let i = 0; i < PUNKTE; i++) sonnenOrt(6 + i / 4, sv).multiplyScalar(84).toArray(bp, i * 3);
  bg.setAttribute("position", new T.BufferAttribute(bp, 3)); bg.setAttribute("color", new T.BufferAttribute(bf, 3));
  const weg = new T.Points(bg, new T.PointsMaterial({ size: 5, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .9, depthWrite: false, toneMapped: false })); weg.visible = false; weg.frustumCulled = false; weg.renderOrder = -1; szene.add(weg);
  const wegMalen = h => { for (let i = 0; i < PUNKTE; i++) { const s = 6 + i / 4, da = s <= h; bf[i * 3] = 1; bf[i * 3 + 1] = da ? .8 : .95; bf[i * 3 + 2] = da ? .36 : .84; } bg.attributes.color.needsUpdate = true; };


  const a = new T.Color(), b = new T.Color();
  return {
    mitnehmen(p) { kuppel.position.copy(p); sterne.position.copy(p); weg.position.copy(p); },
    bahn(an) { weg.visible = an; },
    stellen(h, hof) {
      let i = 0; while (i < STUFEN.length - 2 && STUFEN[i + 1][0] <= h) i++;
      const A = STUFEN[i], B = STUFEN[i + 1], t = (h - A[0]) / (B[0] - A[0]);
      const farbe = (ziel, k) => ziel.copy(a.set(A[k]).lerp(b.set(B[k]), t)), zahl = k => A[k] + (B[k] - A[k]) * t;
      farbe(u.oben.value, 1); farbe(u.unten.value, 2); farbe(u.schein.value, 3);
      hof.himmelslicht.intensity = zahl(4) * 1.4; farbe(hof.himmelslicht.color, 5);
      hof.sonne.intensity = zahl(6); farbe(hof.sonne.color, 7);
      sterne.material.opacity = zahl(8); sterne.visible = zahl(8) > .02; u.nacht.value = zahl(8);
      const [x, zz] = richtung(sonnenGrad(h)), hoch = Math.sin((h - 6) / 12 * Math.PI);
      sonnenOrt(h, u.sonne.value); u.seit.value.set(-u.sonne.value.z, 0, u.sonne.value.x).normalize(); if (weg.visible) wegMalen(h);
      u.tag.value = Math.max(0, Math.min(1, (h - 5.6) / .3, (18.6 - h) / .3));
      /* Der Mond geht nach der Sonne auf und sinkt vor dem Morgen. Die Sterne wandern langsam mit. */
      const auf = (a, b) => { const q = Math.max(0, Math.min(1, (h - a) / (b - a))); return q * q * (3 - 2 * q); }, steht = h > 12 ? auf(18.2, 20.2) : 1 - auf(3.6, 5.2), [mx, mz] = richtung(205 - (1 - steht) * (h > 12 ? 24 : -24));
      u.mond.value.set(mx * .84, -.02 + .49 * steht, mz * .84).normalize(); u.mondHell.value = Math.min(1, steht * 3); sterne.rotation.y = -(h > 12 ? h - 24 : h) * .06;
      const hell = h > 5.4 && h < 18.9, l = Math.max(10, hoch * 58) * BOGEN;
      if (hell) hof.sonne.position.set(x * Math.cos(l), Math.sin(l), zz * Math.cos(l)); else hof.sonne.position.set(.45, .8, .4);
      hof.sonne.position.multiplyScalar(34).add(hof.sonne.target.position);
    }
  };
}
