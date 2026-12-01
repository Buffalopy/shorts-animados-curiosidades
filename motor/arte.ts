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
