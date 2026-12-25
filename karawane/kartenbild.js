// Zeichnet die Karten. Dasselbe Bild liegt in der Hand, im Album und auf dem 3D-Tisch.
import { KARTEN, RAENGE, rangVon } from "./karten.js";

const B = 260, H = 360;
const GRUND = { glaube: ["#4FA58C", "#0B3730"], geschichte: ["#D08A4A", "#4A1B12"], gemeinsam: ["#C9708C", "#3A1030"], orte: ["#D9B25E", "#4F3410"], wissen: ["#4A62B4", "#0A1133"], handel: ["#D07C5E", "#421418"] };
const EIGEN = { duerre: ["#F3A23C", "#6E1E0C"], sandsturm: ["#C98A45", "#3A1F0C"], brunnen: ["#3F9E9C", "#0A2B33"], oase: ["#3F9E9C", "#0A2B33"], raeuber: ["#A85C50", "#2A0C10"] };
export const ZEICHEN = art => { const k = KARTEN[art]; return k.angriff ? "angriff" : k.wissen || k.frage ? "frage" : k.ort ? "ort" : k.ware ? "ware" : "hilfe"; };
const ZFARBE = { angriff: "#9C3B22", frage: "#1F5D66", ort: "#7A5416", ware: "#A86A12", hilfe: "#2E6B3C" };

function achtstern(c, x, y, r, innen = .72) {
  c.beginPath();
  for (let i = 0; i < 16; i++) { const w = i * Math.PI / 8, q = i % 2 ? r * innen : r; c.lineTo(x + Math.sin(w) * q, y - Math.cos(w) * q); }
  c.closePath();
}

// Rahmen, Schild und Sterne zeigen die Seltenheit
const RAHMEN = {
  gewoehnlich: { gold: ["#5B4433", "#A98362", "#765640", "#B8926E", "#5B4433"], schild: "#6B4E3A", schrift: "#FBF0DA" },
  schatz: { gold: ["#0C4A4E", "#58D6C4", "#14767A", "#A8F2E4", "#0C4A4E"], schild: "#0F6266", schrift: "#E6FFF9" },
  selten: { gold: ["#2C5AA0", "#B9DBFF", "#3E78C8", "#E4F2FF", "#2C5AA0"], schild: "#2455A0", schrift: "#EAF4FF" },
  episch: { gold: ["#4B1487", "#D9A0FF", "#7A2BC4", "#F0D2FF", "#4B1487"], schild: "#5E1E9E", schrift: "#F8EAFF" },
  legendaer: { gold: ["#B56A08", "#FFE27A", "#F0A21C", "#FFF6C8", "#B56A08"], schild: "#7A3E00", schrift: "#FFF0B4" }
};
export const RANDFARBE = { gewoehnlich: "#9A7658", schatz: "#3FC4B4", selten: "#6CA6F0", episch: "#A95AE6", legendaer: "#FFC233" };

export function kartenFlaeche(art, foto) {
  const f = document.createElement("canvas"); f.width = B * 1.5; f.height = H * 1.5;
  const c = f.getContext("2d"); c.scale(1.5, 1.5);
  const gold = c.createLinearGradient(0, 0, B, H); const rang = art && rangVon(art), RA = RAHMEN[rang]; (RA?.gold || ["#8A5A1C", "#F6CF7C", "#B87A28", "#FBE3A0", "#8A5A1C"]).forEach((x, i) => gold.addColorStop(i / 4, x)); c.fillStyle = gold; c.fillRect(0, 0, B, H);
  if (!art) {
    c.fillStyle = "#0E3F47"; c.fillRect(9, 9, B - 18, H - 18); c.strokeStyle = "#F4B557"; c.lineWidth = 6; c.strokeRect(11, 11, B - 22, H - 22);
    achtstern(c, B / 2, H / 2, 86); c.stroke(); achtstern(c, B / 2, H / 2, 46); c.fillStyle = "#F4B557"; c.fill(); return f;
  }
  const k = KARTEN[art], [hell, dunkel] = EIGEN[art] || GRUND[k.gruppe], g = c.createRadialGradient(B / 2, 120, 10, B / 2, 140, 210); g.addColorStop(0, hell); g.addColorStop(1, dunkel);
  c.fillStyle = g; c.fillRect(12, 12, B - 24, 266);
  c.save(); c.beginPath(); c.rect(12, 12, B - 24, 266); c.clip(); if (rang === "legendaer" || rang === "episch") { c.fillStyle = rang === "episch" ? "rgba(225,160,255,.28)" : "rgba(255,226,130,.4)"; for (let i = 0; i < 16; i++) { const w = i * Math.PI / 8; c.beginPath(); c.moveTo(B / 2, 140); c.lineTo(B / 2 + Math.cos(w - .09) * 260, 140 + Math.sin(w - .09) * 260); c.lineTo(B / 2 + Math.cos(w + .09) * 260, 140 + Math.sin(w + .09) * 260); c.fill(); } }
  c.globalAlpha = .22; c.strokeStyle = "#FBE3A0"; c.lineWidth = 2; for (const r of [70, 96, 122]) { achtstern(c, B / 2, 132, r, .78); c.stroke(); } c.globalAlpha = 1; if (foto) c.drawImage(foto, 12, 12, B - 24, 266); c.restore();
  c.strokeStyle = "rgba(40,18,4,.7)"; c.lineWidth = 2; c.strokeRect(12, 12, B - 24, H - 24);
  c.fillStyle = "#FBF0DA"; c.fillRect(12, 284, B - 24, H - 296);
  c.fillStyle = "#2E211B"; c.textAlign = "center"; c.textBaseline = "middle"; const worte = k.name.split(" ");
  if (k.name.length > 16) { c.font = "700 25px Philosopher, serif"; const m = Math.ceil(worte.length / 2); c.fillText(worte.slice(0, m).join(" "), B / 2, 307, B - 30); c.fillText(worte.slice(m).join(" "), B / 2, 332, B - 30); }
  else { c.font = "700 32px Philosopher, serif"; c.fillText(k.name, B / 2, 321, B - 36); }
  // Schild mit der Seltenheit zwischen Bild und Name, darauf ein bis vier Sterne; der Glaubensschatz trägt einen einzelnen großen
  const wort = RAENGE[rang].name, n = RAENGE[rang].sterne, voll = rang === "legendaer" || rang === "episch"; c.font = "700 17px Philosopher, serif"; const breit = c.measureText(wort).width + (n || 1) * 17 + 34;
  c.fillStyle = RA.schild; c.strokeStyle = RA.gold[3]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(B / 2 - breit / 2, 280); c.lineTo(B / 2 - breit / 2 + 11, 267); c.lineTo(B / 2 + breit / 2 - 11, 267); c.lineTo(B / 2 + breit / 2, 280); c.lineTo(B / 2 + breit / 2 - 11, 293); c.lineTo(B / 2 - breit / 2 + 11, 293); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = RA.schrift; c.textAlign = "left"; const links = B / 2 - breit / 2 + 18; for (let i = 0; i < (n || 1); i++) { achtstern(c, links + 6 + i * 17, 280, n ? 7.5 : 9, .6); c.fill(); } c.fillText(wort, links + (n || 1) * 17 + 2, 281); c.textAlign = "center";
  if (voll) for (const [x, y] of [[B - 15, 15], [15, H - 15], [B - 15, H - 15], [15, 15]]) { achtstern(c, x, y, 13, .62); c.fillStyle = RA.schrift; c.fill(); c.strokeStyle = RA.schild; c.lineWidth = 2; c.stroke(); }
  // Kleines Zeichen oben links: Pfeil = Angriff, Fragezeichen = Frage, Haus = Ort, Sack = Ware, Plus = Hilfe
  const z = ZEICHEN(art); c.fillStyle = ZFARBE[z]; c.beginPath(); c.arc(40, 40, 22, 0, 7); c.fill(); c.strokeStyle = "#FBF0DA"; c.lineWidth = 2.5; c.stroke(); c.fillStyle = "#FBF0DA"; c.lineWidth = 5; c.lineCap = c.lineJoin = "round"; c.beginPath();
  if (z === "angriff") { c.moveTo(40, 51); c.lineTo(40, 30); c.moveTo(31, 38); c.lineTo(40, 29); c.lineTo(49, 38); c.stroke(); }
  else if (z === "frage") { c.font = "700 32px Philosopher, serif"; c.fillText("?", 40, 41); }
  else if (z === "ort") { c.moveTo(29, 41); c.lineTo(40, 28); c.lineTo(51, 41); c.lineTo(48, 41); c.lineTo(48, 51); c.lineTo(32, 51); c.lineTo(32, 41); c.closePath(); c.fill(); }
  else if (z === "ware") { c.arc(40, 44, 9.5, 0, 7); c.fill(); c.beginPath(); c.moveTo(35, 29); c.lineTo(45, 29); c.lineTo(42, 37); c.lineTo(38, 37); c.closePath(); c.fill(); }
  else { c.moveTo(40, 30); c.lineTo(40, 50); c.moveTo(30, 40); c.lineTo(50, 40); c.stroke(); }
  return f;
}
