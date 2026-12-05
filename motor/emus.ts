// EP05 - arte detalhada: emu realista, metralhadora Lewis, caminhao, eucalipto, trigo, moinho, fardos, pedras, touceiras, poeira.
import { art } from "./stage";
import { Pen } from "./base/toon";
import { ctex } from "./base/paint";

type P2 = [number, number];
const rng = (s: number) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const spl = (pts: P2[], n = 10): P2[] => { const out: P2[] = [], L = pts.length; for (let i = 0; i < L; i++) { const [a, b, c, d] = [pts[(i + L - 1) % L], pts[i], pts[(i + 1) % L], pts[(i + 2) % L]]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0.5 * (2 * b[0] + (-a[0] + c[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (-a[0] + 3 * b[0] - 3 * c[0] + d[0]) * t3), 0.5 * (2 * b[1] + (-a[1] + c[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (-a[1] + 3 * b[1] - 3 * c[1] + d[1]) * t3)]); } } return out; };
const INK = "#1b1420";
const inside = (pts: P2[], x: number, y: number) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if ((pts[i][1] > y) !== (pts[j][1] > y) && x < ((pts[j][0] - pts[i][0]) * (y - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c; return c; };
/** cacho de penas finas curvas */
const pena = (g: CanvasRenderingContext2D, x: number, y: number, len: number, ang: number, curl: number, w: number, col: string, tip?: string) => {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len, cx = x + Math.cos(ang + curl) * len * 0.55, cy = y + Math.sin(ang + curl) * len * 0.55;
  g.lineCap = "round"; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(cx, cy, x2, y2); g.stroke();
  if (tip) { g.strokeStyle = tip; g.lineWidth = w * 0.55; g.beginPath(); g.moveTo(cx * 0.4 + x2 * 0.6, cy * 0.4 + y2 * 0.6); g.quadraticCurveTo((cx + x2) / 2, (cy + y2) / 2, x2, y2); g.stroke(); }
};

// ---------------------------------------------------------------- EMU
export type EmuOpts = { humor?: "tedio" | "feliz" | "susto" | "pose" | "bravo"; pisca?: boolean; oculos?: boolean; passo?: 0 | 1 | 2 | 3; pesc?: 0 | 1 | 2; bico?: boolean };
export const emu = (o: EmuOpts = {}) => art("emuR2" + JSON.stringify(o), 1200, 1360, 1.3, (p) => {
  const { humor = "tedio", pisca = false, oculos = false, passo = 0, pesc = 0, bico = false } = o, g = p.g, r = rng(7);
  const W = 1200, FY = 1290;
  // ---------------- pernas (atras primeiro)
  const skin = "#8b8478", skinD = "#554f48", skinL = "#b2aa9c";
  const leg = (hx: number, ph: number, back: boolean) => {
    // ph: 0 apoio vertical, 1 passada pra frente, 2 passada pra tras, 3 recolhida
    const kx = hx + [0, -70, 80, -20][ph], ax = kx + [14, -10, 50, 26][ph], ay = [1040, 1000, 1010, 1060][ph], fx = ax + [-24, -66, 70, -34][ph], fy = [FY, FY - 12, FY - 70, FY - 140][ph];
    const base = back ? "#6f685d" : skin, dark = back ? "#453f38" : skinD;
    // coxa/tibia emplumada visivel ate o joelho
    p.line([[hx, 860], [kx, 990], [ax, ay]], base, 78, true);
    // tarso (tubo escamoso)
    p.line([[ax, ay], [fx + 6, fy - 40]], base, 46, true);
    p.stroke([[ax - 14, ay + 4], [ax - 2, ay + 26]], 5, dark);
    // escamas
    g.save(); g.strokeStyle = dark; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const t = i / 9, x = ax + (fx + 6 - ax) * t, y = ay + (fy - 40 - ay) * t; g.beginPath(); g.moveTo(x - 14, y); g.quadraticCurveTo(x, y + 8, x + 14, y); g.stroke(); } g.restore();
    p.stroke([[ax + 12, ay - 10], [fx + 20, fy - 50]], 5, back ? "#8a8276" : skinL);
    // pe: tres dedos com almofadas e garras
    const toes: P2[][] = [[[fx + 6, fy - 40], [fx - 60, fy - 8], [fx - 110, fy + 12]], [[fx + 6, fy - 40], [fx + 6, fy - 4], [fx + 10, fy + 20]], [[fx + 6, fy - 40], [fx + 66, fy - 12], [fx + 112, fy + 6]]];
    for (const t of toes) { p.line(t, base, 26, true); p.stroke([t[1], t[2]], 24, base); const e = t[2]; p.poly([[e[0] - 5, e[1] - 10], [e[0] + (e[0] - t[1][0]) * 0.5 + 8, e[1] + 4], [e[0] - 4, e[1] + 10]], "#2a2623", 5); }
  };
  leg(560, [0, 1, 2, 3][passo], true); leg(500, [1, 2, 0, 0][passo] as number, false);
  // ---------------- pescoco (sob a plumagem do peito)
  const N = [[[480, 620], [400, 480], [360, 300], [340, 150]], [[480, 620], [440, 450], [404, 280], [366, 130]], [[500, 610], [400, 520], [300, 440], [200, 400]]][pesc];
  const nw = [86, 70, 60];
  const neck = (w: number, col: string) => { g.lineCap = "round"; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(N[0][0], N[0][1]); g.bezierCurveTo(N[1][0], N[1][1], N[2][0], N[2][1], N[3][0], N[3][1]); g.stroke(); };
  g.save(); neck(nw[0] + 14, INK); g.restore();
  // gradiente do pescoco: pele azul acinzentada
  { const gr = g.createLinearGradient(N[3][0] - 50, 0, N[0][0] + 50, 0); gr.addColorStop(0, "#b9c3d6"); gr.addColorStop(0.5, "#8f9bb4"); gr.addColorStop(1, "#5a6584"); neck(nw[0], gr as unknown as string); }
  // penugem escura e rala no pescoco
  for (let i = 0; i < 70; i++) { const t = r() * 0.95, x = N[0][0] * (1 - t) ** 3 + 3 * N[1][0] * t * (1 - t) ** 2 + 3 * N[2][0] * t * t * (1 - t) + N[3][0] * t ** 3, y = N[0][1] * (1 - t) ** 3 + 3 * N[1][1] * t * (1 - t) ** 2 + 3 * N[2][1] * t * t * (1 - t) + N[3][1] * t ** 3; pena(g, x + (r() - 0.5) * 34, y + (r() - 0.5) * 20, 14 + r() * 12, -1.2 + r() * 2.3, 0.6, 2.4, r() < 0.5 ? "#3d3a46" : "#6a6270"); }
  // ---------------- corpo: silhueta com franja desgrenhada
  const body: P2[] = (spl([[372, 660], [392, 580], [470, 520], [600, 492], [760, 486], [900, 510], [1000, 580], [1040, 680], [1000, 790], [900, 870], [760, 900], [610, 905], [490, 870], [405, 790], [368, 720]], 8) as P2[]).map(([x, y]) => [330 + (x - 368) * 1.14, 520 + (y - 520) * 0.9] as P2);
  const fringe: P2[] = body;
  p.poly(fringe, "#4a3a2e", 10);
  p.clip(fringe, () => {
    const gr = g.createLinearGradient(0, 510, 0, 890); gr.addColorStop(0, "#9a7e62"); gr.addColorStop(0.45, "#6f5742"); gr.addColorStop(1, "#33271f"); g.fillStyle = gr; g.fillRect(300, 470, 860, 460);
    const pal = ["#3b2e25", "#54402f", "#6d5640", "#85694d", "#a08463", "#c3a781", "#463528"];
    for (let layer = 0; layer < 6; layer++) for (let i = 0; i < 260; i++) {
      const x = 330 + r() * 780, y = 480 + r() * 420; if (!inside(body, x, y)) continue;
      const hy = (y - 510) / 380, ci = Math.min(pal.length - 1, Math.floor((1 - hy) * 3 + r() * 3 - 0.5 + layer * 0.15)), ang = 1.15 + (x - 330) / 780 * 0.45 + (r() - 0.5) * 0.7;
      pena(g, x, y, 54 + r() * 56, ang, (r() - 0.5) * 1.3, 4.6 + r() * 3, pal[Math.max(0, ci)], r() < 0.45 ? "#d1b793" : undefined);
    }
    // sombra de ventre e de dobra
    const sh = g.createLinearGradient(0, 700, 0, 890); sh.addColorStop(0, "rgba(20,12,24,0)"); sh.addColorStop(1, "rgba(20,12,24,.55)"); g.fillStyle = sh; g.fillRect(300, 700, 860, 220);
    g.fillStyle = "rgba(255,226,170,.14)"; g.beginPath(); g.ellipse(700, 560, 260, 36, -0.08, 0, Math.PI * 2); g.fill();
  });
  p.inkRing(fringe, 6, 1.1, 0.5);
  // tufos soltos em volta do contorno (plumagem desgrenhada com dois eixos)
  { const palt = ["#3b2e25", "#54402f", "#6d5640", "#85694d", "#a08463"]; for (let i = 0; i < body.length; i += 1) for (let k = 0; k < 3; k++) { const q = body[i], a2 = body[(i + 1) % body.length], tx = a2[0] - q[0], ty = a2[1] - q[1], l = Math.hypot(tx, ty) || 1; let nx = ty / l, ny = -tx / l; if (!inside(body, q[0] + nx * 8, q[1] + ny * 8) === false) { nx = -nx; ny = -ny; }
      const down = q[1] > 760 ? 1 : q[1] > 600 ? 0.5 : 0.15, ang = Math.atan2(ny + down * 1.2, nx * 0.7 + (q[0] > 800 ? 0.6 : q[0] < 450 ? -0.1 : 0.1)), L = 22 + r() * (q[1] > 780 ? 70 : 34), xx = q[0] + (r() - 0.5) * 14, yy = q[1] + (r() - 0.5) * 10, ci = Math.floor(r() * 4 + (q[1] < 600 ? 1 : 0));
      pena(g, xx, yy, L, ang, (r() - 0.5) * 0.9, 12, INK); pena(g, xx, yy, L - 2, ang, (r() - 0.5) * 0.9, 8, palt[Math.min(4, ci)], r() < 0.35 ? "#c3a781" : undefined); } }
  // coxa emplumada ("calcao") cobrindo a juntura da perna
  { const th: P2[] = spl([[480, 800], [540, 760], [640, 760], [700, 810], [690, 910], [620, 970], [540, 960], [490, 890]], 8); g.save(); g.shadowColor = "rgba(20,10,20,.55)"; g.shadowBlur = 18; p.shadedFill(th, "#5e4a39", "#33271f", -2.2, 220, 0.4, 0.6, 1.2); g.restore();
    p.clip(th, () => { for (let i = 0; i < 150; i++) { const x = 480 + r() * 220, y = 760 + r() * 210; if (!inside(th, x, y)) continue; pena(g, x, y, 40 + r() * 44, 1.4 + (r() - 0.5) * 0.7, (r() - 0.5), 6, ["#3b2e25", "#54402f", "#6d5640", "#85694d"][i % 4], r() < 0.4 ? "#c3a781" : undefined); } });
    for (let i = 0; i < 14; i++) { const x = 500 + r() * 190; pena(g, x, 940 + r() * 20, 26 + r() * 26, 1.5 + (r() - 0.5) * 0.5, 0.3, 11, INK); pena(g, x, 940 + r() * 20, 24 + r() * 22, 1.5 + (r() - 0.5) * 0.5, 0.3, 7, ["#54402f", "#6d5640", "#3b2e25"][i % 3]); } }
  // penas de cima do pescoco ao peito (sobre a base do pescoco)
  for (let i = 0; i < 46; i++) pena(g, 440 + r() * 110, 500 + r() * 70, 40 + r() * 40, 1.2 + (r() - 0.5) * 1.1, (r() - 0.5), 5, ["#54402f", "#6d5640", "#85694d", "#3b2e25"][i % 4], r() < 0.5 ? "#c3a781" : undefined);
  // cauda emplumada
  for (let i = 0; i < 26; i++) pena(g, 1000 + r() * 50, 560 + r() * 180, 60 + r() * 50, 0.2 + r() * 1.1, 0.5, 6, ["#3b2e25", "#54402f", "#6d5640"][i % 3], "#8a6e52");
  // ---------------- cabeca
  const hx = N[3][0], hy = N[3][1];
  const head: P2[] = spl([[hx - 68, hy - 10], [hx - 47, hy - 55], [hx + 3, hy - 73], [hx + 52, hy - 52], [hx + 65, hy - 5], [hx + 42, hy + 47], [hx - 5, hy + 65], [hx - 52, hy + 36]], 8);
  p.shadedFill(head, "#9ea9be", "#5d6886", -2.2, 120, 0.4, 0.7, 1.25); p.inkRing(head, 7, 1.1, 0.5);
  for (let i = 0; i < 26; i++) pena(g, hx - 26 + r() * 60, hy - 49 + r() * 70, 8 + r() * 10, -1.6 + r() * 3, 0.5, 2.2, r() < 0.5 ? "#2e2a38" : "#5a5568");
  // bico (escuro, ligeiramente curvo)
  const bk = bico ? 14 : 0;
  p.poly([[hx - 52, hy - 18], [hx - 146, hy - 5 + bk * 0.3], [hx - 195, hy + 29 + bk], [hx - 156, hy + 39 + bk], [hx - 57, hy + 26]], "#3d3944", 7);
  p.stroke([[hx - 146, hy + 10], [hx - 52, hy + 16]], 3, "#17141c"); p.stroke([[hx - 153, hy - 3], [hx - 91, hy - 10]], 3, "#8a8494"); p.dot(hx - 135, hy + 3, 3, "#0c0a10");
  // olho
  const ex = hx + 2, ey = hy - 18;
  if (oculos) {
    p.stroke([[ex + 24, ey - 4], [hx + 52, hy - 8]], 6, "#15121c");
    p.poly([[ex - 34, ey - 18], [ex + 28, ey - 24], [ex + 30, ey + 10], [ex - 6, ey + 24], [ex - 30, ey + 6]], "#100d16", 8);
    p.poly([[ex - 24, ey - 12], [ex - 4, ey - 15], [ex - 12, ey - 2]], "#3a3550", 0);
    p.stroke([[ex - 28, ey - 20], [ex + 30, ey - 26]], 5, "#15121c");
  } else if (humor === "feliz" || humor === "pose" || pisca) { p.arc(ex, ey + 4, 22, 14, 200, 340, 7); }
  else if (humor === "susto") { p.ell(ex, ey, 24, 26, "#f2e6c6", 7); p.ell(ex - 2, ey, 14, 15, "#e08a1c", 0); p.dot(ex - 3, ey, 7); p.dot(ex - 7, ey - 5, 3, "#fff"); }
  else {
    p.ell(ex, ey, 24, 21, "#e9d6a4", 7); p.ell(ex - 3, ey + 1, 14, 14, "#d9731a", 0); p.dot(ex - 4, ey + 1, 7); p.dot(ex - 8, ey - 4, 3, "#fff");
    const lid = humor === "bravo" ? [[ex - 30, ey - 6], [ex + 26, ey - 26]] : humor === "tedio" ? [[ex - 28, ey - 16], [ex + 26, ey - 8]] : [[ex - 28, ey - 24], [ex + 26, ey - 22]];
    p.poly([[lid[0][0], lid[0][1]], [lid[1][0], lid[1][1]], [ex + 26, ey - 40], [ex - 30, ey - 40]], "#8d98ae", 0); p.stroke([[lid[0][0], lid[0][1]], [lid[1][0], lid[1][1]]], 6);
    for (let k = 0; k < 4; k++) p.stroke([[ex - 20 + k * 11, ey - 22 + k], [ex - 24 + k * 11, ey - 32 + k]], 3);
  }
});

// ---------------------------------------------------------------- METRALHADORA LEWIS
export const lewis = (v = 0) => art("lewis2" + v, 1300, 760, 1.35, (p) => {
  const g = p.g, steel = "#4a5058", steelL = "#8c96a4", steelD = "#22252c", wood = "#8a5a34", woodD = "#4e2f1c";
  // bipe
  for (const [a, b] of [[[430, 360], [330, 700]], [[430, 360], [520, 704]]] as P2[][]) { p.line([a, b], "#343840", 14, true); p.stroke([[b[0] - 24, b[1] + 2], [b[0] + 24, b[1] + 2]], 14, "#1b1d22"); }
  p.poly([[390, 330], [480, 330], [470, 372], [400, 372]], steelD, 8);
  // coronha de madeira
  const stock: P2[] = [[880, 300], [1010, 316], [1210, 350], [1240, 420], [1200, 450], [1040, 410], [880, 372]]; p.shadedFill(spl(stock, 5), wood, woodD, -2.2, 400, 0.4, 0.7, 1.2); p.inkRing(spl(stock, 5), 8, 1.1, 0.4);
  for (let i = 0; i < 12; i++) p.stroke([[920 + i * 24, 322 + i * 3], [940 + i * 24, 342 + i * 6]], 2, "#6a4224");
  p.poly([[1200, 346], [1242, 352], [1252, 440], [1210, 452]], "#2a2c32", 7);
  // corpo do receptor
  p.poly([[500, 250], [900, 244], [900, 370], [500, 376]], steel, 10); p.poly([[500, 250], [900, 244], [900, 270], [500, 276]], steelL, 0);
  for (let i = 0; i < 8; i++) p.stroke([[560 + i * 40, 290], [560 + i * 40, 360]], 3, steelD);
  p.poly([[760, 330], [830, 330], [800, 440], [748, 440]], "#2c2f36", 8); p.poly([[690, 372], [736, 372], [728, 430], [690, 424]], steelD, 6); // empunhadura e gatilho
  // camisa do cano com perfuracoes
  p.poly([[110, 276], [520, 266], [520, 350], [110, 338]], "#5e6670", 10); p.poly([[110, 276], [520, 266], [520, 292], [110, 288]], "#aab4c0", 0);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 17; i++) p.ell(150 + i * 22, 305 + row * 16 + (i % 2 ? 4 : 0) - i * 0.5, 5, 4, "#15171c", 0);
  for (let i = 0; i < 6; i++) p.stroke([[380 + i * 20, 268], [380 + i * 20, 348]], 3, "#2e333b");
  // cano saindo da camisa + quebra-chama
  p.poly([[40, 296], [118, 292], [118, 322], [40, 324]], "#2a2d34", 8); p.poly([[10, 288], [48, 286], [48, 332], [10, 332]], "#171a1f", 7); for (let i = 0; i < 3; i++) p.stroke([[16 + i * 11, 292], [16 + i * 11, 328]], 3, "#43474f");
  // massa de mira
  p.poly([[96, 262], [120, 262], [114, 284], [96, 284]], steelD, 5);
  // carregador de disco (pan) por cima
  const cx = 640, cy = 190;
  p.ell(cx, cy, 168, 92, "#3a3f47", 11); p.ell(cx, cy - 10, 162, 78, "#6a727e", 0);
  g.save(); g.beginPath(); g.ellipse(cx, cy - 10, 160, 76, 0, 0, Math.PI * 2); g.clip(); for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; p.stroke([[cx + Math.cos(a) * 24, cy - 10 + Math.sin(a) * 12], [cx + Math.cos(a) * 160, cy - 10 + Math.sin(a) * 76]], 4, "#2b2f36"); } g.restore();
  p.ell(cx, cy - 12, 48, 24, "#3d434c", 8); p.ell(cx, cy - 14, 22, 11, "#8c96a4", 5); p.ell(cx - 60, cy - 40, 40, 14, "#a8b2c0", 0);
  p.poly([[cx - 40, cy + 62], [cx + 40, cy + 62], [cx + 52, 256], [cx - 52, 256]], "#2a2d34", 8);
  // cabo de carregar e alca
  p.line([[560, 250], [610, 218], [830, 214], [880, 244]], "#2a2d34", 9, true);
  // brilho
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(540, 256, 340, 5);
});

// ---------------------------------------------------------------- CAMINHAO (Chevrolet 1930s, aberto, lona)
export const caminhao = () => art("caminhaoR", 2000, 900, 1, (p) => {
  const g = p.g, od = "#68754a", odL = "#8a9a66", odD = "#3d4630", tire = "#1b1a1d", chrome = "#c8ced6";
  // carroceria de madeira com ripas
  p.poly([[60, 330], [980, 320], [980, 600], [60, 610]], "#8d6a40", 12); for (let x = 60; x < 980; x += 52) p.stroke([[x, 332], [x, 604]], 4, "#5a3f22"); for (const y of [420, 520]) p.stroke([[60, y + 2], [980, y]], 5, "#5a3f22");
  p.poly([[40, 316], [1000, 306], [1000, 346], [40, 356]], odD, 9); p.poly([[40, 596], [1000, 590], [1000, 624], [40, 632]], odD, 9);
  // pneu sobressalente e caixotes de balas
  p.ell(160, 470, 76, 76, tire, 10); p.ell(160, 470, 40, 40, "#8a8e98", 6); p.ell(160, 470, 10, 10, "#2d2f34", 0);
  // cabine
  p.poly([[1010, 250], [1230, 250], [1380, 410], [1430, 520], [1430, 620], [1010, 620]], od, 13); p.poly([[1010, 250], [1230, 250], [1380, 410], [1010, 410]], odL, 0);
  p.poly([[1050, 290], [1220, 290], [1330, 410], [1050, 410]], "#a9d3e4", 10); p.poly([[1070, 300], [1130, 300], [1100, 400], [1070, 400]], "rgba(255,255,255,.6)", 0);
  p.stroke([[1200, 300], [1300, 400]], 8, odD); p.poly([[1060, 440], [1270, 440], [1270, 590], [1060, 590]], odL, 9); p.stroke([[1250, 500], [1230, 500]], 10, "#d8d2a0");
  // capo e grade
  p.poly([[1400, 430], [1650, 440], [1700, 520], [1700, 640], [1400, 640]], od, 13); p.poly([[1400, 430], [1650, 440], [1690, 500], [1400, 490]], odL, 0);
  for (let i = 0; i < 4; i++) p.stroke([[1470 + i * 55, 455], [1500 + i * 55, 520]], 5, odD);
  p.poly([[1690, 500], [1760, 510], [1768, 650], [1690, 650]], chrome, 11); for (let i = 0; i < 6; i++) p.stroke([[1700, 530 + i * 20], [1758, 530 + i * 20]], 4, "#5a6068");
  p.ell(1688, 470, 36, 36, "#f2e7a8", 9); p.ell(1688, 470, 18, 18, "#fff8d0", 0); p.poly([[1664, 440], [1720, 436], [1712, 424], [1672, 426]], chrome, 5);
  // para-choques e estribo
  p.poly([[1740, 664], [1790, 664], [1790, 690], [1740, 690]], chrome, 8); p.poly([[1010, 640], [1700, 646], [1700, 668], [1010, 662]], "#2a2c32", 8);
  p.poly([[1000, 600], [1400, 606], [1400, 636], [1000, 630]], odD, 7);
  // paralamas
  for (const x of [1300, 400, 700]) { const w = x === 1300 ? 130 : 0; if (x === 1300) p.poly([[x - 140, 640], [x - 100, 570], [x + 110, 570], [x + 160, 650]], od, 11); }
  // rodas raiadas
  const roda = (x: number, y: number, rr: number) => { p.ell(x, y, rr, rr, tire, 12); p.ell(x, y, rr * 0.78, rr * 0.78, "#d8d2c0", 6); p.ell(x, y, rr * 0.62, rr * 0.62, tire, 0); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.stroke([[x + Math.cos(a) * rr * 0.14, y + Math.sin(a) * rr * 0.14], [x + Math.cos(a) * rr * 0.6, y + Math.sin(a) * rr * 0.6]], 5, "#7a7468"); } p.ell(x, y, rr * 0.2, rr * 0.2, chrome, 7); };
  roda(1290, 700, 126); roda(640, 700, 126); roda(430, 700, 126);
  p.ell(1290, 700, 126 * 0.2, 126 * 0.2, chrome, 0);
  // suportes da lona
  for (const x of [200, 520, 840]) p.stroke([[x, 320], [x, 120]], 10, odD); p.poly([[200, 130], [840, 130], [840, 160], [200, 160]], "#c8bd96", 9);
});

// ---------------------------------------------------------------- EUCALIPTO (cinza-esverdeado, tronco claro e torto)
export const eucalipto = (v = 0) => art("euc" + v, 1100, 1400, 1, (p) => {
  const g = p.g, r = rng(40 + v * 13);
  const tr = [[[560, 1400], [520, 1100], [540, 800], [600, 560]], [[540, 1400], [600, 1060], [520, 760], [470, 520]], [[580, 1400], [540, 1180], [620, 900], [560, 640]]][v % 3];
  const branch = (a: P2, b: P2, c: P2, w: number) => { p.line([a, c, b], "#cfc5b0", w, true); };
  g.lineCap = "round";
  // galhos
  branch([tr[2][0], tr[2][1]], [tr[3][0] - 300 + v * 30, tr[3][1] - 70], [tr[2][0] - 150, tr[2][1] - 120], 36); branch([tr[2][0], tr[2][1] + 40], [tr[3][0] + 310, tr[3][1] - 40], [tr[2][0] + 180, tr[2][1] - 100], 32); branch([tr[3][0], tr[3][1]], [tr[3][0] - 120, tr[3][1] - 300], [tr[3][0] - 60, tr[3][1] - 170], 24);
  // tronco
  g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(tr[0][0], tr[0][1]); g.bezierCurveTo(tr[1][0], tr[1][1], tr[2][0], tr[2][1], tr[3][0], tr[3][1]); g.stroke();
  const gr = g.createLinearGradient(tr[0][0] - 40, 0, tr[0][0] + 40, 0); gr.addColorStop(0, "#efe8d8"); gr.addColorStop(0.6, "#cdbfa2"); gr.addColorStop(1, "#8a7d66"); g.strokeStyle = gr; g.lineWidth = 62; g.beginPath(); g.moveTo(tr[0][0], tr[0][1]); g.bezierCurveTo(tr[1][0], tr[1][1], tr[2][0], tr[2][1], tr[3][0], tr[3][1]); g.stroke();
  for (let i = 0; i < 40; i++) { const t = r(), y = 1400 - t * 800, x = tr[0][0] + (r() - 0.5) * 40 + Math.sin(t * 4) * 20; g.strokeStyle = r() < 0.5 ? "#9a8e74" : "#f6f0e2"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 10, y + 24 + r() * 30); g.stroke(); }
  for (let i = 0; i < 10; i++) { const y = 1380 - i * 80; p.stroke([[tr[0][0] - 28, y], [tr[0][0] + 18, y + 10]], 6, "#6a5e48"); }
  // copas em tufos de folhas finas
  const folha = (cx: number, cy: number, n: number, rr: number) => {
    const cols = ["#4b6a4c", "#5f7f5a", "#76946a", "#8fae80", "#37523b"];
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rr, x = cx + Math.cos(a) * d * 1.25, y = cy + Math.sin(a) * d * 0.8, h = (y - cy) / rr;
      g.strokeStyle = cols[Math.max(0, Math.min(4, Math.floor((1 - h) * 2.4 + r() * 1.6)))]; g.lineWidth = 5 + r() * 3; g.lineCap = "round"; const ang = Math.PI / 2 + (r() - 0.5) * 1.1, L = 46 + r() * 50;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang) * L * 0.4 + 10, y + L * 0.5, x + Math.cos(ang) * L, y + Math.sin(ang) * L); g.stroke(); }
  };
  const clumps: P2[] = [[tr[3][0] - 300 + v * 30, tr[3][1] - 70], [tr[3][0] + 310, tr[3][1] - 40], [tr[3][0] - 120, tr[3][1] - 300], [tr[3][0] + 40, tr[3][1] - 120], [tr[3][0] - 170, tr[3][1] + 20], [tr[3][0] + 170, tr[3][1] - 220]];
  for (const [cx, cy] of clumps) folha(cx, cy, 340, 150);
});

// ---------------------------------------------------------------- TRIGO, TOUCEIRAS, PEDRAS, FARDOS, MOINHO
export const trigoMaduro = (v = 0) => art("trigoM" + v, 700, 600, 1.1, (p) => {
  const g = p.g, r = rng(900 + v * 17);
  for (let i = 0; i < 26; i++) { const x = 30 + r() * 640, h = 330 + r() * 230, bend = (r() - 0.5) * 80, y0 = 600; g.strokeStyle = r() < 0.5 ? "#b99a3c" : "#d6b954"; g.lineWidth = 5; g.lineCap = "round";
    g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + bend * 0.2, y0 - h * 0.6, x + bend, y0 - h); g.stroke();
    const ex = x + bend, ey = y0 - h; for (let k = 0; k < 11; k++) { const kk = k / 11, gx = ex - bend * 0.08 * kk, gy = ey + k * 14 - 6; for (const s of [-1, 1]) { g.fillStyle = (k + (s > 0 ? 1 : 0)) % 2 ? "#e8cc66" : "#caa743"; g.beginPath(); g.ellipse(gx + s * 9, gy, 6, 13, s * 0.35, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#7a6428"; g.lineWidth = 1.5; g.stroke(); } }
    for (let k = 0; k < 6; k++) { g.strokeStyle = "#f0dc88"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(ex + (k - 3) * 3, ey + k * 4); g.lineTo(ex + (k - 3) * 9, ey - 52 - (k % 3) * 10); g.stroke(); } }
});
export const touceira = (v = 0) => art("touc" + v, 600, 420, 1.1, (p) => {
  const g = p.g, r = rng(300 + v * 9); const cols = ["#7a6a38", "#9c8a48", "#b8a35a", "#c9b673", "#5e5a30"];
  for (let i = 0; i < 90; i++) { const x = 300 + (r() - 0.5) * 380, h = 120 + r() * 260, bend = (x - 300) * 0.35 + (r() - 0.5) * 60; g.strokeStyle = cols[Math.floor(r() * cols.length)]; g.lineWidth = 3 + r() * 3; g.lineCap = "round"; g.beginPath(); g.moveTo(x, 420); g.quadraticCurveTo(x + bend * 0.3, 420 - h * 0.6, x + bend, 420 - h); g.stroke(); }
});
export const pedra = (v = 0) => art("pedraR" + v, 520, 340, 1.2, (p) => {
  const pts = spl([[40, 300], [60, 190], [150, 100], [280, 70], [400, 110], [470, 200], [480, 290]], 8); p.shadedFill(pts, "#b2a48c", "#5e5448", -2.2, 360, 0.45, 0.75, 1.3); p.inkRing(pts, 8, 1.1, 0.5);
  const r = rng(v * 7 + 3); p.clip(pts, () => { for (let i = 0; i < 60; i++) p.dot(60 + r() * 400, 110 + r() * 190, 2 + r() * 3, "rgba(60,50,40,.25)"); p.stroke([[150, 120], [210, 200], [190, 270]], 4, "#5e5448"); p.stroke([[330, 100], [300, 180]], 3, "#5e5448"); });
});
export const fardo = () => art("fardoR", 700, 460, 1.2, (p) => {
  const g = p.g, r = rng(11); p.poly([[40, 100], [660, 100], [660, 420], [40, 420]], "#d0b25a", 11); p.clip([[40, 100], [660, 100], [660, 420], [40, 420]], () => { for (let i = 0; i < 160; i++) { const x = 40 + r() * 620, y = 100 + r() * 320; g.strokeStyle = r() < 0.5 ? "#a98a36" : "#ecd27a"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + r() * 40, y + (r() - 0.5) * 8); g.stroke(); } });
  for (const x of [170, 350, 530]) p.stroke([[x, 100], [x, 420]], 7, "#4a3a22");
  p.poly([[40, 100], [90, 60], [610, 60], [660, 100]], "#e2c768", 9);
});
export const moinho = () => art("moinhoR", 900, 1500, 1, (p) => {
  const g = p.g, steel = "#8a929c", dk = "#3a3f47";
  for (const [a, b] of [[[250, 1480], [420, 560]], [[650, 1480], [480, 560]]] as P2[][]) p.line([a, b], steel, 16, true);
  for (let i = 0; i < 9; i++) { const y = 1440 - i * 100, t = (1440 - y) / 880, x0 = 250 + (420 - 250) * t, x1 = 650 + (480 - 650) * t; p.stroke([[x0, y], [x1, y]], 8, steel); p.stroke([[x0, y], [x1, y - 100 > 560 ? y - 100 : 560]], 6, "#6a727c"); p.stroke([[x1, y], [x0, y - 100 > 560 ? y - 100 : 560]], 6, "#6a727c"); }
  p.poly([[390, 540], [510, 540], [500, 600], [400, 600]], dk, 9);
  const cx = 450, cy = 470; p.stroke([[cx, cy], [cx + 330, cy + 10]], 10, "#505862"); p.poly([[cx + 300, cy - 70], [cx + 470, cy - 80], [cx + 470, cy + 60], [cx + 300, cy + 40]], "#a9362f", 9);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; p.poly([[cx + Math.cos(a - 0.1) * 40, cy + Math.sin(a - 0.1) * 40], [cx + Math.cos(a - 0.12) * 250, cy + Math.sin(a - 0.12) * 250], [cx + Math.cos(a + 0.1) * 250, cy + Math.sin(a + 0.1) * 250]], "#9aa2ac", 3); }
  p.ell(cx, cy, 250, 250, null, 7); p.ell(cx, cy, 150, 150, null, 4); p.ell(cx, cy, 30, 30, dk, 8);
});
export const poeira = (v = 0) => art("poeira" + v, 600, 300, 1.2, (p) => { const g = p.g, r = rng(v + 4); for (let i = 0; i < 28; i++) { const x = 60 + r() * 480, y = 80 + r() * 150, rr = 30 + r() * 52; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, "rgba(222,190,140,.55)"); gr.addColorStop(1, "rgba(222,190,140,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); } });
export const sacos = () => art("sacosR", 760, 360, 1.2, (p) => { const g = p.g; for (const [x, y, w] of [[40, 190, 220], [260, 190, 220], [480, 190, 220], [150, 60, 220], [370, 60, 220]]) { const pts = spl([[x, y + 70], [x + 10, y + 10], [x + w * 0.5, y - 6], [x + w - 10, y + 10], [x + w, y + 70], [x + w - 12, y + 128], [x + w * 0.5, y + 138], [x + 12, y + 128]], 6); p.shadedFill(pts, "#c8b284", "#7a6a48", -2.2, 200, 0.4, 0.8, 1.25); p.inkRing(pts, 6, 1.1, 0.5); p.stroke([[x + 30, y + 40], [x + w - 40, y + 60]], 3, "#8f7e56"); p.stroke([[x + 50, y + 80], [x + w - 60, y + 96]], 3, "#8f7e56"); } });
export const caixaBalas = () => art("cxbala", 520, 360, 1.3, (p) => { p.poly([[30, 130], [460, 130], [490, 330], [30, 330]], "#6d7a4a", 11); p.poly([[30, 130], [460, 130], [440, 90], [60, 90]], "#8a9866", 9); p.poly([[460, 130], [490, 330], [510, 300], [490, 110], [440, 90]], "#4d5a38", 8); p.stroke([[140, 130], [140, 330]], 6, "#3d4630"); p.stroke([[350, 130], [350, 330]], 6, "#3d4630"); p.poly([[180, 190], [310, 190], [310, 260], [180, 260]], "#d8d2a0", 6); p.stroke([[196, 215], [294, 215]], 5, "#4a3a22"); p.stroke([[196, 238], [270, 238]], 4, "#4a3a22"); p.poly([[200, 100], [250, 100], [250, 126], [200, 126]], "#8a8e98", 6); });
export const cerca = () => art("cercaR", 1500, 400, 1, (p) => {
  const g = p.g, r = rng(2);
  for (const y of [120, 215, 305]) { g.strokeStyle = "#0e0c12"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, y); for (let x = 60; x <= 1500; x += 60) g.lineTo(x, y + Math.sin(x * 0.02 + y) * 3 + 2); g.stroke(); g.strokeStyle = "#a9b0ba"; g.lineWidth = 3; g.stroke();
    for (let x = 50; x < 1500; x += 140) { p.stroke([[x - 9, y - 9], [x + 9, y + 9]], 3, "#6a727c"); p.stroke([[x - 9, y + 9], [x + 9, y - 9]], 3, "#6a727c"); } }
  for (const x of [20, 380, 740, 1100, 1460]) { const pts: P2[] = [[x - 16, 400], [x - 14, 70], [x - 6, 54], [x + 8, 60], [x + 16, 400]]; p.poly(pts, "#8a6a44", 9); for (let i = 0; i < 10; i++) p.stroke([[x - 10 + (i % 3) * 8, 90 + i * 28], [x - 10 + (i % 3) * 8 + 3, 112 + i * 28]], 2, "#5a4026"); }
});
export const corvo = (asa = 0) => art("corvoR" + asa, 520, 420, 1.3, (p) => { const g = p.g; const b = spl([[120, 240], [190, 180], [300, 170], [380, 220], [350, 300], [230, 330], [150, 300]], 8); p.shadedFill(b, "#24222c", "#0f0e14", -2.2, 240, 0.4, 0.7, 1.3); p.inkRing(b, 6, 1.1, 0.5); p.poly([[360, 250], [490, 320], [470, 340], [340, 290]], "#17151c", 6); const h = spl([[84, 190], [120, 150], [180, 154], [190, 210], [140, 250], [96, 232]], 6); p.shadedFill(h, "#2a2832", "#0f0e14", -2.2, 140, 0.4, 0.7, 1.3); p.inkRing(h, 6, 1.1, 0.5); p.poly([[88, 196], [20, 214], [88, 222]], "#14121a", 5); p.dot(120, 188, 6, "#f4efe0"); p.dot(118, 188, 3); if (asa) p.poly([[200, 190], [330, 70], [390, 90], [300, 220]], "#1a1820", 6); else p.poly([[200, 210], [300, 230], [330, 270], [220, 270]], "#1a1820", 6); p.stroke([[190, 320], [188, 380]], 5, "#555"); p.stroke([[250, 322], [252, 380]], 5, "#555"); });

export const corvoVoo = (v: 0 | 1 = 0) => art("corvoVoo" + v, 400, 200, 1.5, (p) => { const g = p.g; g.strokeStyle = "#1c1a22"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(40, v ? 120 : 60); g.quadraticCurveTo(120, v ? 40 : 110, 200, 100); g.quadraticCurveTo(280, v ? 40 : 110, 360, v ? 120 : 60); g.stroke(); p.dot(200, 104, 14, "#1c1a22"); });
