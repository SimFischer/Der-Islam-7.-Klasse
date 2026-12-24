/* Alle Muster werden beim Start auf eine Zeichenfläche gemalt und dann als
   Textur benutzt. Es gibt nur Ornamente, keine Schrift. */
import * as T from "./vendor/three/three.module.min.js";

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
  t.anisotropy = 4;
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
  const mat = new T.MeshBasicMaterial({ map: bild }); mat.userData.eigen = true;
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

  m.putz = flaeche(512, 512, (c, b, h) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, b, h);
    for (let i = 0; i < 60; i++) {
      const x = zufall() * b, y = zufall() * h, r = 30 + zufall() * 80;
      for (const dx of [-b, 0, b]) for (const dy of [-h, 0, h]) {
        const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, i % 2 ? "rgba(214,172,120,.09)" : "rgba(255,255,255,.2)"); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
    koerner(c, b, h, 1500, "rgba(150,105,60,.12)", "rgba(255,255,255,.35)", 2);
  });

  m.stein = flaeche(1024, 1024, (c, b, h) => {
    c.fillStyle = "#a98b67"; c.fillRect(0, 0, b, h);
    const farben = ["#e6c597", "#dfb98a", "#e9cda6", "#d8b083", "#e2c3a0", "#d5ab86"], reihe = h / 8;
    for (let r = 0; r < 8; r++) {
      let x = (r % 2) * -70, rand = x;
      const breiten = r % 2 ? [190, 240, 170, 230, 194] : [230, 180, 250, 164, 200];
      breiten.forEach((w, i) => {
        // Das erste Stück läuft über den Rand und wird rechts fortgesetzt.
        for (const d of [0, b]) {
          c.fillStyle = farben[(r * 3 + i) % 6];
          c.fillRect(x + d + 3, r * reihe + 3, w - 6, reihe - 6);
          c.strokeStyle = "rgba(255,240,214,.55)"; c.lineWidth = 3;
          c.beginPath(); c.moveTo(x + d + 6, r * reihe + reihe - 8); c.lineTo(x + d + 6, r * reihe + 6); c.lineTo(x + d + w - 8, r * reihe + 6); c.stroke();
        }
        x += w;
      });
    }
    koerner(c, b, h, 5000, "rgba(120,80,45,.13)", "rgba(255,245,225,.2)", 3);
  });

  m.holz = flaeche(512, 256, (c, b, h) => maserung(c, b, h, "#ffffff"));
  // Die Maserung auf Weiß, damit jedes Teil seine eigene Holzfarbe bekommt.

  m.kachel = flaeche(512, 512, (c, b) => {
    sternKreuz(c, b, 2, { kreuz: "#e9cf9d", stern: "#2c727a", kern: "#1f5d66", linie: "#fbf0da", strich: 7 });
    koerner(c, b, b, 900, "rgba(20,50,56,.10)", "rgba(255,255,255,.12)", 3);
  });

  m.sockel = flaeche(256, 256, (c, b) => {
    c.fillStyle = "#e8d5ae"; c.fillRect(0, 0, b, b);
    const t = ["#23656e", "#2c727a", "#1f5d66", "#2a6b74"];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = t[(i * 3 + j * 5 + i * j) % 4]; c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    c.strokeStyle = "rgba(251,230,190,.28)"; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { sternPfad(c, i * 64 + 32, j * 64 + 32, 21); c.stroke(); }
  });

  m.teppich = flaeche(1024, 1024, (c, b, h) => {
    // Eine Wiederholung: 1,4 m breit und 2,4 m tief, also zwei Gebetsreihen.
    c.fillStyle = "#94342a"; c.fillRect(0, 0, b, h);
    for (let y = 0; y < h; y += 4) { c.fillStyle = y % 8 ? "rgba(60,10,8,.10)" : "rgba(255,190,150,.05)"; c.fillRect(0, y, b, 2); }
    for (let r = 0; r < 2; r++) {
      const y = r * h / 2;
      c.fillStyle = "#1f5d66"; c.fillRect(0, y, b, 60);
      c.fillStyle = "#e9c48a"; c.fillRect(0, y + 4, b, 7); c.fillRect(0, y + 49, b, 7);
      for (let i = 0; i < 16; i++) { sternPfad(c, (i + .5) * 64, y + 30, 15); c.fillStyle = "#f4b557"; c.fill(); }
      for (let i = 0; i < 2; i++) {
        const x = i * 512 + 256;
        c.strokeStyle = "rgba(233,196,138,.75)"; c.lineWidth = 7;
        c.beginPath(); c.moveTo(x - 190, y + 480); c.lineTo(x - 190, y + 250);
        c.quadraticCurveTo(x - 185, y + 160, x, y + 100); c.quadraticCurveTo(x + 185, y + 160, x + 190, y + 250); c.lineTo(x + 190, y + 480); c.stroke();
        sternPfad(c, x, y + 215, 38); c.fillStyle = "#b4573a"; c.fill(); c.lineWidth = 4; c.stroke();
      }
    }
  });

  m.gitter = flaeche(512, 1024, (c, b, h) => {
    c.clearRect(0, 0, b, h);
    c.lineJoin = "miter";
    const z = b / 4;
    for (const [farbe, breite] of [["#5b3018", 21], ["#96592f", 14]]) {
      c.strokeStyle = farbe; c.lineWidth = breite;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { sternPfad(c, (i + .5) * z, (j + .5) * z, z / 2); c.stroke(); }
      for (let i = 0; i <= 4; i++) for (let j = 0; j <= 8; j++) { c.strokeRect(i * z - 13, j * z - 13, 26, 26); }
    }
  }, { wiederholen: false });

  m.licht = flaeche(512, 512, (c, b) => {
    c.clearRect(0, 0, b, b);
    c.save();
    c.beginPath(); c.moveTo(20, 20); c.lineTo(300, 20); c.quadraticCurveTo(440, 60, 496, b / 2); c.quadraticCurveTo(440, b - 60, 300, b - 20); c.lineTo(20, b - 20); c.closePath(); c.clip();
    const z = b / 4;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      sternPfad(c, (i + .5) * z, (j + .5) * z, z * .42); c.fillStyle = "rgba(255,214,140,.95)"; c.fill();
    }
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) {
      c.save(); c.translate(i * z, j * z); c.rotate(Math.PI / 4); c.fillStyle = "rgba(255,204,126,.6)"; c.fillRect(-20, -20, 40, 40); c.restore();
    }
    c.restore();
  }, { wiederholen: false });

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

  m.backstein = flaeche(512, 512, (c, b, h) => {
    c.fillStyle = "#d9b79a"; c.fillRect(0, 0, b, h);
    const f = ["#b4573a", "#a94f35", "#bd6243", "#a04a32", "#b85c40"], r = h / 16, w = b / 4;
    for (let y = 0; y < 16; y++) for (let x = -1; x < 4; x++) { c.fillStyle = f[((x + 4) % 4 * 7 + y * 3) % 5]; c.fillRect(x * w + (y % 2 ? w / 2 : 0) + 2, y * r + 2, w - 4, r - 4); if (y % 2 && x === -1) c.fillRect(3.5 * w + 2, y * r + 2, w - 4, r - 4); }
    koerner(c, b, h, 1200, "rgba(70,20,10,.12)", "rgba(255,210,180,.14)", 3);
  });

  m.ziegel = flaeche(256, 256, (c, b) => {
    c.fillStyle = "#8f3f2c"; c.fillRect(0, 0, b, b);
    const f = ["#b35339", "#a84c34", "#bb5d42"];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = f[(x * 2 + y) % 3]; c.fillRect(x * 64 + 3, y * 64, 58, 54); c.fillStyle = "rgba(255,200,170,.22)"; c.fillRect(x * 64 + 10, y * 64, 12, 54); }
  });

  m.kirchenfenster = flaeche(256, 512, (c, b, h) => {
    const f = ["#f6d98a", "#e9b45e", "#f8e9bd", "#8fb8b8", "#5e97a0", "#d98a5c", "#f3cf79"];
    c.lineWidth = 5; c.strokeStyle = "#4a4640";
    for (let y = 0; y < 10; y++) for (let x = 0; x < 4; x++) {
      const v = (a, d) => [a * 64 + (a % 4 ? 16 * Math.sin(a * 5 + d * 3) : 0), d * h / 10 + (a % 2 ? 12 : -8) * (d % 10 ? 1 : 0)];
      const p = [v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)];
      c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); c.fillStyle = f[(x * 3 + y * 5 + x * y) % 7]; c.fill(); c.stroke();
    }
  }, { wiederholen: false });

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
