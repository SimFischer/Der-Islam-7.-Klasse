// Zeichnet die Karten. Dasselbe Bild liegt in der Hand und auf dem 3D-Tisch.
import { ARTEN } from "./regeln.js";

const B = 260, H = 360;
const GRUND = { duerre: ["#F3A23C", "#6E1E0C"], sandsturm: ["#C98A45", "#3A1F0C"], brunnen: ["#3F9E9C", "#0A2B33"], sternkundiger: ["#3B4E9C", "#090F2C"] };

function achtstern(c, x, y, r, innen = .72) {
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    const w = i * Math.PI / 8, q = i % 2 ? r * innen : r;
    c.lineTo(x + Math.sin(w) * q, y - Math.cos(w) * q);
  }
  c.closePath();
}

export function kartenFlaeche(art, foto) {
  const f = document.createElement("canvas"); f.width = B * 2; f.height = H * 2;
  const c = f.getContext("2d"); c.scale(2, 2);
  const gold = c.createLinearGradient(0, 0, B, H); ["#8A5A1C", "#F6CF7C", "#B87A28", "#FBE3A0", "#8A5A1C"].forEach((f, i) => gold.addColorStop(i / 4, f)); c.fillStyle = gold; c.fillRect(0, 0, B, H); if (!art) { c.fillStyle = "#0E3F47"; c.fillRect(9, 9, B - 18, H - 18); }
  if (!art) {
    c.strokeStyle = "#F4B557"; c.lineWidth = 6; c.strokeRect(11, 11, B - 22, H - 22);
    achtstern(c, B / 2, H / 2, 86, .72); c.stroke(); achtstern(c, B / 2, H / 2, 46, .72); c.fillStyle = "#F4B557"; c.fill();
    return f;
  }
  const g = c.createRadialGradient(B / 2, 120, 10, B / 2, 140, 210); g.addColorStop(0, GRUND[art][0]); g.addColorStop(1, GRUND[art][1]);
  c.fillStyle = g; c.fillRect(12, 12, B - 24, 266);
  c.save(); c.beginPath(); c.rect(12, 12, B - 24, 266); c.clip(); c.globalAlpha = .22; c.strokeStyle = "#FBE3A0"; c.lineWidth = 2; for (const r of [70, 96, 122]) { achtstern(c, B / 2, 132, r, .78); c.stroke(); } c.globalAlpha = 1; if (foto) c.drawImage(foto, 12, 12, B - 24, 266); c.restore(); c.strokeStyle = "rgba(40,18,4,.7)"; c.lineWidth = 2; c.strokeRect(12, 12, B - 24, H - 24);
  c.fillStyle = "#FBF0DA"; c.fillRect(12, 284, B - 24, H - 296);
  c.fillStyle = "#2E211B"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 32px Philosopher, serif";
  c.fillText(ARTEN[art].name, B / 2, 317, B - 36);
  // Kleines Zeichen oben links: Angriff oder Hilfe
  c.fillStyle = ARTEN[art].angriff ? "#9C3B22" : "#1F5D66"; c.beginPath(); c.arc(38, 38, 19, 0, 7); c.fill();
  c.strokeStyle = "#FBF0DA"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath();
  if (ARTEN[art].angriff) { c.moveTo(38, 48); c.lineTo(38, 29); c.moveTo(30, 36); c.lineTo(38, 28); c.lineTo(46, 36); }
  else { c.moveTo(38, 29); c.lineTo(38, 47); c.moveTo(29, 38); c.lineTo(47, 38); }
  c.stroke();
  return f;
}
