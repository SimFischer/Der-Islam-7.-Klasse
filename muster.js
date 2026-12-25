/* Alle Muster werden beim Start auf eine Zeichenfläche gemalt und dann als
   Textur benutzt. Es gibt nur Ornamente, keine Schrift. */
import * as T from "./vendor/three/three.module.min.js";
import { bild, holz, platten, ziegel, putz } from "./kirchenstoffe.js";

const INNEN = .7654;
let same = 7;
export const zufall = () => (same = (same * 16807) % 2147483647) / 2147483647;

function flaeche(b, h, malen, { wiederholen = true } = {}) {
  const c = document.createElement("canvas");
  c.width = b; c.height = h;
  malen(c.getContext("2d"), b, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  if (wiederholen) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export function sternPfad(c, x, y, r, dreh = 0) {
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    const w = (i * 22.5 + dreh) * Math.PI / 180, l = i % 2 ? r * INNEN : r;
    c.lineTo(x + l * Math.cos(w), y + l * Math.sin(w));
  }
  c.closePath();
}

function koerner(c, b, h, menge, dunkel, hell, groesse = 3) {
  for (let i = 0; i < menge; i++) {
    c.fillStyle = zufall() < .5 ? dunkel : hell;
    const g = 1 + zufall() * groesse;
    c.fillRect(zufall() * b, zufall() * h, g * (1 + zufall() * 2), g);
  }
}

/* Sterne und Kreuze: das Muster lässt sich nahtlos aneinanderlegen. */
function sternKreuz(c, b, n, { kreuz, stern, kern, linie, strich }) {
  const z = b / n;
  c.fillStyle = kreuz; c.fillRect(0, 0, b, b);
  c.lineJoin = "round"; c.strokeStyle = linie; c.lineWidth = strich;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + .5) * z, y = (j + .5) * z;
    sternPfad(c, x, y, z / 2); c.fillStyle = stern; c.fill(); c.stroke();
    if (kern) { sternPfad(c, x, y, z * .24, 22.5); c.fillStyle = kern; c.fill(); c.lineWidth = strich * .7; c.stroke(); c.lineWidth = strich; }
  }
}

function maserung(c, b, h, grund = "#a5673a") {
  c.fillStyle = grund; c.fillRect(0, 0, b, h);
  for (let i = 0; i < 70; i++) {
    const y = zufall() * h, a = 3 + zufall() * 7, w = 1 + Math.floor(zufall() * 2);
    c.strokeStyle = zufall() < .6 ? "rgba(88,44,18,.22)" : "rgba(226,164,102,.25)";
    c.lineWidth = 1 + zufall() * 3;
    c.beginPath();
    for (let x = 0; x <= b; x += 16) c.lineTo(x, y + a * Math.sin(x / b * Math.PI * 2 * w + i));
    c.stroke();
  }
}

/* Text auf hellem Holz oder auf Farbe. Maße in Metern, die Schrift schrumpft, bis alles passt. */
export function tafelBild(text, b, h, { grund = "#f8e3bd", tinte = "#2e211b", rand = "#b98650", schrift = .105, holz = true } = {}) {
  const q = Math.min(560, 1024 / b), B = Math.round(b * q), H = Math.round(h * q);
  return flaeche(B, H, c => {
    c.fillStyle = grund; c.fillRect(0, 0, B, H);
    if (holz) for (let i = 0; i < 14; i++) { c.strokeStyle = "rgba(160,104,54,.13)"; c.lineWidth = 1 + zufall() * 2; const y = zufall() * H; c.beginPath(); for (let x = 0; x <= B; x += 20) c.lineTo(x, y + 4 * Math.sin(x / 90 + i)); c.stroke(); }
    c.strokeStyle = rand; c.lineWidth = 8; c.strokeRect(4, 4, B - 8, H - 8);
    let g = schrift * q, zeilen = [];
    const passt = () => {
      c.font = `700 ${g}px Philosopher, serif`; zeilen = [];
      for (const w of text.split(" ")) { if (w === "|") { zeilen.push(""); continue; } const z = zeilen[zeilen.length - 1]; if (z !== undefined && c.measureText(z + " " + w).width <= B - 32) zeilen[zeilen.length - 1] = (z + " " + w).trim(); else zeilen.push(w); }
      return zeilen.every(z => c.measureText(z).width <= B - 32) && zeilen.length * g * 1.1 <= H - 22;
    };
    while (!passt() && g > 12) g *= .95;
    c.fillStyle = tinte; c.textAlign = "center"; c.textBaseline = "middle";
    zeilen.forEach((z, i) => c.fillText(z, B / 2, H / 2 + (i - (zeilen.length - 1) / 2) * g * 1.1 + g * .04));
  }, { wiederholen: false });
}
/* Ein Brett mit Text auf der Vorderseite, ein einziger Zeichenaufruf */
export function brettMit(bild, b, h, t = .035) {
  const geo = new T.BoxGeometry(b, h, t), uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) if (i < 16 || i > 19) uv.setXY(i, .004, .5);
  const mat = new T.MeshBasicMaterial({ map: bild, toneMapped: false }); mat.userData.eigen = true;
  return new T.Mesh(geo, mat);
}
export const tafel = (text, b, h, mehr = {}) => brettMit(tafelBild(text, b, h, mehr), b, h, mehr.dicke);

/* Kachel mit einer Zeichnung aus raetsel.js und ihrem Text */
export function kachelBild(svg, text, fertig) {
  const t = flaeche(420, 420, c => {
    c.fillStyle = "#fbf0da"; c.fillRect(0, 0, 420, 420);
    c.strokeStyle = "#1f5d66"; c.lineWidth = 18; c.strokeRect(9, 9, 402, 402); c.strokeStyle = "#f4b557"; c.lineWidth = 5; c.strokeRect(24, 24, 372, 372);
    c.fillStyle = "#2e211b"; c.font = "700 54px Philosopher, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    const w = text.split(" "), z = w.length > 3 ? [w.slice(0, 3).join(" "), w.slice(3).join(" ")] : [text];
    z.forEach((s, i) => c.fillText(s, 210, (z.length > 1 ? 300 : 332) + i * 52, 356));
  }, { wiederholen: false });
  const img = new Image();
  img.onload = () => { t.image.getContext("2d").drawImage(img, 88, 36, 244, 213); t.needsUpdate = true; fertig(); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"540\" height=\"472\" "));
  return t;
}
/* Bilder für Gott in der Kirche: Hirtenstab, Burg, Licht, leeres Feld */
export function zeichenBild(art) {
  return flaeche(256, 256, c => {
    const g = c.createLinearGradient(0, 0, 0, 256), f = { stab: ["#8fb8b8", "#5e97a0"], burg: ["#f6d98a", "#e9b45e"], licht: ["#2c727a", "#1f5d66"], leer: ["#d9d2c4", "#cbc2b0"] }[art];
    g.addColorStop(0, f[0]); g.addColorStop(1, f[1]); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = "#4a4640"; c.lineWidth = 12; c.strokeRect(6, 6, 244, 244);
    c.lineCap = c.lineJoin = "round"; c.beginPath();
    if (art === "stab") { c.strokeStyle = "#6a3f20"; c.lineWidth = 17; c.moveTo(150, 218); c.lineTo(150, 88); c.arc(118, 88, 32, 0, Math.PI, true); c.stroke(); }
    if (art === "burg") { c.fillStyle = "#94502f"; c.fillRect(54, 100, 44, 112); c.fillRect(158, 100, 44, 112); c.fillRect(90, 134, 76, 78); for (const x of [54, 82, 158, 186]) c.fillRect(x, 80, 16, 26); for (const x of [98, 120, 142]) c.fillRect(x, 118, 14, 20); c.fillStyle = "#4a2412"; c.arc(128, 184, 17, Math.PI, 0); c.fill(); c.fillRect(111, 184, 34, 28); }
    if (art === "licht") { c.fillStyle = "#fbf0da"; c.fillRect(110, 132, 36, 84); c.fillStyle = "rgba(255,214,120,.35)"; c.arc(128, 94, 62, 0, 7); c.fill(); c.beginPath(); c.fillStyle = "#ffd36e"; c.moveTo(128, 50); c.quadraticCurveTo(158, 96, 128, 122); c.quadraticCurveTo(98, 96, 128, 50); c.fill(); }
    if (art === "leer") { c.setLineDash([16, 14]); c.strokeStyle = "#7a4526"; c.lineWidth = 6; c.strokeRect(34, 34, 188, 188); }
  }, { wiederholen: false });
}

export function musterBauen() {
  const m = {};

  /* Putz, Boden, Holz und Ziegel teilt sich die Moschee mit der Kirche. */
  m.putz = bild(putz()); m.stein = bild(platten()); m.holz = bild(holz()); m.backstein = bild(ziegel());

  m.kachel = flaeche(1024, 1024, (c, b) => {
    const z = b / 2; c.fillStyle = "#e6c88f"; c.fillRect(0, 0, b, b); c.lineJoin = c.lineCap = "round";
    /* Kreuze zwischen den Sternen: Ranken auf hellem Grund */
    for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) for (let k = 0; k < 4; k++) {
      c.save(); c.translate(i * z, j * z); c.rotate(k * Math.PI / 2); c.fillStyle = "#b4573a"; c.beginPath(); c.ellipse(0, -62, 15, 40, 0, 0, 7); c.fill(); c.fillStyle = "#2c727a"; for (const w of [-1, 1]) { c.beginPath(); c.ellipse(w * 26, -66, 8, 26, w * .5, 0, 7); c.fill(); } c.restore();
    }
    for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) { sternPfad(c, i * z, j * z, 26, 22.5); c.fillStyle = "#f4b557"; c.fill(); }
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = (i + .5) * z, y = (j + .5) * z, g = c.createRadialGradient(x - 60, y - 70, 20, x, y, z * .52); g.addColorStop(0, "#3a8a92"); g.addColorStop(1, (i + j) % 2 ? "#1d5a64" : "#20646d");
      sternPfad(c, x, y, z / 2 - 5); c.fillStyle = g; c.fill(); c.strokeStyle = "#fbf0da"; c.lineWidth = 13; c.stroke();
      sternPfad(c, x, y, z * .4); c.strokeStyle = "#8fc3c0"; c.lineWidth = 4; c.stroke();
      for (let k = 0; k < 8; k++) { c.save(); c.translate(x, y); c.rotate(k * Math.PI / 4); c.fillStyle = "#fbf0da"; c.beginPath(); c.moveTo(0, -z * .22); c.quadraticCurveTo(26, -z * .3, 0, -z * .385); c.quadraticCurveTo(-26, -z * .3, 0, -z * .22); c.fill(); c.fillStyle = "#c98a24"; c.beginPath(); c.arc(0, -z * .3, 8, 0, 7); c.fill(); c.restore(); }
      sternPfad(c, x, y, z * .23, 22.5); c.fillStyle = "#143f49"; c.fill(); c.strokeStyle = "#f4b557"; c.lineWidth = 8; c.stroke();
      sternPfad(c, x, y, z * .13); c.fillStyle = "#f4b557"; c.fill(); c.beginPath(); c.arc(x, y, 18, 0, 7); c.fillStyle = "#b4573a"; c.fill();
    }
    koerner(c, b, b, 2600, "rgba(10,30,36,.07)", "rgba(255,255,255,.09)", 3);
  });
  /* Helles Relief aus Sternen und Kreuzen */
  m.stuck = flaeche(512, 512, (c, b) => { sternKreuz(c, b, 2, { kreuz: "#d9ccb4", stern: "#efe5d2", kern: "#ded1ba", linie: "#ffffff", strich: 16 }); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { sternPfad(c, (i + .5) * 256, (j + .5) * 256, 30); c.fillStyle = "#fff"; c.fill(); } });
  m.marmor = flaeche(512, 512, (c, b, h) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, b, h);
    for (let i = 0; i < 26; i++) { const x0 = zufall() * b, y0 = zufall() * h, l = 120 + zufall() * 260, a = zufall() * 1.2 - .1; for (const dx of [-b, 0, b]) for (const dy of [-h, 0, h]) { c.strokeStyle = i % 3 ? "rgba(170,140,105,.16)" : "rgba(120,95,70,.17)"; c.lineWidth = 1 + (i % 4); c.beginPath(); for (let k = 0; k <= 12; k++) { const q = k / 12 * l; c.lineTo(x0 + dx + q * Math.cos(a) + 9 * Math.sin(k * 1.3 + i), y0 + dy + q * Math.sin(a) + 9 * Math.cos(k * 1.1 + i)); } c.stroke(); } }
    koerner(c, b, h, 900, "rgba(140,105,70,.10)", "rgba(255,255,255,.4)", 2);
  });
  /* Bemalung der Kuppel, von unten gesehen */
  m.kuppel = flaeche(1024, 1024, (c, b) => {
    const x = b / 2, g = c.createRadialGradient(x, x, 40, x, x, x); g.addColorStop(0, "#2f7f88"); g.addColorStop(.55, "#1f5d66"); g.addColorStop(1, "#174750"); c.fillStyle = g; c.fillRect(0, 0, b, b); c.lineJoin = "round";
    const kranz = (n, r1, r2, br, f, rand) => { for (let i = 0; i < n; i++) { c.save(); c.translate(x, x); c.rotate((i + .5) * Math.PI * 2 / n); c.beginPath(); c.moveTo(0, -r1); c.quadraticCurveTo(br, -(r1 + r2) / 2, 0, -r2); c.quadraticCurveTo(-br, -(r1 + r2) / 2, 0, -r1); c.fillStyle = f; c.fill(); c.lineWidth = 4; c.strokeStyle = rand; c.stroke(); c.restore(); } };
    kranz(24, 330, 505, 62, "#fbf0da", "#f4b557"); kranz(24, 370, 480, 30, "#2c727a", "#1f5d66"); kranz(16, 215, 345, 60, "#c98a24", "#fbe6be"); kranz(16, 245, 325, 26, "#94342a", "#f4b557"); kranz(8, 90, 230, 78, "#fbf0da", "#f4b557"); kranz(8, 120, 205, 36, "#2c727a", "#1f5d66");
    for (const [n, r, q] of [[24, 352, 11], [16, 232, 12], [48, 498, 8]]) for (let i = 0; i < n; i++) { const w = i * Math.PI * 2 / n; sternPfad(c, x + r * Math.cos(w), x + r * Math.sin(w), q); c.fillStyle = "#f4b557"; c.fill(); }
    sternPfad(c, x, x, 104); c.fillStyle = "#f4b557"; c.fill(); sternPfad(c, x, x, 80, 22.5); c.fillStyle = "#1f5d66"; c.fill(); sternPfad(c, x, x, 46); c.fillStyle = "#fbf0da"; c.fill();
  }, { wiederholen: false });
  /* Buntes Glas hinter dem Gitter der Fenster. Dasselbe Bild fällt als Licht auf den Teppich. */
  m.fenster = flaeche(512, 768, (c, b, h) => {
    c.fillStyle = "#000"; c.fillRect(0, 0, b, h); const k = h / 2, s = k * .34;
    c.beginPath(); c.moveTo(6, h - 6); c.lineTo(6, k); c.quadraticCurveTo(6, s, b / 2, 6); c.quadraticCurveTo(b - 6, s, b - 6, k); c.lineTo(b - 6, h - 6); c.closePath(); c.clip();
    c.fillStyle = "#ffb95e"; c.fillRect(0, 0, b, h); const f = ["#ffe9b8", "#ffd88c", "#6fc3c9", "#ffe9b8", "#ff9a5c", "#fff0cf", "#8fd0b8"];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const x = (i + .5) * 128, y = (j + .5) * 128; sternPfad(c, x, y, 66); c.fillStyle = "#1c120a"; c.fill(); sternPfad(c, x, y, 52); c.fillStyle = f[(i * 3 + j * 2 + i * j) % 7]; c.fill(); }
  }, { wiederholen: false });

  m.sockel = flaeche(256, 256, (c, b) => {
    c.fillStyle = "#e8d5ae"; c.fillRect(0, 0, b, b);
    const t = ["#23656e", "#2c727a", "#1f5d66", "#2a6b74"];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = t[(i * 3 + j * 5 + i * j) % 4]; c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    c.strokeStyle = "rgba(251,230,190,.28)"; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { sternPfad(c, i * 64 + 32, j * 64 + 32, 21); c.stroke(); }
  });

  m.teppich = flaeche(1024, 1024, (c, b, h) => {
    // Eine Wiederholung: 1,4 m breit und 2,4 m tief, also zwei Gebetsreihen.
    c.fillStyle = "#87342e"; c.fillRect(0, 0, b, h);
    for (let y = 0; y < h; y += 4) { c.fillStyle = y % 8 ? "rgba(60,10,8,.10)" : "rgba(255,190,150,.05)"; c.fillRect(0, y, b, 2); }
    for (let r = 0; r < 2; r++) {
      const y = r * h / 2;
      c.fillStyle = "#1f5d66"; c.fillRect(0, y, b, 60);
      c.fillStyle = "#e9c48a"; c.fillRect(0, y + 4, b, 7); c.fillRect(0, y + 49, b, 7);
      for (let i = 0; i < 16; i++) { sternPfad(c, (i + .5) * 64, y + 30, 15); c.fillStyle = "#f4b557"; c.fill(); }
      for (let i = 0; i < 2; i++) {
        const x = i * 512 + 256;
        /* Zwickel und Ranken im Bogen */
        c.fillStyle = "#66231f"; c.fillRect(x - 226, y + 72, 452, 410); c.fillStyle = "#8d362f"; c.beginPath(); c.moveTo(x - 190, y + 482); c.lineTo(x - 190, y + 250); c.quadraticCurveTo(x - 185, y + 160, x, y + 100); c.quadraticCurveTo(x + 185, y + 160, x + 190, y + 250); c.lineTo(x + 190, y + 482); c.fill();
        for (const w of [-1, 1]) { sternPfad(c, x + w * 188, y + 112, 26); c.fillStyle = "#e9c48a"; c.fill(); sternPfad(c, x + w * 188, y + 112, 15, 22.5); c.fillStyle = "#1f5d66"; c.fill();
          c.strokeStyle = "rgba(233,196,138,.55)"; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y + 462); c.bezierCurveTo(x + w * 170, y + 450, x + w * 160, y + 330, x + w * 60, y + 330); c.bezierCurveTo(x + w * 20, y + 330, x + w * 30, y + 390, x + w * 78, y + 380); c.stroke();
          for (const [u, v, a] of [[96, 436, .5], [140, 396, 1.2], [128, 346, 2.2], [70, 328, 2.8], [44, 364, .3]]) { c.save(); c.translate(x + w * u, y + v); c.rotate(w * a); c.fillStyle = "rgba(244,181,87,.7)"; c.beginPath(); c.ellipse(0, -11, 6, 13, 0, 0, 7); c.fill(); c.restore(); } }
        c.strokeStyle = "rgba(233,196,138,.75)"; c.lineWidth = 7;
        c.beginPath(); c.moveTo(x - 190, y + 480); c.lineTo(x - 190, y + 250);
        c.quadraticCurveTo(x - 185, y + 160, x, y + 100); c.quadraticCurveTo(x + 185, y + 160, x + 190, y + 250); c.lineTo(x + 190, y + 480); c.stroke();
        sternPfad(c, x, y + 215, 38); c.fillStyle = "#b4573a"; c.fill(); c.lineWidth = 4; c.stroke();
      }
    }
  });

  m.tuer = flaeche(512, 1024, (c, b, h) => {
    maserung(c, b, h, "#8a4d29");
    const feld = (x, y, w, k, stern) => {
      c.fillStyle = "rgba(60,28,10,.45)"; c.fillRect(x, y, w, k);
      c.fillStyle = "#97562e"; c.fillRect(x + 10, y + 10, w - 16, k - 16);
      c.save(); c.beginPath(); c.rect(x + 16, y + 16, w - 28, k - 28); c.clip();
      c.lineJoin = "round";
      const cx = x + w / 2, cy = y + k / 2;
      for (const [f, l, d] of [["#5a2d14", 13, 3], ["#c98b50", 7, 0]]) {
        c.strokeStyle = f; c.lineWidth = l;
        for (const r of [stern, stern * .62, stern * .3]) { sternPfad(c, cx + d, cy + d, r, r === stern * .62 ? 22.5 : 0); c.stroke(); }
        for (let i = 0; i < 8; i++) {
          const w2 = i * Math.PI / 4;
          c.beginPath(); c.moveTo(cx + d + stern * Math.cos(w2), cy + d + stern * Math.sin(w2)); c.lineTo(cx + d + stern * 3 * Math.cos(w2), cy + d + stern * 3 * Math.sin(w2)); c.stroke();
        }
      }
      c.restore();
    };
    feld(52, 60, b - 104, 330, 150);
    feld(52, 430, b - 104, 200, 80);
    feld(52, 670, b - 104, 300, 130);
    c.strokeStyle = "#5a2d14"; c.lineWidth = 12; c.strokeRect(4, 4, b - 8, h - 8);
  }, { wiederholen: false });

  m.schnitzerei = flaeche(256, 256, (c, b) => {
    maserung(c, b, b, "#96572e");
    c.strokeStyle = "#5a2d14"; c.lineWidth = 12; c.strokeRect(6, 6, b - 12, b - 12);
    for (const [f, l] of [["#5a2d14", 11], ["#c98b50", 5]]) { c.strokeStyle = f; c.lineWidth = l; for (const r of [100, 62, 30]) { sternPfad(c, b / 2, b / 2, r, r === 62 ? 22.5 : 0); c.stroke(); } }
  }, { wiederholen: false });

  m.gebetsteppich = flaeche(512, 768, (c, b, h) => {
    c.fillStyle = "#1f5d66"; c.fillRect(0, 0, b, h);
    c.strokeStyle = "#e9c48a"; c.lineWidth = 9; c.strokeRect(18, 18, b - 36, h - 36); c.strokeRect(84, 84, b - 168, h - 168);
    for (let i = 0; i < 6; i++) for (const y of [51, h - 51]) { sternPfad(c, 51 + i * (b - 102) / 5, y, 24); c.fillStyle = "#f4b557"; c.fill(); }
    for (let i = 1; i < 9; i++) for (const x of [51, b - 51]) { sternPfad(c, x, 51 + i * (h - 102) / 9, 20); c.fillStyle = i % 2 ? "#fbe6be" : "#f4b557"; c.fill(); }
    c.beginPath(); c.moveTo(120, h - 110); c.lineTo(120, 330); c.quadraticCurveTo(130, 230, b / 2, 130); c.quadraticCurveTo(b - 130, 230, b - 120, 330); c.lineTo(b - 120, h - 110); c.closePath();
    c.fillStyle = "#2c727a"; c.fill(); c.lineWidth = 10; c.stroke();
    sternPfad(c, b / 2, 330, 46); c.fillStyle = "#e9c48a"; c.fill();
  }, { wiederholen: false });

  m.namenskachel = flaeche(512, 512, (c, b) => {
    sternKreuz(c, b, 5, { kreuz: "#e9cf9d", stern: "#2c727a", kern: null, linie: "#fbf0da", strich: 4 });
    c.lineWidth = 12; c.strokeStyle = "#1f5d66"; c.strokeRect(6, 6, b - 12, b - 12);
    sternPfad(c, b / 2, b / 2, 215); c.fillStyle = "#fbf0da"; c.fill(); c.lineWidth = 9; c.stroke();
    sternPfad(c, b / 2, b / 2, 194); c.lineWidth = 3; c.strokeStyle = "#f4b557"; c.stroke();
  }, { wiederholen: false });

  m.ziegel = flaeche(256, 256, (c, b) => {
    c.fillStyle = "#8f3f2c"; c.fillRect(0, 0, b, b);
    const f = ["#b35339", "#a84c34", "#bb5d42"];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = f[(x * 2 + y) % 3]; c.fillRect(x * 64 + 3, y * 64, 58, 54); c.fillStyle = "rgba(255,200,170,.22)"; c.fillRect(x * 64 + 10, y * 64, 12, 54); }
  });

  m.karte = flaeche(512, 512, (c, b) => {
    c.scale(b / 250, b / 250);
    c.fillStyle = "#2c727a"; c.fillRect(0, 0, 250, 250);
    c.fillStyle = "#fbe6be"; c.strokeStyle = "#7a4526"; c.lineWidth = .8;
    const land = new Path2D(KARTE.land); c.fill(land); c.stroke(land);
    c.fillStyle = "#2c727a"; c.fill(new Path2D(KARTE.see));
    c.fillStyle = "#b4573a"; c.strokeStyle = "#fbf0da"; c.lineWidth = 2;
    c.beginPath(); c.arc(KARTE.hier[0], KARTE.hier[1], 7, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#2e211b"; c.fillRect(KARTE.mekka[0] - 7, KARTE.mekka[1] - 7, 14, 14); c.strokeRect(KARTE.mekka[0] - 7, KARTE.mekka[1] - 7, 14, 14);
  }, { wiederholen: false });

  /* Weicher dunkler Saum für Ecken und unter Möbeln */
  m.saum = flaeche(128, 128, (c, b) => {
    const g = c.createLinearGradient(0, b, 0, 0); g.addColorStop(0, "rgba(46,20,8,.5)"); g.addColorStop(.4, "rgba(46,20,8,.16)"); g.addColorStop(1, "rgba(46,20,8,0)");
    c.fillStyle = g; c.fillRect(0, 0, b, b);
  }, { wiederholen: false });
  m.fleck = flaeche(128, 128, (c, b) => {
    const g = c.createRadialGradient(64, 64, 18, 64, 64, 64); g.addColorStop(0, "rgba(40,16,8,.55)"); g.addColorStop(1, "rgba(40,16,8,0)");
    c.fillStyle = g; c.fillRect(0, 0, b, b);
  }, { wiederholen: false });
  m.schein = flaeche(128, 128, (c, b) => {
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, "rgba(255,240,190,1)"); g.addColorStop(.3, "rgba(255,206,120,.45)"); g.addColorStop(1, "rgba(255,190,90,0)");
    c.fillStyle = g; c.fillRect(0, 0, b, b);
  }, { wiederholen: false });
  m.wegstern = flaeche(256, 256, (c, b) => {
    const g = c.createRadialGradient(128, 128, 30, 128, 128, 126); g.addColorStop(0, "rgba(255,222,140,.75)"); g.addColorStop(1, "rgba(255,200,100,0)");
    c.fillStyle = g; c.fillRect(0, 0, b, b);
    sternPfad(c, 128, 128, 88); c.fillStyle = "rgba(255,214,128,.92)"; c.fill(); c.lineWidth = 7; c.strokeStyle = "#7a4526"; c.stroke();
    sternPfad(c, 128, 128, 44, 22.5); c.fillStyle = "#fff6dc"; c.fill();
  }, { wiederholen: false });

  return m;
}
