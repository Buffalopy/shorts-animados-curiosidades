// Desenhos proprios: rinoceronte, cedulas, placas e cartazes.
import * as THREE from "three";
import { art } from "./stage";
import { INK, Pen, bodyFront, FrontOpts, Outfit } from "./base/toon";
import { ctex } from "./base/paint";

export const gente = (o: Outfit, f: FrontOpts = {}) => art("g" + JSON.stringify([o, f]), 600, 1000, 1.2, (p) => bodyFront(p, o, { mode: "stand", ...f }));

type P2 = [number, number];
const spline = (pts: P2[], n = 10) => { const out: P2[] = [], L = pts.length; for (let i = 0; i < L; i++) { const [a, b, c, d] = [pts[(i + L - 1) % L], pts[i], pts[(i + 1) % L], pts[(i + 2) % L]]; for (let j = 0; j < n; j++) { const t = j / n; out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as P2); } } return out; };
export const rino = (o: { faixa?: boolean; humor?: "tedio" | "feliz" | "susto"; pisca?: boolean } = {}) => art("rino" + JSON.stringify(o), 1100, 900, 1.8, (p) => {
  const { faixa = true, humor = "tedio", pisca = false } = o, L = -2.2, c = "#a7abbd", s = "#5e5f80", far = "#74768f";
  const part = (pts: P2[], base = c, R = 260, w = 15, sm = true) => { const q = sm ? spline(pts) : pts; p.shadedFill(q, base, s, L, R, 0.4, 0.75, 1.3); p.inkRing(q, w, 1.1, 0.5); return q; };
  const leg = (x: number, y: number, base: string) => { part([[x - 62, y], [x + 62, y], [x + 52, 760], [x + 60, 845], [x, 862], [x - 62, 845], [x - 50, 740]], base, 190); for (const d of [-32, 6, 42]) p.ell(x + d, 844, 17, 15, "#e8dcc6", 7, 180, 360); p.arc(x, 745, 40, 12, 20, 160, 6); };
  p.stroke([[930, 450], [1000, 505], [1005, 590], [985, 640]], 18); p.poly(spline([[985, 620], [1018, 665], [990, 715], [962, 668]]), INK, 0);
  leg(470, 590, far); leg(850, 590, far);
  const corpo = part([[420, 285], [610, 225], [830, 255], [950, 390], [945, 560], [860, 670], [660, 710], [470, 680], [380, 560], [370, 390]], c, 400, 17);
  p.clip(corpo, () => { p.arc(800, 480, 150, 190, 110, 250, 7, "#6d6f8a"); p.arc(480, 470, 110, 170, -60, 70, 7, "#6d6f8a");
    for (let i = 0; i < 90; i++) { const x = 400 + ((i * 197) % 540), y = 300 + ((i * 113) % 380); p.ell(x, y, 3 + (i % 4), 2 + (i % 3), "#8b8ea4", 0); }
    p.ell(640, 690, 260, 60, "rgba(60,50,90,.35)", 0); });
  if (faixa) { p.clip(corpo, () => { p.band([[575, 215], [660, 440], [790, 715]], "#2f9e5b", 105, 10); p.band([[578, 215], [662, 440], [794, 715]], "#ffd23f", 34, 3); });
    p.ell(668, 470, 66, 66, "#ffd23f", 11); p.ell(668, 470, 45, 45, "#f2a93b", 7);
    const st: P2[] = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 15 : 36; st.push([668 + Math.cos(a) * r, 470 + Math.sin(a) * r]); } p.poly(st, "#fff6c9", 5);
    p.poly([[625, 525], [655, 540], [625, 615], [612, 585], [585, 590]], "#d9453f", 8); p.poly([[690, 540], [722, 522], [760, 585], [730, 585], [720, 615]], "#d9453f", 8); }
  leg(560, 620, c); leg(765, 625, c);
  part([[395, 190], [430, 60], [480, 120], [490, 230]], far, 120, 13);
  part([[455, 270], [470, 360], [450, 480], [370, 575], [280, 600], [180, 640], [85, 610], [60, 520], [110, 465], [190, 430], [235, 340], [300, 245], [390, 215]], c, 300, 17);
  const orelha = part([[300, 250], [275, 120], [290, 70], [345, 125], [385, 235]], c, 120, 14); p.clip(orelha, () => p.poly(spline([[320, 240], [297, 135], [305, 115], [345, 160], [355, 230]]), "#d98f9c", 6));
  const chifre = spline([[100, 480], [60, 380], [42, 255], [62, 238], [115, 330], [185, 425], [150, 475]]); p.shadedFill(chifre, "#fff2d2", "#c2a077", L, 150, 0.4, 0.7, 1.2); p.inkRing(chifre, 14, 1.1, 0.5);
  const c2 = spline([[190, 420], [188, 340], [210, 295], [232, 360], [262, 415], [225, 435]]); p.shadedFill(c2, "#fff2d2", "#c2a077", L, 90, 0.4, 0.7, 1.2); p.inkRing(c2, 12, 1.1, 0.5);
  for (const d of [0, 22, 44]) { p.arc(100 + d * 0.4, 395 + d, 40, 18, 30, 130, 4, "#b89a70"); }
  const ex = 290, ey = 408;
  p.arc(ex, ey - 4, 66, 62, 195, 335, 7, "#6d6f8a");
  if (pisca || humor === "feliz") p.arc(ex, ey + 18, 40, 30, 200, 340, 13);
  else if (humor === "susto") { p.ell(ex, ey, 52, 58, "#fff", 10); p.dot(ex - 8, ey + 4, 14); }
  else { p.ell(ex, ey, 46, 40, "#fff", 10); p.dot(ex - 8, ey + 10, 17); p.poly([[ex - 50, ey - 4], [ex - 38, ey - 40], [ex, ey - 48], [ex + 40, ey - 34], [ex + 50, ey - 4]], "#9296ab", 9); }
  p.stroke([[ex - 55, ey - 62], [ex + 40, ey - 72]], 13);
  p.ell(108, 525, 13, 21, INK, 0, 0, 360, 25); p.arc(110, 520, 28, 34, 190, 300, 6);
  if (humor === "susto") p.ell(175, 592, 34, 26, "#6a2434", 10); else p.arc(170, 560, 75, 38, 40, 140, 11);
  p.ell(355, 505, 40, 22, "rgba(230,120,140,.55)", 0);
  for (const d of [0, 20, 40]) p.arc(455 + d, 330 + d * 1.6, 26, 60, 140, 220, 5, "#6d6f8a");
});

const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
/** placa pintada com moldura, parafusos e letras com sombra */
export const placa = (texto: string, o: { w?: number; h?: number; fundo?: string; letra?: string; borda?: string; sub?: string } = {}) => {
  const { w = 1024, h = 320, fundo = "#7d2f2a", letra = "#ffe3a1", borda = "#e0aa4f", sub } = o;
  return ctex("placa" + texto + JSON.stringify(o), w, h, (g) => {
    g.fillStyle = "#2b1a18"; rr(g, 0, 0, w, h, 34); g.fill();
    g.fillStyle = borda; rr(g, 12, 12, w - 24, h - 24, 26); g.fill();
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, fundo); gr.addColorStop(1, "#00000055"); g.fillStyle = fundo; rr(g, 34, 34, w - 68, h - 68, 16); g.fill(); g.fillStyle = gr; g.globalAlpha = 0.45; g.fill(); g.globalAlpha = 1;
    for (const [x, y] of [[23, 23], [w - 23, 23], [23, h - 23], [w - 23, h - 23]]) { g.fillStyle = "#5a3d1e"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }
    let s = h * (sub ? 0.42 : 0.54); g.font = `900 ${s}px Georgia, 'DejaVu Serif', serif`; const mw = g.measureText(texto).width; if (mw > w * 0.84) s *= (w * 0.84) / mw;
    g.font = `900 ${s}px Georgia, 'DejaVu Serif', serif`; g.textAlign = "center"; g.textBaseline = "middle"; const ty = sub ? h * 0.42 : h * 0.52;
    g.fillStyle = "#24120f"; g.fillText(texto, w / 2 + 6, ty + 7); g.fillStyle = letra; g.fillText(texto, w / 2, ty);
    if (sub) { g.font = `700 ${h * 0.15}px Georgia, 'DejaVu Serif', serif`; g.fillText(sub, w / 2, h * 0.74); }
  });
};
export const cartaz = (i: number) => ctex("cartaz" + i, 512, 720, (g) => {
  const bg = ["#f1dfb4", "#bfe0d8", "#f3c4a8"][i % 3], fg = ["#a8332c", "#1f4d78", "#5a2d6b"][i % 3];
  g.fillStyle = bg; g.fillRect(0, 0, 512, 720); g.strokeStyle = fg; g.lineWidth = 18; g.strokeRect(24, 24, 464, 672);
  g.fillStyle = fg; g.textAlign = "center"; g.font = "900 86px Georgia, serif"; g.fillText(["VOTE", "ELEJA", "CONFIE"][i % 3], 256, 140);
  g.beginPath(); g.arc(256, 350, 140, 0, 7); g.fillStyle = "#00000018"; g.fill();
  g.fillStyle = "#fff6e8"; g.strokeStyle = "#241726"; g.lineWidth = 9; g.beginPath(); g.ellipse(256, 330, 90, 82, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = fg; g.beginPath(); g.roundRect(180, 418, 152, 86, 30); g.fill(); g.stroke();
  g.fillStyle = "#241726"; for (const x of [224, 288]) g.fillRect(x - 17, 318, 34, 12); g.fillRect(230, 370, 52, 9);
  g.fillStyle = fg; g.font = "700 58px Georgia, serif"; g.fillText("PARA VEREADOR", 256, 585, 420); g.font = "italic 40px Georgia, serif"; g.fillText("1959", 256, 655);
});
export const cedula = () => ctex("cedula2", 400, 520, (g) => {
  g.fillStyle = "#fdf6e0"; g.fillRect(0, 0, 400, 520); g.strokeStyle = "#7a6a55"; g.lineWidth = 8; g.strokeRect(18, 18, 364, 484); g.lineWidth = 3; g.strokeRect(32, 32, 336, 456);
  g.fillStyle = "#241726"; g.textAlign = "center"; g.font = "900 46px Georgia, serif"; g.fillText("CÉDULA", 200, 100); g.font = "700 28px Georgia, serif"; g.fillText("VEREADOR · 1959", 200, 145);
  g.fillStyle = "#1f46a8"; g.font = "italic 700 68px 'Comic Sans MS', 'DejaVu Serif', cursive"; g.fillText("Cacareco", 200, 300, 330);
  g.fillStyle = "#9a8c78"; for (const y of [325, 390, 440]) g.fillRect(60, y, 280, 4);
});

const rs = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
/** tufo de folhas: contorno recortado, sombra em baixo, folhinhas pintadas */
const tufo = (g: CanvasRenderingContext2D, r: () => number, x: number, y: number, R: number, tom: [string, string, string]) => {
  const n = 15, pts: P2[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.2, k = 0.9 + r() * 0.14; pts.push([x + Math.cos(a) * R * k, y + Math.sin(a) * R * k * 0.82]); }
  const trace = () => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 0; i < n; i++) { const [a, b] = [pts[i], pts[(i + 1) % n]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; g.quadraticCurveTo(mx + (mx - x) * 0.3, my + (my - y) * 0.3, b[0], b[1]); } g.closePath(); };
  trace(); g.lineWidth = 15; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  const gr = g.createLinearGradient(x - R * 0.5, y - R, x + R * 0.4, y + R); gr.addColorStop(0, tom[0]); gr.addColorStop(0.5, tom[1]); gr.addColorStop(1, tom[2]); g.fillStyle = gr; g.fill();
  g.save(); trace(); g.clip();
  for (let i = 0; i < R * 0.9; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.82, claro = py + (px - x) * 0.4 < y;
    g.save(); g.translate(px, py); g.rotate(-0.7 + r() * 1.4); g.fillStyle = claro ? (r() > 0.4 ? "rgba(222,245,120,.55)" : tom[0]) : (r() > 0.5 ? "rgba(15,60,55,.35)" : tom[1]); g.beginPath(); g.ellipse(0, 0, 8 + r() * 8, 4 + r() * 4, 0, 0, 7); g.fill(); g.restore(); }
  g.restore();
};
const TONS: [string, string, string][] = [["#9fd65a", "#4c9f45", "#1f5c4a"], ["#b9db55", "#6aa83a", "#2c6340"], ["#7fcb6a", "#37894e", "#17494c"]];
export const arvore = (v: number) => art("arvore" + v, 1000, 1200, 1, (p) => {
  const g = p.g, r = rs(311 + v * 97), tom = TONS[v];
  p.poly([[455, 1165], [480, 1040], [478, 800], [390, 660], [420, 640], [495, 720], [492, 520], [535, 520], [545, 690], [630, 590], [655, 615], [555, 790], [548, 1040], [580, 1165], [530, 1150], [510, 1172], [488, 1148]], "#8a5a3a", 14);
  for (let i = 0; i < 26; i++) { const x = 485 + r() * 55, y = 760 + r() * 360; p.stroke([[x, y], [x + (r() - 0.5) * 12, y + 22 + r() * 40]], 4 + r() * 3, i % 3 ? "#5d3a2c" : "#b07a4e"); }
  const lay: [number, number, number][] = [[500, 250, 175], [310, 340, 160], [690, 330, 165], [200, 500, 135], [800, 500, 140], [420, 430, 180], [610, 450, 175], [320, 600, 130], [690, 600, 135], [505, 590, 145]];
  lay.forEach(([x, y, R], i) => tufo(g, r, x + (r() - 0.5) * 50, y + (r() - 0.5) * 40, R, i < 5 ? tom : TONS[(v + (i % 2 ? 0 : 1)) % 3]));
});
export const moita = (v: number) => art("moita" + v, 1000, 560, 1, (p) => {
  const g = p.g, r = rs(911 + v * 53);
  ([[230, 370, 160], [770, 370, 160], [390, 270, 185], [620, 290, 180], [500, 390, 170], [280, 430, 100], [720, 435, 95]] as [number, number, number][]).forEach(([x, y, R]) => tufo(g, r, x, y, R, TONS[v]));
  for (let i = 0; i < 22; i++) { const x = 180 + r() * 640, y = 220 + r() * 260, c = ["#ff5d73", "#ffd23f", "#ffffff"][v]; for (let k = 0; k < 5; k++) p.ell(x + Math.cos(k * 1.256) * 13, y + Math.sin(k * 1.256) * 13, 11, 11, c, 3); p.dot(x, y, 8, "#f2a22c"); }
});

/** cedula com o nome sendo escrito (n letras) */
export const cedulaNome = (n: number) => ctex("cednome" + n, 800, 1040, (g) => {
  g.scale(2, 2); g.fillStyle = "#fdf6e0"; g.fillRect(0, 0, 400, 520); g.strokeStyle = "#7a6a55"; g.lineWidth = 8; g.strokeRect(18, 18, 364, 484); g.lineWidth = 3; g.strokeRect(32, 32, 336, 456);
  g.fillStyle = "#241726"; g.textAlign = "center"; g.font = "900 46px Georgia, serif"; g.fillText("CÉDULA", 200, 100); g.font = "700 28px Georgia, serif"; g.fillText("VEREADOR · 1959", 200, 145);
  g.textAlign = "left"; g.fillStyle = "#1f46a8"; g.font = "italic 700 68px 'Segoe Script', 'Comic Sans MS', 'DejaVu Serif', cursive"; const full = Math.min(320, g.measureText("Cacareco").width); g.fillText("Cacareco".slice(0, n), 200 - full / 2, 300, 320);
  g.fillStyle = "#9a8c78"; for (const y of [325, 390, 440]) g.fillRect(60, y, 280, 4);
});
export const simbolo = (tipo: "coracao" | "lampada" | "fumaca" | "duvida") => art("sim" + tipo, 500, 500, 1.4, (p) => {
  if (tipo === "coracao") { const pts: P2[] = []; for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283; pts.push([250 + 13 * 16 * Math.sin(a) ** 3, 230 - 13 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]); } p.poly(pts, "#ff5d7e", 18); p.ell(175, 160, 40, 28, "#ffc0cc", 0, 0, 360, -35); }
  if (tipo === "lampada") { for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; p.band([[250 + Math.cos(a) * 165, 210 + Math.sin(a) * 165], [250 + Math.cos(a) * 225, 210 + Math.sin(a) * 225]], "#ffd23f", 18, 8, "round"); } p.ell(250, 215, 120, 120, "#ffe45e", 18); p.poly([[195, 315], [305, 315], [290, 420], [210, 420]], "#b9bfca", 16); for (const y of [350, 385]) p.stroke([[200, y], [300, y - 8]], 12); p.stroke([[215, 305], [225, 225], [250, 260], [275, 225], [285, 305]], 11); p.ell(195, 165, 28, 40, "#fff8c8", 0, 0, 360, 35); }
  if (tipo === "fumaca") { const c: [number, number, number][] = [[140, 270, 100], [250, 190, 120], [370, 260, 100], [190, 360, 95], [320, 355, 100], [250, 280, 140]]; for (const [x, y, r] of c) p.ell(x, y, r, r, "#fff", 18); for (const [x, y, r] of c) p.ell(x, y, r - 9, r - 9, "#f4f1fa", 0); p.ell(250, 330, 120, 60, "#dcd6ea", 0); }
  if (tipo === "duvida") { const g = p.g; g.font = "900 420px Georgia, serif"; g.textAlign = "center"; g.lineWidth = 40; g.strokeStyle = INK; g.strokeText("?", 250, 390); g.fillStyle = "#ffd23f"; g.fillText("?", 250, 390); }
});

// ---------------- EP02: ratos, rabos, moeda, saco, palmeira ----------------
export type RatoOpts = { rabo?: boolean; humor?: "tedio" | "feliz" | "susto"; pisca?: boolean; braco?: 0 | 1 | 2; festa?: boolean; maleta?: boolean };
export const rato = (o: RatoOpts = {}) => art("rato2" + JSON.stringify(o), 1100, 900, 1.8, (p) => {
  const { rabo = true, humor = "tedio", pisca = false, braco = 0, festa = false } = o, L = -2.2, c = "#a79a92", s = "#5a4f66", far = "#7d7078", pink = "#eba9b4", belly = "#efe3d2";
  const part = (pts: P2[], base = c, R = 260, w = 15) => { const q = spline(pts); p.shadedFill(q, base, s, L, R, 0.4, 0.75, 1.3); p.inkRing(q, w, 1.1, 0.5); return q; };
  const leg = (x: number, y: number, base: string, lift = false) => {
    if (lift) { p.line([[x, y], [x - 42, y + 80], [x - 98, y + 62]], base, 38); p.ell(x - 108, y + 58, 28, 24, pink, 8); return; }
    part([[x - 40, y], [x + 40, y], [x + 34, 790], [x + 40, 845], [x, 862], [x - 40, 845], [x - 32, 780]], base, 150, 13);
    for (const d of [-20, 0, 20]) p.ell(x + d, 846, 9, 11, "#f4d3d6", 5, 180, 360);
  };
  if (rabo) { p.line([[910, 700], [1010, 760], [1060, 690], [1010, 590], [1050, 500]], pink, 17); p.stroke([[930, 706], [1000, 750]], 4, "#fff7"); }
  leg(470, 700, far); leg(840, 705, far);
  const corpo = part([[360, 590], [470, 480], [690, 450], [860, 500], [945, 620], [895, 770], [700, 815], [500, 805], [385, 735], [335, 660]], c, 420, 16);
  p.clip(corpo, () => { p.ell(620, 790, 260, 110, belly, 0); p.ell(640, 800, 300, 40, "rgba(80,60,90,.25)", 0); for (let i = 0; i < 70; i++) p.ell(380 + ((i * 131) % 560), 480 + ((i * 71) % 260), 3 + (i % 3), 2, "#8d8089", 0); p.arc(820, 620, 120, 150, 100, 240, 6, "#6a5e72"); });
  if (!rabo) { p.poly([[900, 640], [985, 660], [972, 712], [888, 694]], "#f4d3a4", 7); p.dot(915, 664, 4, "#c79a68"); p.dot(940, 670, 4, "#c79a68"); p.dot(965, 676, 4, "#c79a68"); p.stroke([[930, 648], [920, 700]], 3, "#d8b585"); }
  if (o.maleta) { p.poly([[300, 735], [420, 735], [420, 835], [300, 835]], "#8a5a3a", 10); p.stroke([[335, 735], [335, 705], [385, 705], [385, 735]], 8); p.poly([[300, 780], [420, 780], [420, 792], [300, 792]], "#d6a86a", 0); }
  leg(560, 720, c); leg(770, 725, c);
  const orelhaF = part([[330, 480], [300, 380], [345, 335], [405, 390], [420, 470]], far, 100, 13);
  if (festa) { const cone: P2[] = [[270, 450], [370, 450], [320, 300]]; p.poly(cone, "#ff5d9a", 10); p.clip(cone, () => { for (const y of [345, 385, 425]) p.stroke([[260, y], [380, y + 16]], 14, "#ffd23f"); }); p.dot(320, 300, 17, "#ffd23f"); }
  const cabeca = part([[60, 668], [120, 600], [210, 520], [330, 482], [440, 530], [470, 640], [430, 740], [330, 790], [220, 770], [120, 720]], c, 300, 16);
  p.clip(cabeca, () => { p.ell(160, 700, 110, 70, belly, 0); p.ell(300, 700, 70, 40, "rgba(235,120,140,.45)", 0); });
  const orelha = part([[345, 520], [330, 400], [395, 355], [470, 410], [465, 515]], c, 110, 14); p.clip(orelha, () => p.poly(spline([[365, 505], [355, 420], [400, 385], [445, 425], [445, 500]]), "#e79aa6", 6));
  if (humor === "susto") { p.ell(250, 640, 40, 44, "#fff", 10); p.dot(244, 646, 10); }
  else if (pisca || humor === "feliz") p.arc(250, 645, 38, 28, 200, 340, 12);
  else { p.ell(250, 645, 36, 33, "#fff", 10); p.dot(240, 652, 14); p.poly([[208, 640], [214, 612], [250, 604], [288, 614], [292, 642]], "#9a8f98", 8); }
  p.stroke(humor === "susto" ? [[212, 580], [290, 566]] : [[210, 604], [292, 612]], 10);
  p.ell(70, 668, 17, 15, "#d9788a", 8);
  p.stroke([[112, 690], [28, 672]], 4, "#f4f0ea"); p.stroke([[114, 704], [26, 722]], 4, "#f4f0ea"); p.stroke([[120, 680], [50, 636]], 4, "#f4f0ea");
  if (humor === "susto") p.ell(150, 712, 22, 18, "#5a1e28", 8); else if (humor === "feliz") p.arc(155, 690, 50, 32, 40, 150, 9);
  else { p.arc(150, 702, 48, 20, 25, 150, 8); p.poly([[146, 714], [162, 714], [162, 738], [146, 738]], "#fff", 5); }
  if (braco) leg(430, 700, c, true);
});
/** pilha de rabos (cartunesca, sem sangue): fios rosados num monte, alguns amarrados */
export const rabos = (v = 0) => art("rabos" + v, 800, 520, 1.1, (p) => {
  const r = rs(77 + v * 31);
  p.ell(400, 470, 330, 42, "rgba(40,25,30,.28)", 0);
  for (let i = 0; i < 26; i++) {
    const x0 = 170 + r() * 460, y0 = 380 + r() * 70, ang = -Math.PI / 2 + (r() - 0.5) * 2.2, len = 120 + r() * 190, pts: P2[] = [];
    for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push([x0 + Math.cos(ang + Math.sin(t * 4 + i) * 0.5) * len * t, y0 + Math.sin(ang + Math.sin(t * 4 + i) * 0.5) * len * t * 0.75 + t * t * 40]); }
    p.line(pts, i % 3 ? "#e8a3ae" : "#d3919d", 14);
  }
  for (const [x, y] of [[300, 400], [480, 392], [390, 410]] as P2[]) { p.band([[x - 36, y - 8], [x + 36, y + 6]], "#a8452f", 14, 4); }
  p.poly([[342, 392], [452, 392], [446, 462], [348, 462]], "#8a5a3a", 8); p.poly([[330, 378], [464, 378], [464, 396], [330, 396]], "#a8754c", 8);
});
export const rabo1 = () => art("rabo1", 500, 240, 1.4, (p) => { p.line([[40, 150], [140, 80], [250, 170], [360, 70], [450, 120]], "#eba9b4", 22); p.stroke([[60, 142], [140, 96]], 5, "#fff6"); });
export const moeda = () => art("moeda", 420, 420, 1.3, (p) => {
  p.ell(210, 210, 190, 190, "#f2b62c", 16); p.ell(210, 210, 150, 150, "#ffd34f", 10); p.ell(150, 130, 40, 24, "rgba(255,255,255,.55)", 0, 0, 360, -35);
  const g = p.g; g.font = "900 190px Georgia, serif"; g.textAlign = "center"; g.fillStyle = "#8a5a12"; g.fillText("1", 214, 272); g.fillStyle = "#b9801a"; g.fillText("1", 208, 266);
});
export const saco = (v = 0) => art("saco" + v, 520, 560, 1.2, (p) => {
  const q = spline([[110, 520], [70, 380], [110, 250], [170, 190], [350, 190], [410, 250], [450, 380], [410, 520], [260, 545]]);
  p.shadedFill(q, "#d3b078", "#8f7345", -2.2, 300, 0.4, 0.75, 1.3); p.inkRing(q, 14, 1.1, 0.5);
  p.poly([[200, 190], [320, 190], [345, 120], [175, 120]], "#c29b62", 12); p.band([[165, 200], [355, 200]], "#a8452f", 20, 5);
  p.clip(q, () => { for (let y = 250; y < 540; y += 46) p.stroke([[80, y], [450, y + 10]], 3, "rgba(110,80,40,.3)"); });
  p.g.font = "900 70px Georgia, serif"; p.g.textAlign = "center"; p.g.fillStyle = "#6b3a22"; p.g.fillText("RATOS", 262, 400);
});
export const palmeira = (v = 0) => art("palmeira" + v, 700, 1100, 1, (p) => {
  const r = rs(500 + v * 17);
  p.poly(spline([[330, 1090], [336, 900], [320, 700], [345, 520], [372, 520], [352, 710], [366, 900], [392, 1090]]), "#8c6a45", 13);
  for (let y = 600; y < 1080; y += 52) p.stroke([[335 + (y % 3), y], [368 + (y % 5), y - 6]], 5, "#5d4430");
  const cx = 360, cy = 515;
  for (let i = 0; i < 9; i++) { const a = -Math.PI + (i / 8) * Math.PI, len = 250 + r() * 70, tx = cx + Math.cos(a) * len, ty = cy + Math.sin(a) * len * 0.55 + 70 + Math.abs(Math.cos(a)) * 90;
    const f = spline([[cx, cy - 10], [(cx + tx) / 2, cy - 100 - r() * 50 + Math.sin(a) * 40], [tx, ty], [(cx + tx) / 2 + 5, cy - 52 + Math.sin(a) * 40]], 8); p.shadedFill(f, "#58b44a", "#1f6a4a", -2.2, 260, 0.4, 0.75, 1.3); p.inkRing(f, 12, 1.1, 0.5); }
  p.ell(cx - 14, cy + 22, 22, 22, "#7a4f2b", 8); p.ell(cx + 18, cy + 28, 22, 22, "#7a4f2b", 8);
});
export const lanterna = () => art("lanterna", 300, 420, 1.2, (p) => {
  p.stroke([[110, 90], [110, 40], [190, 40], [190, 90]], 9); p.poly([[95, 95], [205, 95], [225, 125], [75, 125]], "#3b3038", 9);
  p.poly([[85, 125], [215, 125], [205, 320], [95, 320]], "#ffe9a8", 10); p.stroke([[150, 125], [150, 320]], 6); p.poly([[80, 320], [220, 320], [235, 350], [65, 350]], "#3b3038", 9);
  const g = p.g; const gr = g.createRadialGradient(150, 235, 5, 150, 235, 95); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.fillRect(90, 130, 120, 190);
});
export const tesoura = () => art("tesoura", 500, 400, 1.3, (p) => {
  p.line([[120, 330], [390, 70]], "#d6dce4", 24); p.line([[390, 330], [120, 70]], "#c3cad4", 24);
  p.ell(110, 345, 52, 40, null, 15); p.ell(400, 345, 52, 40, null, 15); p.ell(110, 345, 52, 40, null, 7); p.dot(250, 200, 14, "#8a6a40");
  p.ell(110, 345, 38, 28, "#e8803a", 0); p.ell(400, 345, 38, 28, "#e8803a", 0);
});

// ---------------- EP03: gato, paraquedas, mosquito, DDT, tigela, aviao, jornal, arroz, cabana ----------------
export type GatoOpts = { humor?: "tedio" | "feliz" | "susto" | "espirro"; pisca?: boolean; braco?: 0 | 1 | 2; arnes?: boolean; sombra?: boolean; pelo?: number };
export const gato = (o: GatoOpts = {}) => art("gato3" + JSON.stringify(o), 1100, 900, 1.8, (p) => {
  const { humor = "tedio", pisca = false, braco = 0, arnes = false, pelo = 0 } = o, L = -2.2, pink = "#f2a0a8";
  const PAL = [
    { c: "#eba44f", s: "#a85b36", far: "#c98336", belly: "#fff1d8", stripe: "#c8702c", olho: "#cfe86a" },
    { c: "#a3abb8", s: "#5a6478", far: "#7e8898", belly: "#f4f6fa", stripe: "#6a7486", olho: "#9fe0a8" },
    { c: "#3b3745", s: "#1c1824", far: "#2a2634", belly: "#f7f3ea", stripe: "#4a4658", olho: "#ffd23a" },
  ][pelo % 3];
  const { c, s, far, belly, stripe, olho } = PAL; const smoking = pelo % 3 === 2;
  const part = (pts: P2[], base = c, R = 260, w = 15) => { const q = spline(pts); p.shadedFill(q, base, s, L, R, 0.4, 0.75, 1.3); p.inkRing(q, w, 1.1, 0.5); return q; };
  const leg = (x: number, y: number, base: string, lift = false) => {
    if (lift) { p.line([[x, y], [x - 58, y + 70], [x - 112, y + 20]], base, 42); p.ell(x - 122, y + 14, 31, 27, belly, 8); return; }
    part([[x - 40, y], [x + 40, y], [x + 32, 760], [x + 40, 845], [x, 862], [x - 40, 845], [x - 30, 745]], base, 190, 14);
    if (smoking) p.ell(x, 836, 38, 30, belly, 8);
    for (const d of [-18, 0, 18]) p.arc(x + d, 848, 10, 12, 180, 360, 5); if (!smoking) p.stroke([[x - 36, 780], [x + 36, 776]], 6, stripe);
  };
  p.line([[920, 560], [1030, 520], [1062, 400], [1010, 290], [1040, 200]], c, 40); if (!smoking) for (const [x, y] of [[1040, 470], [1060, 400], [1034, 320]] as P2[]) p.stroke([[x - 22, y - 4], [x + 24, y + 6]], 9, stripe);
  leg(480, 640, far); leg(850, 645, far);
  const corpo = part([[390, 500], [520, 410], [740, 400], [900, 470], [950, 600], [900, 730], [700, 770], [520, 760], [410, 700], [360, 600]], c, 420, 16);
  p.clip(corpo, () => { p.ell(640, 760, 250, 110, belly, 0); if (smoking) p.ell(470, 560, 90, 150, belly, 0); else for (const x of [520, 600, 680, 760, 840]) { p.stroke([[x, 410], [x + 14, 490]], 11, stripe); p.stroke([[x - 20, 470], [x - 10, 520]], 8, stripe); } p.ell(640, 770, 300, 40, "rgba(120,60,40,.25)", 0); });
  if (arnes) { p.band([[560, 405], [620, 600], [680, 770]], "#2a4a7a", 24, 6); p.band([[760, 405], [720, 600], [690, 770]], "#2a4a7a", 24, 6); p.dot(700, 410, 20, "#e0aa4f"); p.stroke([[560, 405], [700, 120]], 6); p.stroke([[760, 405], [700, 120]], 6); }
  leg(570, 650, c); leg(780, 655, c);
  // orelhas: duas, simetricas, atras da cabeca
  p.poly([[250, 330], [262, 170], [372, 300]], far, 13); p.poly([[272, 300], [274, 214], [338, 292]], pink, 0);
  p.poly([[338, 300], [412, 160], [442, 340]], c, 13); p.poly([[366, 300], [408, 208], [424, 310]], pink, 0);
  const cabeca = part([[430, 470], [420, 380], [350, 310], [250, 290], [140, 320], [80, 400], [80, 500], [150, 575], [290, 595], [400, 550]], c, 290, 16);
  p.clip(cabeca, () => { if (smoking) p.poly(spline([[238, 285], [270, 285], [274, 380], [250, 440], [214, 380]]), belly, 0); else { for (const x of [250, 290, 330]) p.stroke([[x, 292], [x + 8, 360]], 10, stripe); p.stroke([[420, 430], [350, 440]], 9, stripe); p.stroke([[410, 480], [340, 480]], 9, stripe); } p.ell(170, 525, 120, 70, belly, 0); p.ell(345, 520, 46, 26, "rgba(240,110,120,.4)", 0); });
  const eye = (x: number, y: number) => {
    if (humor === "espirro") { p.stroke([[x - 34, y + 6], [x + 34, y - 8]], 12); return; }
    if (pisca || humor === "feliz") { p.arc(x, y + 8, 38, 28, 200, 340, 12); return; }
    if (humor === "susto") { p.ell(x, y, 42, 46, "#fff", 10); p.ell(x - 4, y + 2, 7, 26, "#2a1a10", 0); return; }
    p.ell(x, y, 40, 36, olho, 10); p.ell(x - 8, y + 4, 10, 29, "#2a1a10", 0); p.poly([[x - 46, y - 2], [x - 36, y - 36], [x, y - 46], [x + 38, y - 34], [x + 46, y - 2]], smoking ? "#4a4658" : c, 8);
  };
  eye(235, 418);
  p.stroke(humor === "susto" ? [[190, 360], [272, 350]] : [[194, 380], [278, 390]], 10, smoking ? "#1c1824" : undefined);
  // focinho: dentro do contorno
  p.poly([[110, 462], [158, 462], [134, 492]], pink, 7); p.stroke([[134, 492], [134, 514]], 5);
  const mx = 134;
  if (humor === "espirro") { p.ell(mx, 548, 30, 32, "#5a1e28", 9); p.ell(mx, 560, 18, 12, "#e86e78", 0); }
  else if (humor === "feliz") { p.ell(mx, 530, 44, 30, "#5a1e28", 9, 0, 180, 0); p.ell(mx, 541, 24, 10, "#e86e78", 0); }
  else if (humor === "susto") p.ell(mx, 540, 20, 28, "#5a1e28", 9);
  else { p.arc(mx - 24, 514, 26, 17, 20, 160, 7); p.arc(mx + 24, 514, 26, 17, 20, 160, 7); }
  p.stroke([[120, 500], [28, 484]], 4, "#f4f0ea"); p.stroke([[120, 514], [24, 532]], 4, "#f4f0ea"); p.stroke([[126, 488], [52, 440]], 4, "#f4f0ea");
  if (braco) leg(500, 640, c, true);
});
export const paraq = (v = 0) => art("paraq" + v, 1000, 800, 1, (p) => {
  const cols = v ? ["#f4efe2", "#2a4ba8"] : ["#e8453c", "#f4efe2"];
  const dome = spline([[70, 360], [130, 170], [500, 40], [870, 170], [930, 360], [800, 335], [700, 370], [600, 335], [500, 372], [400, 335], [300, 370], [200, 335]], 8);
  p.shadedFill(dome, cols[0], "#8a2f28", -2.2, 520, 0.4, 0.75, 1.3); p.inkRing(dome, 14, 1.1, 0.5);
  p.clip(dome, () => { for (let i = 0; i < 6; i++) if (i % 2) p.poly([[500 + (i - 3) * 160, 20], [500 + (i - 2) * 160, 20], [500 + (i - 2) * 100 + 0, 400], [500 + (i - 3) * 100, 400]], cols[1], 0); });
  for (const x of [130, 250, 370, 500, 630, 750, 870]) p.stroke([[x, 350], [500, 760]], 4);
});
export const mosquito = () => art("mosquito", 500, 400, 1.3, (p) => {
  p.ell(150, 120, 70, 40, "rgba(210,235,255,.8)", 8, 0, 360, -30); p.ell(260, 100, 70, 40, "rgba(210,235,255,.8)", 8, 0, 360, 25);
  p.ell(250, 220, 70, 46, "#4a4658", 12); p.ell(165, 225, 40, 30, "#5a5668", 11); p.ell(345, 240, 56, 34, "#4a4658", 11);
  for (const x of [215, 255, 295]) p.stroke([[x, 255], [x - 40, 340]], 6); for (const x of [215, 255, 295]) p.stroke([[x, 255], [x + 30, 340]], 6);
  p.stroke([[135, 232], [30, 290]], 7); p.ell(190, 215, 14, 14, "#fff", 6); p.dot(186, 217, 6);
});
export const borrifador = () => art("borrifador", 600, 600, 1.2, (p) => {
  p.poly([[120, 220], [300, 220], [320, 470], [100, 470]], "#3a8a5a", 14); p.band([[110, 330], [310, 330]], "#f4efe2", 40, 5);
  p.g.font = "900 56px Georgia, serif"; p.g.textAlign = "center"; p.g.fillStyle = "#2a1a10"; p.g.fillText("DDT", 210, 355);
  p.poly([[160, 170], [260, 170], [260, 220], [160, 220]], "#7a8490", 11);
  p.line([[260, 190], [380, 150], [450, 220]], "#2a2a2a", 16); p.poly([[440, 190], [560, 170], [575, 215], [455, 250]], "#9aa3b0", 11);
});
export const nuvemDDT = () => art("nuvemddt", 600, 450, 1.2, (p) => {
  const c: [number, number, number][] = [[130, 280, 95], [270, 200, 115], [420, 250, 100], [200, 350, 90], [350, 340, 95]];
  for (const [x, y, r] of c) p.ell(x, y, r, r, "#8fb83a", 14); for (const [x, y, r] of c) p.ell(x, y, r - 8, r - 8, "#c4e060", 0);
});
export const tigela = (txt = "GATO", cheia = false) => art("tigela" + txt + cheia, 700, 500, 1.2, (p) => {
  p.ell(350, 400, 280, 56, "rgba(40,25,30,.25)", 0);
  const q = spline([[80, 250], [130, 400], [260, 440], [440, 440], [570, 400], [620, 250]]); p.shadedFill(q, "#e8543c", "#8a2f28", -2.2, 400, 0.4, 0.75, 1.3); p.inkRing(q, 14, 1.1, 0.5);
  p.ell(350, 250, 270, 66, "#c43a2c", 14); p.ell(350, 258, 230, 46, "#7a2a22", 0);
  p.stroke([[300, 430], [250, 470]], 0); p.g.font = "900 46px Georgia, serif"; p.g.textAlign = "center"; p.g.fillStyle = "#fff1d8"; p.g.fillText(txt, 350, 400); if (cheia) { p.ell(350, 252, 215, 56, "#fffaf0", 12); p.ell(350, 226, 150, 52, "#fffaf0", 11); }
});
export const aviao = () => art("aviao", 1200, 500, 1, (p) => {
  const body = spline([[70, 250], [160, 170], [520, 150], [960, 170], [1120, 120], [1150, 220], [1000, 330], [520, 360], [180, 335]], 8);
  p.shadedFill(body, "#d5dbe6", "#7a8498", -2.2, 600, 0.4, 0.75, 1.3); p.inkRing(body, 15, 1.1, 0.5);
  p.band([[100, 285], [1000, 300]], "#2a4ba8", 20, 5); p.band([[110, 250], [1000, 262]], "#d8363a", 12, 4);
  for (let i = 0; i < 7; i++) p.ell(260 + i * 90, 215, 22, 24, "#9fd0ee", 8);
  p.poly([[1000, 170], [1160, 40], [1190, 60], [1120, 200]], "#b8c0cf", 12); p.poly([[360, 300], [640, 300], [560, 450], [480, 450]], "#aab3c4", 12);
  p.ell(100, 255, 30, 80, "#aab3c4", 10); p.stroke([[100, 175], [100, 335]], 5);
});
export const jornal = (n23 = true) => ctex("jornal" + n23, 700, 900, (g) => {
  g.fillStyle = "#f2e8cf"; g.fillRect(0, 0, 700, 900); g.strokeStyle = "#2a1a10"; g.lineWidth = 8; g.strokeRect(14, 14, 672, 872);
  g.fillStyle = "#2a1a10"; g.textAlign = "center"; g.font = "900 74px Georgia, serif"; g.fillText("O DIÁRIO", 350, 110); g.fillRect(40, 130, 620, 5);
  g.font = "900 120px Georgia, serif"; g.fillText(n23 ? "23 GATOS" : "14.000?", 350, 280); g.font = "800 58px Georgia, serif"; g.fillText(n23 ? "MISSÃO: SUCESSO" : "DIZ A INTERNET", 350, 360);
  g.fillStyle = "#a89a80"; g.fillRect(60, 410, 580, 270); g.fillStyle = "#2a1a10"; g.font = "900 190px Georgia, serif"; g.fillText("🐈", 350, 600);
  g.fillStyle = "#6a5e4a"; for (let y = 720; y < 860; y += 28) g.fillRect(60, y, 580 - (y % 3) * 40, 9);
});
export const arroz = (v = 0) => art("arroz" + v, 500, 500, 1.2, (p) => {
  const r = rs(40 + v);
  for (let i = 0; i < 14; i++) { const x = 90 + i * 24, tx = x + (r() - 0.5) * 120, ty = 110 + r() * 90; p.line([[x, 470], [(x + tx) / 2, 300], [tx, ty]], i % 2 ? "#7ec850" : "#5fb040", 18); }
  for (const [x, y] of [[180, 150], [260, 120], [330, 160]] as P2[]) { p.ell(x, y, 12, 32, "#e8c45a", 8, 0, 360, 20); }
});
export const cabana = (v = 0) => art("cabana" + v, 900, 900, 1.1, (p) => {
  for (const x of [200, 320, 580, 700]) p.band([[x, 600], [x, 880]], "#7a5030", 20, 4);
  p.poly([[120, 600], [780, 600], [780, 650], [120, 650]], "#8a5a36", 12);
  p.poly([[160, 380], [740, 380], [740, 600], [160, 600]], v ? "#c49a5a" : "#b8864a", 14); for (let x = 200; x < 740; x += 60) p.stroke([[x, 385], [x, 595]], 4, "rgba(70,40,20,.35)");
  p.poly([[110, 390], [450, 120], [790, 390], [700, 400], [450, 220], [200, 400]], "#d9c070", 15); for (let i = 0; i < 6; i++) p.stroke([[170 + i * 100, 380 - i * 30 * (i < 3 ? 1 : -1) - (i < 3 ? 0 : 0)], [200 + i * 100, 400]], 4, "rgba(110,80,30,.4)");
  p.poly([[390, 470], [510, 470], [510, 600], [390, 600]], "#4a3020", 10); p.poly([[230, 440], [330, 440], [330, 520], [230, 520]], "#4a3020", 9);
  p.band([[450, 650], [450, 880]], "#7a5030", 0, 4);
});

// ---------------- EP04: trem, montanha, martim-pescador, coruja, seringa, computador ----------------
export const trem = (v = 1) => art("trem" + v, 1600, 420, 1, (p) => {
  const nose: P2[] = v ? [[1100, 92], [1300, 140], [1470, 220], [1590, 300], [1560, 335]] : [[1180, 92], [1350, 130], [1440, 220], [1470, 300], [1440, 335]];
  const q = spline([[50, 335], [48, 150], [90, 100], [200, 90], ...nose, [1300, 345], [700, 352]], 10);
  p.shadedFill(q, "#f2f5fa", "#8e9ab4", -2.2, 900, 0.4, 0.75, 1.3); p.inkRing(q, 14, 1.1, 0.5);
  p.clip(q, () => { p.band([[40, 255], [1600, 255]], "#2a4ba8", 30, 5); p.band([[40, 292], [1600, 292]], "#2a4ba8", 10, 4); });
  for (let i = 0; i < 11; i++) p.ell(150 + i * 100, 172, 34, 30, "#26364f", 9);
  const cab = v ? [[1180, 178], [1330, 188], [1460, 250], [1180, 250]] : [[1250, 172], [1360, 178], [1420, 245], [1250, 245]];
  p.poly(cab as P2[], "#26364f", 9);
  p.poly([[40, 335], [1440, 335], [1430, 372], [60, 372]], "#6a7488", 12);
  for (const x of [200, 440, 680, 920, 1160, 1330]) p.ell(x, 378, 30, 30, "#3a4254", 9);
});
export const montanha = () => art("montanha", 1400, 800, 1, (p) => {
  const q = spline([[0, 800], [30, 520], [200, 380], [420, 200], [700, 70], [980, 220], [1240, 400], [1400, 560], [1400, 800]], 10);
  p.shadedFill(q, "#5fb04a", "#1f6a4a", -2.2, 800, 0.4, 0.75, 1.3); p.inkRing(q, 16, 1.1, 0.5);
  const r = rs(9); p.clip(q, () => { for (let i = 0; i < 70; i++) p.ell(100 + r() * 1200, 250 + r() * 540, 30 + r() * 30, 22 + r() * 20, r() > 0.5 ? "#4a9a42" : "#6cc056", 0); });
  p.poly([[90, 800], [110, 560], [220, 480], [400, 480], [510, 560], [530, 800]], "#b8b0a0", 12);
  p.poly([[150, 800], [165, 590], [250, 530], [370, 530], [455, 590], [470, 800]], "#17121a", 0);
  p.stroke([[200, 800], [210, 620]], 5, "#2a2230"); p.stroke([[420, 800], [412, 620]], 5, "#2a2230");
});
export type AveOpts = { humor?: "tedio" | "feliz" | "susto"; pisca?: boolean; mergulho?: boolean; peixe?: boolean; chave?: boolean };
export const ave = (o: AveOpts = {}) => art("ave" + JSON.stringify(o), 900, 900, 1.25, (p) => {
  const { humor = "feliz", pisca = false, mergulho = false, peixe = false } = o, L = -2.2, blue = "#2a8fd0", dk = "#1f5fa0", or = "#f4923a";
  const part = (pts: P2[], base: string, sh: string, R = 250, w = 14) => { const q = spline(pts); p.shadedFill(q, base, sh, L, R, 0.4, 0.75, 1.3); p.inkRing(q, w, 1.1, 0.5); return q; };
  p.poly([[610, 640], [800, 790], [740, 840], [560, 740]], dk, 12);
  for (const x of [400, 480]) { p.stroke([[x, 810], [x, 860]], 9); p.stroke([[x - 28, 868], [x + 28, 868]], 9); }
  const corpo = part([[300, 400], [430, 340], [600, 380], [670, 520], [630, 690], [520, 790], [400, 800], [320, 700], [280, 540]], blue, dk, 330, 15);
  p.clip(corpo, () => { p.ell(380, 600, 120, 190, or, 0); p.ell(350, 460, 80, 70, "#fff", 0); });
  p.line([[560, 520], [650, 620], [690, 700]], dk, 34);
  const head = part([[200, 280], [260, 180], [380, 130], [510, 160], [580, 260], [560, 380], [440, 440], [300, 410], [230, 350]], blue, dk, 260, 15);
  p.clip(head, () => { p.ell(430, 380, 120, 70, or, 0); p.ell(300, 330, 36, 36, "#fff", 0); });
  p.poly([[560, 280], [650, 180], [670, 290]], dk, 10);
  const eye = (x: number, y: number) => { if (pisca || humor === "feliz") { p.arc(x, y + 6, 32, 24, 200, 340, 11); return; } if (humor === "susto") { p.ell(x, y, 40, 42, "#fff", 9); p.dot(x - 4, y + 3, 9); return; } p.ell(x, y, 34, 32, "#fff", 9); p.dot(x - 6, y + 6, 13); p.poly([[x - 40, y - 3], [x - 32, y - 34], [x, y - 42], [x + 34, y - 32], [x + 40, y - 3]], "#2a8fd0", 8); };
  eye(300, 250);
  p.poly([[220, 270], [30, 300], [20, 332], [235, 330]], "#1b1822", 11); p.stroke([[40, 316], [226, 300]], 4, "#5a5568");
  if (peixe) { p.poly([[20, 322], [-0, 360], [60, 370], [30, 330]], "#c8d6e8", 8); }
});
export const coruja = (pisca = false) => art("coruja" + pisca, 800, 900, 1.2, (p) => {
  const L = -2.2, br = "#a8805a", dk = "#5a3f2a";
  const corpo = spline([[200, 400], [320, 280], [480, 280], [600, 400], [640, 600], [560, 800], [400, 850], [240, 800], [160, 600]]); p.shadedFill(corpo, br, dk, L, 420, 0.4, 0.75, 1.3); p.inkRing(corpo, 15, 1.1, 0.5);
  p.clip(corpo, () => { p.ell(400, 630, 140, 190, "#f0dcc0", 0); for (let y = 520; y < 800; y += 46) for (let x = 330; x < 480; x += 50) p.arc(x + (y % 92 ? 20 : 0), y, 22, 18, 20, 160, 6); });
  p.poly([[230, 330], [210, 190], [330, 290]], br, 12); p.poly([[570, 330], [590, 190], [470, 290]], br, 12);
  p.ell(400, 350, 190, 150, br, 14);
  p.ell(310, 345, 74, 74, "#f4e8cc", 11); p.ell(490, 345, 74, 74, "#f4e8cc", 11);
  for (const x of [310, 490]) { if (pisca) p.arc(x, 350, 38, 22, 200, 340, 11); else { p.ell(x, 345, 46, 46, "#ffc23a", 9); p.dot(x, 345, 22); p.dot(x - 8, 335, 7, "#fff"); } }
  p.poly([[375, 395], [425, 395], [400, 450]], "#f0a030", 9);
  for (const x of [330, 400, 470]) p.stroke([[x, 770], [x, 850]], 8); 
});
export const seringa = (pos = 0.5) => art("seringa" + pos.toFixed(2), 1100, 420, 1, (p) => {
  p.poly([[180, 110], [760, 110], [760, 310], [180, 310]], "rgba(220,240,255,.85)", 13);
  const px = 180 + 580 * pos; p.poly([[px, 125], [px + 30, 125], [px + 30, 295], [px, 295]], "#d8363a", 11); p.poly([[px + 30, 190], [1020, 190], [1020, 230], [px + 30, 230]], "#9aa3b0", 10); p.poly([[1010, 150], [1040, 150], [1040, 270], [1010, 270]], "#9aa3b0", 10);
  p.poly([[180, 190], [40, 205], [40, 215], [180, 230]], "#9aa3b0", 9);
  const r = rs(6); const n = 18; for (let i = 0; i < n; i++) { const x0 = 205 + r() * (px - 205 - 20 > 40 ? px - 235 : 40); p.ell(Math.min(px - 12, x0), 135 + r() * 150, 10, 10, "#8ec8ee", 5); }
  for (let x = 240; x < 760; x += 90) p.stroke([[x, 110], [x, 130]], 5);
});
export const computador = () => art("computador", 800, 700, 1.1, (p) => {
  p.poly([[110, 80], [690, 80], [690, 470], [110, 470]], "#2a2e3c", 15); p.poly([[140, 110], [660, 110], [660, 440], [140, 440]], "#14202e", 9);
  p.poly([[330, 470], [470, 470], [510, 560], [290, 560]], "#8a93a4", 12); p.poly([[230, 560], [570, 560], [570, 590], [230, 590]], "#a0a8b8", 11);
  p.poly([[170, 250], [260, 190], [470, 190], [560, 250], [470, 310], [260, 310]], null, 7);
  for (let i = 0; i < 7; i++) p.stroke([[185 + i * 60, 330 + (i % 2) * 14], [235 + i * 60, 285]], 5, "#5ac8ff");
  p.stroke([[160, 400], [260, 360], [350, 390], [450, 340], [560, 372], [640, 330]], 7, "#7cd992");
});
export const nariz = (v = 0) => art("nariz" + v, 700, 340, 1.1, (p) => {
  const shapes: P2[][] = [[[90, 280], [90, 90], [380, 80], [560, 150], [640, 270]], [[90, 280], [90, 90], [380, 80], [520, 120], [660, 250], [680, 280]], [[90, 280], [90, 90], [380, 80], [440, 170], [450, 280]], [[90, 280], [90, 90], [360, 80], [560, 90], [690, 120], [690, 160], [600, 280]]];
  const q = spline([...shapes[v % 4], [400, 292]], 8); p.shadedFill(q, "#f2f5fa", "#8e9ab4", -2.2, 560, 0.4, 0.75, 1.3); p.inkRing(q, 14, 1.1, 0.5); p.clip(q, () => p.band([[80, 220], [700, 220]], "#2a4ba8", 24, 5));
});
export const bum = (txt = "BUM!") => art("bum" + txt, 700, 600, 1.2, (p) => {
  const pts: P2[] = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283, r = i % 2 ? 150 : 285; pts.push([350 + Math.cos(a) * r * 1.15, 300 + Math.sin(a) * r * 0.95]); }
  p.poly(pts, "#ffd23f", 16); const g = p.g; g.font = "900 190px Impact, 'Arial Black', sans-serif"; g.textAlign = "center"; g.lineWidth = 22; g.strokeStyle = INK; g.font = `900 ${txt.length > 5 ? 120 : 190}px Impact, 'Arial Black', sans-serif`; g.strokeText(txt, 350, 360); g.fillStyle = "#e8352f"; g.fillText(txt, 350, 360);
});
export const casa = (v = 0) => art("casaj" + v, 900, 800, 1.1, (p) => {
  p.poly([[110, 330], [790, 330], [790, 740], [110, 740]], v ? "#e8dcc0" : "#f2e8d0", 14);
  for (let x = 110; x < 790; x += 113) p.stroke([[x, 330], [x, 740]], 7, "#7a5a3a"); p.stroke([[110, 530], [790, 530]], 7, "#7a5a3a");
  for (const x of [220, 560]) { p.poly([[x - 70, 400], [x + 70, 400], [x + 70, 500], [x - 70, 500]], "#fff8e0", 8); p.stroke([[x, 400], [x, 500]], 5); }
  p.poly([[390, 560], [510, 560], [510, 740], [390, 740]], "#7a5a3a", 10);
  p.poly([[40, 340], [200, 190], [700, 190], [860, 340], [800, 350], [670, 240], [230, 240], [100, 350]], v ? "#5a6a8a" : "#4a5a78", 15);
  p.poly([[200, 190], [700, 190], [670, 240], [230, 240]], "#2f3a58", 9);
});

export const colina = (v = 0) => art("colina" + v, 1600, 520, 1, (p) => {
  const r = rs(70 + v * 13), tone = [["#6cbf5a", "#2f7a52"], ["#58ad62", "#256a58"], ["#7ec968", "#38855a"]][v % 3];
  const q = spline([[0, 520], [60, 380], [300, 250], [560, 170], [820, 120], [1060, 190], [1320, 270], [1560, 380], [1600, 520]], 10);
  p.shadedFill(q, tone[0], tone[1], -2.2, 900, 0.4, 0.75, 1.3); p.inkRing(q, 14, 1.1, 0.5);
  p.clip(q, () => { for (let i = 0; i < 90; i++) { const x = r() * 1600, y = 160 + r() * 360; p.ell(x, y, 26 + r() * 30, 20 + r() * 22, r() > 0.5 ? tone[0] : "#4a9a50", 0); } for (let i = 0; i < 28; i++) p.ell(r() * 1600, 300 + r() * 220, 60 + r() * 60, 12, "rgba(255,255,255,.18)", 0); });
});
export const bananeira = (v = 0) => art("bananeira" + v, 700, 900, 1, (p) => {
  const r = rs(33 + v);
  p.poly(spline([[330, 890], [338, 650], [330, 440], [372, 430], [372, 650], [384, 890]]), "#7fae4a", 13);
  for (let i = 0; i < 7; i++) { const a = -Math.PI * 0.95 + (i / 6) * Math.PI * 0.9, len = 250 + r() * 70, tx = 352 + Math.cos(a) * len, ty = 440 + Math.sin(a) * len * 0.5 + 90 + Math.abs(Math.cos(a)) * 80;
    const f = spline([[352, 440], [(352 + tx) / 2, 330 + Math.sin(a) * 60], [tx, ty], [(352 + tx) / 2, 400 + Math.sin(a) * 50]], 8); p.shadedFill(f, "#6cc050", "#237a4a", -2.2, 260, 0.4, 0.75, 1.3); p.inkRing(f, 12, 1.1, 0.5); p.stroke([[352, 440], [tx, ty - 10]], 5, "#2a8a4a"); }
  for (let i = 0; i < 6; i++) p.ell(372 + (i % 3) * 22, 470 + Math.floor(i / 3) * 26, 18, 38, "#f4d44a", 9, 0, 360, 20);
});

// ---------------- EP05: emus, metralhadora, caminhao, trigo ----------------
export type EmuOpts = { humor?: "tedio" | "feliz" | "susto" | "pose"; pisca?: boolean; oculos?: boolean; passo?: 0 | 1 };
export const emu = (o: EmuOpts = {}) => art("emu" + JSON.stringify(o), 1000, 1100, 1.25, (p) => {
  const { humor = "tedio", pisca = false, oculos = false, passo = 0 } = o, L = -2.2, br = "#85634a", dk = "#4d392b", neck = "#aab0c4", nd = "#6c7392";
  const part = (pts: P2[], base: string, sh: string, R = 260, w = 13) => { const q = spline(pts); p.shadedFill(q, base, sh, L, R, 0.4, 0.75, 1.3); p.inkRing(q, w, 1.1, 0.5); return q; };
  const leg = (x: number, a: number, back: boolean) => { const kx = x + (back ? 40 : -20) * (a ? 1 : -1), fx = x + (a ? -50 : 40);
    p.line([[x, 760], [kx, 900], [fx, 1030]], back ? "#7a6a5c" : "#94836f", 26);
    p.poly([[fx - 60, 1060], [fx + 70, 1060], [fx + 56, 1030], [fx - 40, 1030]], back ? "#6a5c50" : "#7e6e5e", 10);
    for (const d of [-40, 0, 36]) p.stroke([[fx + d, 1060], [fx + d - 10, 1082]], 8); };
  leg(560, passo, true); leg(450, passo ? 0 : 1, false);
  // penas de tras (rabo desgrenhado)
  p.poly([[700, 520], [880, 560], [840, 600], [900, 660], [780, 690], [740, 640]], dk, 11);
  const corpo = part([[300, 600], [350, 500], [480, 440], [640, 450], [770, 540], [790, 660], [700, 770], [540, 810], [400, 770], [320, 700]], br, dk, 340, 15);
  p.clip(corpo, () => { for (let i = 0; i < 16; i++) { const x = 350 + (i % 8) * 56, y = 520 + Math.floor(i / 8) * 120 + (i % 3) * 14; p.poly([[x, y], [x + 24, y + 58], [x + 52, y + 4]], i % 2 ? dk : "#9a7556", 0); } });
  p.line([[400, 510], [345, 420], [320, 330], [312, 240]], neck, 66);
  p.stroke([[392, 480], [350, 400], [335, 330]], 6, nd);
  for (let i = 0; i < 5; i++) p.stroke([[360 - i * 8, 470 - i * 55], [338 - i * 8, 458 - i * 55]], 5, nd);
  const head = part([[250, 190], [290, 140], [350, 138], [388, 190], [372, 250], [310, 275], [262, 245]], neck, nd, 200, 12);
  p.poly([[262, 205], [150, 232], [146, 258], [270, 250]], "#2d2730", 10); p.stroke([[160, 242], [262, 232]], 4, "#6a6270");
  const ex = 322, ey = 195;
  if (oculos) { p.line([[ex + 20, ey - 4], [400, 170]], "#1b1822", 7); p.ell(ex, ey, 40, 32, "#15121c", 9); p.stroke([[ex - 22, ey - 18], [ex - 6, ey - 24]], 5, "#7f7a94"); p.poly([[ex - 40, ey - 8], [ex - 4, ey - 4], [ex - 40, ey - 4]], null, 0); }
  else if (pisca || humor === "feliz" || humor === "pose") p.arc(ex, ey + 4, 26, 18, 200, 340, 9);
  else if (humor === "susto") { p.ell(ex, ey, 30, 32, "#fff", 8); p.dot(ex - 3, ey + 2, 9, "#c46a14"); }
  else { p.ell(ex, ey, 26, 24, "#f2c25a", 8); p.dot(ex - 5, ey + 3, 10); p.poly([[ex - 32, ey - 4], [ex - 24, ey - 28], [ex + 26, ey - 26], [ex + 32, ey - 4]], neck, 7); }
});
export const metra = () => art("metra", 700, 520, 1.3, (p) => {
  for (const [a, b] of [[[330, 300], [200, 480]], [[330, 300], [470, 480]], [[330, 300], [330, 490]]] as [P2, P2][]) p.line([a, b], "#2d2f34", 16);
  p.poly([[110, 230], [520, 230], [540, 270], [520, 305], [110, 305]], "#4e5560", 11); p.poly([[130, 240], [500, 240], [500, 262], [130, 262]], "#6c7684", 0);
  p.poly([[500, 255], [680, 262], [680, 282], [500, 288]], "#2a2c32", 9); p.poly([[210, 175], [330, 175], [345, 232], [200, 232]], "#3a4048", 9);
  p.poly([[60, 255], [112, 245], [112, 300], [60, 296]], "#7a4a2c", 9); p.poly([[330, 300], [372, 300], [372, 360], [330, 345]], "#6a5530", 9);
});
export const caminhao = () => art("caminhao", 1500, 700, 1, (p) => {
  p.poly([[60, 300], [820, 300], [820, 470], [60, 470]], "#6f7d4c", 12); p.poly([[60, 300], [820, 300], [820, 330], [60, 330]], "#8a9a62", 0);
  for (let x = 60; x < 820; x += 190) p.stroke([[x, 300], [x, 470]], 6);
  p.poly([[860, 250], [1100, 250], [1260, 380], [1290, 470], [860, 470]], "#6f7d4c", 12); p.poly([[900, 280], [1090, 280], [1190, 380], [900, 380]], "#a9d3e4", 9);
  p.poly([[1260, 440], [1320, 440], [1320, 480], [1260, 480]], "#d8d2a0", 8); p.poly([[820, 470], [1300, 470], [1300, 515], [820, 515]], "#3f4630", 9);
  for (const x of [250, 520, 1050]) { p.ell(x, 520, 100, 100, "#1f2024", 12); p.ell(x, 520, 52, 52, "#9a9ca4", 8); p.ell(x, 520, 14, 14, "#2d2f34", 0); }
  p.poly([[180, 270], [260, 270], [250, 300], [190, 300]], "#2a2c32", 8);
});
export const trigo = (v = 0) => art("trigo" + v, 800, 520, 1.1, (p) => {
  for (let i = 0; i < 9; i++) { const x = 60 + i * 80 + (i * 37 % 30), h = 300 + ((i * 53 + v * 41) % 120), bend = ((i + v) % 3 - 1) * 30;
    p.line([[x, 520], [x + bend / 2, 520 - h / 2], [x + bend, 520 - h]], "#c8a84a", 10);
    for (let k = 0; k < 5; k++) p.ell(x + bend + (k % 2 ? 9 : -9), 520 - h + k * 24 + 20, 11, 20, k % 2 ? "#e8c85a" : "#d8b44a", 5, 0, 360, k % 2 ? 20 : -20); }
});
export const balaCaixa = () => art("balacx", 500, 380, 1.3, (p) => { p.poly([[40, 140], [460, 140], [460, 340], [40, 340]], "#6a7a46", 12); p.poly([[40, 140], [460, 140], [430, 90], [70, 90]], "#8a9a62", 10); p.stroke([[60, 200], [440, 200]], 6); for (let i = 0; i < 5; i++) p.poly([[90 + i * 70, 250], [120 + i * 70, 250], [120 + i * 70, 320], [90 + i * 70, 320]], "#d8a63a", 6); });
