// EP01 - A Rinoceronte Vereadora. Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, C, S, Card, Painted, Stage, DAY, INDOOR, Mood, V } from "../../motor/stage";
import { cedula, cedulaNome, cartaz, gente, placa, rino, simbolo } from "../../motor/arte";
import { Caixote, Camara, Ferrovia, Lampada, Mesa, NOITE, Redacao, Roda, Rua, Sala, Zoo } from "../../motor/cenarios";
import { Etiqueta, Faixa, Legenda, Seguir } from "../../motor/hud";
import type { Expr, Outfit, FrontOpts } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const back = (x: number) => { x = clamp(x); return x <= 0 ? 0.001 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; };
const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const R = (i: number) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
const TARDE: Mood = { sun: [-9, 5, 5], lit: [1.6, 1.0, 0.6], shade: [0.3, 0.22, 0.46], lift: [0.05, 0.03, 0.1], fog: "#e89a7c", fogNear: 14, fogFar: 90 };
const FRIO: Mood = { sun: [6, 8, 6], lit: [1.1, 1.05, 1.15], shade: [0.3, 0.28, 0.5], lift: [0.03, 0.03, 0.09], fog: "#8890b8", fogNear: 40, fogFar: 200 };

// ---------- elenco ----------
const POVO: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "tophat" },
  { jacket: "#a8452f", pants: "#3b3f52", boots: "#4a3426", hat: "bonnet", dress: "#d9a441" },
  { jacket: "#5d7a3a", pants: "#4a3a30", boots: "#2a201a", hat: "fedora", cap: "#8a6a48", moustache: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", skin: "#c99067" },
  { jacket: "#2f5f6a", pants: "#2a2c3a", boots: "#241a1a", hat: "cap", cap: "#c9803a", glasses: true, skin: "#f5c9a0" },
  { jacket: "#b86a8a", pants: "#3b3f52", boots: "#4a3426", hat: "bonnet", dress: "#4f86b8", skin: "#ecd0b6" },
];
const REPORTER: Outfit = { jacket: "#b5703f", pants: "#3b3f52", boots: "#3a2418", hat: "fedora", cap: "#6a5240", band: "#a8332c", glasses: true };
const PREFEITO: Outfit = { jacket: "#2e3450", pants: "#2a2c3a", boots: "#241a1a", hat: "tophat", moustache: "#3a2a20", build: "stout", sash: "#c0353a" };
const JUIZ: Outfit = { jacket: "#2a2430", pants: "#2a2430", boots: "#18141a", hat: "hair", hair: "#d8d4dc", glasses: true, moustache: "#bdb7c4", dress: "#2a2430" };
const CRIANCA: Outfit = { jacket: "#e8803a", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#d2433a", build: "kid" };

type PO = FrontOpts & { p: V; o: Outfit; h?: number; t: number; i?: number; pulo?: number; anda?: boolean; flip?: boolean };
/** pessoa viva: pisca, respira, balanca, anda ou pula */
const Gente: React.FC<PO> = ({ p, o, h = 2.4, t, i = 0, pulo = 0, anda, flip, ...f }) => {
  const blink = (t + i * 0.83) % 2.9 < 0.11;
  const phase = anda ? Math.floor(((t * 1.5 + i * 0.3) % 1) * 12) / 12 : 0;
  const jump = Math.abs(Math.sin(t * 5.4 + i * 1.9)) * pulo;
  const wave = f.wave !== undefined ? Math.round(Math.sin(t * 9 + i) * 3) / 3 : undefined;
  const roll = Math.sin(t * 2.1 + i * 2) * 0.018;
  return <Card p={[p[0], p[1] + jump, p[2]]} roll={roll} flip={flip} h={h * (1 + 0.008 * Math.sin(t * 3.3 + i))} shadow={0.34}
    t={gente(o, { seed: (i % 6) + 1, ...f, wave, blink, ...(anda ? { mode: "stroll" as const, phase } : {}) })} />;
};
const Rino: React.FC<{ p: V; t: number; h?: number; faixa?: boolean; humor?: "tedio" | "feliz" | "susto"; roll?: number }> = ({ p, t, h = 2.85, faixa = true, humor = "tedio", roll = 0 }) => (
  <Card p={p} roll={roll} t={rino({ faixa, humor, pisca: t % 2.6 < 0.12 })} h={h * (1 + 0.012 * Math.sin(t * 2.8))} shadow={0.45} foot={0.045} />
);
const Chuva: React.FC<{ t: number; n: number; area: V; y?: number; base?: V; w?: number }> = ({ t, n, area, y = 7, base = [0, 0, 0], w = 0.3 }) => (
  <>{Array.from({ length: n }).map((_, i) => { const fall = (R(i) * y + t * (1.2 + R(i + 3))) % y;
    return <Painted key={i} p={[base[0] + (R(i + 1) - 0.5) * area[0] + Math.sin(t * 2 + i) * 0.18, base[1] + y - fall, base[2] + (R(i + 2) - 0.5) * area[2]]} r={[Math.sin(t * 3 + i) * 0.6, Math.sin(t + i) * 0.8, t * (R(i) - 0.5) * 3 + i]} w={w} h={w * 1.3} t={cedula()} />; })}</>
);
const povo = (t: number, n: number, z: number, expr: Expr, o: { dx?: number; pulo?: number; h?: number; aceno?: boolean; x?: number } = {}) =>
  Array.from({ length: n }).map((_, i) => <Gente key={i} i={i} t={t} o={POVO[i % 6]} h={o.h ?? 2.3} p={[(o.x ?? 0) + (i - (n - 1) / 2) * (o.dx ?? 0.95), 0, z - (i % 2) * 1.1]} expr={expr} pulo={o.pulo} wave={o.aceno && i % 2 === 0 ? 0 : undefined} />);

type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number; foco?: V };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });

const SHOTS: Shot[] = [
  // 0 gancho
  { t: 0, mood: DAY, cam: c([-1.7, 1.2, 10.4], [-0.9, 1.35, 8.1], [0.05, 2.5, 0], [0.05, 2.2, 0], { fov: 46, roll: -0.05, blur: 11 }),
    set: (u, t) => <><Rua /><Rino p={[0.1, 0, 0]} t={t} /><Gente i={1} t={t} o={POVO[0]} expr="shock" p={[-1.95, 0, -1.8]} /><Gente i={3} t={t} o={POVO[1]} expr="grin" p={[2.15, 0, -1.7]} wave={0} /><Chuva t={t} n={34} area={[7, 0, 5]} /></> },
  { t: at(3), mood: DAY, shake: 1, cam: c([1.8, 0.55, 7.2], [-0.4, 0.8, 9], [0, 2.5, 0], [0, 3, 0], { fov: 50, roll: 0.07, blur: 10 }),
    set: (u, t) => <><Rua /><Rino p={[0, 0, 0]} t={t} humor="susto" /><Chuva t={t * 1.7} n={120} area={[8, 0, 6]} y={8} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto={Math.round(ease(u / 1.3) * 100) + " MIL VOTOS"} y={250} /> },
  { t: at(9), mood: DAY, cam: c([0, 1.7, 8.8], [0, 1.7, 10], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, blur: 9 }),
    set: (u, t) => { const g = u > 0.75; return <><Rua />{!g ? <Rino p={[0, 0, 0]} t={t} /> : <>{u < 1.35 && <Card p={[0, 0.1, 0.1]} t={simbolo("fumaca")} h={3.6 * back((u - 0.75) / 0.25) * (1 - 0.5 * clamp((u - 1.1) / 0.25))} shadow={0} />}{u > 1.35 && <Card p={[0, 1.6 + Math.sin(t * 5) * 0.12, 0]} t={simbolo("duvida")} h={2 * back((u - 1.35) / 0.3)} shadow={0} />}</>}<Gente i={1} t={t} o={POVO[0]} expr={g ? "shock" : "neutral"} p={[-1.7, 0, 0.7]} /><Gente i={4} t={t} o={POVO[2]} expr={g ? "nervous" : "neutral"} p={[1.75, 0, 0.5]} /></>; } },
  // 1959
  { t: at(14), mood: DAY, cam: c([2.4, 4.6, 13.5], [0.4, 2.2, 10.5], [0, 2.4, -1], [0, 2.4, -1], { fov: 46, blur: 6 }),
    set: (u, t) => <><Rua />{Array.from({ length: 7 }).map((_, i) => { const dir = i % 2 ? 1 : -1; return <Gente key={i} i={i} t={t} o={POVO[i % 6]} anda expr="neutral" facing={dir as 1} p={[((((i * 1.7 + dir * t * 0.8) % 9) + 9) % 9) - 4.5, 0, 1.5 - i * 0.65]} h={2.2} />; })}</>,
    hud: (u) => <Faixa u={u - 0.45} texto="1959" sub="SÃO PAULO" y={260} /> },
  { t: at(18), mood: DAY, cam: c([-2.6, 1.5, 8.6], [-0.2, 1.7, 8.2], [-0.8, 2.3, -1], [0.2, 2.3, -1], { fov: 46, roll: 0.03, blur: 9 }),
    set: (u, t) => <><Rua />{[-1.65, 0, 1.65].map((x, i) => <group key={x}><Caixote p={[x, 0.4, -0.6]} s={[1.15, 0.8, 0.8]} /><Gente i={i + 2} t={t} o={[POVO[0], PREFEITO, POVO[2]][i]} expr={["grin", "laugh", "smile"][i] as Expr} wave={0} p={[x, 0.8, -0.6]} h={2.1} /><group position={[x, 4.05 + Math.sin(t * 2 + i) * 0.06, -1.4]}><Painted p={[0, 0, 0]} w={1.35} h={1.9} t={cartaz(i)} /></group></group>)}<Gente i={5} t={t} o={POVO[4]} expr="stern" p={[-0.8, 0, 2]} h={2} /></> },
  { t: at(24), mood: DAY, cam: c([0, 1.8, 8.2], [0.2, 1.75, 5.6], [0, 1.85, 0], [0.1, 1.8, 0], { fov: 44, blur: 12 }),
    set: (u, t) => <><Rua />{povo(t, 5, 0.3, u > 1.6 ? "stern" : "neutral", { dx: 0.9 })}</>,
    hud: (u) => <Faixa u={u - 1.7} texto="SEM PACIÊNCIA" cor="#ff8a65" y={330} /> },
  // chegada
  { t: at(33), mood: DAY, cam: c([2.8, 2.4, 10.4], [0.6, 1.9, 9], [0.8, 2, 0], [0, 2, 0], { fov: 46, blur: 8 }),
    set: (u, t) => { const x = 7.5 - 7.5 * ease(u / 2.8); return <><Zoo semPortal /><group position={[x, 0, 0]}><B p={[0, 0.72, 0]} s={[3.3, 0.22, 1.5]} c="#7d4a28" /><Caixote p={[0, 1.9, -0.1]} s={[2.7, 2.1, 1.3]} texto="DO RIO" />{[-1.1, 1.1].map((w) => <Roda key={w} p={[w, 0.46, 0.85]} giro={x * 2.2} />)}</group><Gente i={3} t={t} o={POVO[3]} anda expr="smile" facing={-1} p={[x - 2.3, 0, 0.7]} /></>; },
    hud: (u) => <Faixa u={u - 0.2} texto="1 ANO ANTES" cor="#8fe0d0" y={240} /> },
  { t: at(40), mood: DAY, cam: c([0, 2, 10.4], [0, 1.7, 8.6], [0, 2.1, 0], [0, 2, 0], { fov: 46, blur: 9 }),
    set: (u, t) => { const cut = u > at(46) - at(40), k = ease((u - (at(46) - at(40))) * 3); return <><Zoo /><Rino p={[0.5, Math.max(0, 2.5 - u * 4), -0.7]} t={t} faixa={false} humor="feliz" h={2.6} />{[-1, 1].map((s) => <B key={s} p={[s * (0.9 + 0.55 * k), 1.0 - 0.55 * k, 1.5]} s={[1.85, 0.22, 0.05]} r={[0, 0, -s * 0.55 * k]} c="#e63950" />)}{[-1, 1].map((s) => <group key={s}><C p={[s * 1.85, 0.6, 1.5]} rt={0.07} h={1.2} c="#e0aa4f" /><S p={[s * 1.85, 1.28, 1.5]} rad={0.13} c="#e0aa4f" /></group>)}<Gente i={2} t={t} o={PREFEITO} expr={cut ? "laugh" : "smile"} wave={cut ? 0 : undefined} p={[-1.55, 0, 1.9]} h={2.1} />{cut && Array.from({ length: 50 }).map((_, i) => { const q = u - (at(46) - at(40)); return <B key={i} p={[(R(i) - 0.5) * 5 * Math.min(1, q * 2), 1.2 + R(i + 1) * 4 * Math.min(1, q * 2.5) - q * q * 0.8, 1 + R(i + 2)]} s={[0.1, 0.16, 0.02]} r={[t * 4 + i, t * 3, i]} c={["#e63950", "#ffd23f", "#35a7ff", "#6ad06a"][i % 4]} cast={false} />; })}</>; } },
  { t: at(49), mood: DAY, cam: c([-1, 4.6, 10.8], [0.4, 2.5, 9.4], [0, 1.7, -0.5], [0, 2, -0.5], { fov: 46, blur: 8 }),
    set: (u, t) => <><Zoo /><Rino p={[0, 0, -2]} t={t} faixa={false} humor="feliz" h={3.2} />{povo(t, 5, 1.6, "laugh", { dx: 0.9, pulo: 0.3, h: 1.8, aceno: true })}{Array.from({ length: 11 }).map((_, i) => { const k = (u * 0.5 + R(i)) % 1; return <Card key={i} p={[(R(i + 5) - 0.5) * 4, 1.8 + k * 3.6, -1.2 + R(i)]} t={simbolo("coracao")} h={(0.35 + R(i + 2) * 0.35) * Math.min(1, k * 4)} roll={Math.sin(t * 3 + i) * 0.3} shadow={0} />; })}</> },
  // nascimento
  { t: at(55), mood: TARDE, cam: c([-0.8, 1.3, 6.4], [0.5, 1.6, 8], [0, 1.4, 0], [0, 1.9, 0], { fov: 44, roll: -0.03, blur: 14 }),
    set: (u, t) => { const g = 1.1 + ease(u / 4) * 0.9; return <><Zoo semPortal /><Rino p={[0, Math.abs(Math.sin(t * 3.5)) * 0.22, 0]} t={t} faixa={false} humor="feliz" h={g} />{Array.from({ length: 6 }).map((_, i) => <Card key={i} p={[(R(i) - 0.5) * 3.4, 0.8 + ((t * 0.3 + R(i + 1)) % 1) * 2, -0.5]} t={simbolo("coracao")} h={0.25} shadow={0} />)}</>; },
    hud: (u) => <Faixa u={u - 1.4} texto="RIO, 1954" sub="NASCE CACARECO" cor="#ffd9a0" y={250} /> },
  // jornalista
  { t: at(64), mood: INDOOR, cam: c([2.2, 3.1, 8.4], [0.8, 2.7, 6.6], [-0.1, 2.4, -0.6], [-0.1, 2.5, -0.6], { fov: 46, roll: -0.025, blur: 9 }),
    set: (u, t) => { const idea = at(71) - at(64); return <><Redacao /><Gente i={2} t={t} o={REPORTER} expr={u > idea ? "grin" : "neutral"} facing={1} p={[-0.2, 0.42, -0.55]} h={2.85} />{u > idea && <Card p={[0.15, 3.55, -0.4]} t={simbolo("lampada")} h={1.15 * back((u - idea) / 0.3)} shadow={0} />}</>; },
    hud: (u) => u < 3.4 ? <Faixa u={u - (at(67) - at(64))} texto="ITABORAÍ MARTINS" sub="JORNALISTA" cor="#fff6e0" y={1470} giro={-2} /> : null },
  { t: at(72), mood: INDOOR, cam: c([0.2, 2.4, 7.8], [0, 2.4, 6.7], [0, 2.4, 0], [0, 2.4, 0], { fov: 46, roll: 0.04, blur: 10 }),
    set: (u, t) => <><Sala id="red2" cor={["#3f8076", "#4c9084"]} tipo="listra" /><Lampada p={[0, 5, -1]} /><Rino p={[0.55, 0, -0.9]} t={t} h={2.35} humor={u > 1 ? "susto" : "tedio"} /><Gente i={2} t={t} o={REPORTER} expr="grin" facing={1} wave={0} p={[-1.15, 0, 0.9]} h={2.35} /></>,
    hud: (u) => <Faixa u={u - 0.15} texto="E SE FOSSE ELA?" y={330} /> },
  // piada
  { t: at(78), mood: DAY, shake: 0.7, cam: c([-2.8, 1.1, 7.6], [1.4, 1.6, 9], [0, 2.2, -0.5], [0, 2.2, -0.5], { fov: 48, roll: 0.06, blur: 9 }),
    set: (u, t) => <><Rua />{povo(t, 6, 0.6, "laugh", { dx: 0.85, pulo: 0.35, aceno: true })}</>,
    hud: (u) => <><Faixa u={u - 0.1} texto="HA HA HA" cor="#ffffff" y={300} giro={-8} /></> },
  { t: at(81), mood: INDOOR, cam: c([0.5, 4.3, 5.6], [0.15, 3.5, 4], [0, 1.9, 0.2], [0.05, 2, 0.4], { fov: 44, roll: 0.05, blur: 12, foco: [0, 2, 0.8] }),
    set: (u, t) => { const n = Math.floor(clamp((u - 1.5) / 1.8) * 8); return <><Sala id="voto" cor={["#7fb0a6", "#8fc0b4"]} tipo="azulejo"><Mesa p={[0, 0, 0.1]} w={4.6} /></Sala><Gente i={4} t={t} o={POVO[2]} expr="smile" p={[-1.35, 0.3, -1]} h={2.5} /><Painted p={[0.2, 1.95, 0.85]} r={[-0.75, 0, -0.05]} w={1.35} h={1.75} t={cedulaNome(n)} />{u > 1.2 && <group position={[-0.28 + n * 0.115, 1.92 + Math.abs(Math.sin(t * 17)) * 0.05, 1.12]} rotation={[0.45, 0, -0.65]}><C p={[0, 0.5, 0]} rt={0.055} h={0.85} c="#27407a" /><C p={[0, 0.02, 0]} rt={0.055} rb={0.008} h={0.14} c="#e8c45a" /></group>}</>; } },
  { t: at(91), mood: INDOOR, cam: c([2.8, 3.1, 9.2], [0.2, 2.4, 7.6], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Sala id="urna" cor={["#7fb0a6", "#8fc0b4"]} tipo="azulejo" piso={["#e8dcc0", "#8a4f3f"]} titulo="SEÇÃO ELEITORAL"><Caixote p={[0, 0.85, 0]} s={[1.5, 1.7, 1.1]} texto="URNA" /><B p={[0, 1.74, 0]} s={[0.7, 0.07, 0.14]} c="#1a1218" /></Sala><Lampada p={[0, 5, 0.3]} />{[-1.7, 1.7, -2.5, 2.5].map((x, i) => <Gente key={x} i={i} t={t} o={POVO[(i + 1) % 6]} expr="smile" pulo={0.07} facing={(x < 0 ? 1 : -1) as 1} p={[x, 0, i < 2 ? 0.3 : -1.4]} h={2.15} />)}{Array.from({ length: 6 }).map((_, i) => { const k = (u * 1.1 + i / 6) % 1, s = i % 2 ? 1 : -1; return <Painted key={i} p={[s * 1.7 * (1 - k), 1.8 + Math.sin(k * Math.PI) * 1.7, 0.2]} r={[0, 0, s * k * 4]} w={0.42} h={0.55} t={cedula()} />; })}</> },
  { t: at(99), mood: INDOOR, shake: 1.3, cam: c([0, 2.9, 5.8], [0, 2.85, 4.9], [0, 2.75, 0], [0, 2.75, 0], { fov: 44, roll: -0.04, blur: 14 }),
    set: (u, t) => <><Sala id="verm" cor={["#a8362f", "#c0493c"]} tipo="listra" janelas={false} /><group position={[0, 2.85, 0]} scale={back(u / 0.25)} rotation={[0, 0, -0.07 + Math.sin(t * 6) * 0.015]}><Painted p={[0, 0, 0]} w={1.9} h={2.47} t={cedulaNome(8)} /></group><Chuva t={t} n={20} area={[5, 0, 2]} base={[0, 0, -2]} /></> },
  // despedida
  { t: at(100), mood: TARDE, cam: c([-2.2, 2, 10.8], [0.2, 1.8, 10], [-0.3, 2.1, 0], [0.2, 2.1, 0], { fov: 46, blur: 8 }),
    set: (u, t) => { const go = Math.max(0, u - 2.6), x = go * go * 0.85, giro = -x * 2.2; return <><Ferrovia /><group position={[x, 0, 0]}><B p={[-0.2, 0.9, 0.7]} s={[3.6, 0.3, 1.8]} map={undefined} c="#7d4a28" />{[-1.9, 1.5].map((v) => <B key={v} p={[v, 1.35, 1.5]} s={[0.14, 0.75, 0.14]} c="#7d4a28" />)}<B p={[-0.2, 1.55, 1.55]} s={[3.5, 0.1, 0.08]} c="#a06c42" />{[-1.5, 1.1].map((w) => <Roda key={w} p={[w, 0.56, 1.65]} giro={giro} />)}<B p={[1.9, 0.9, 0.7]} s={[0.7, 0.14, 0.2]} c="#3a3038" /><B p={[3.7, 1.55, 0.7]} s={[2.9, 1.3, 1.5]} c="#2f7d6d" /><B p={[2.65, 2.55, 0.7]} s={[1, 0.8, 1.55]} c="#276a5c" /><B p={[2.65, 3.05, 0.7]} s={[1.3, 0.14, 1.75]} c="#b03c30" /><C p={[4.6, 2.6, 0.7]} rt={0.38} rb={0.2} h={0.85} c="#2b2530" />{[2.9, 4.4].map((w) => <Roda key={w} p={[w, 0.66, 1.6]} rad={0.55} giro={giro} />)}</group><Rino p={[x - 0.35, 1.05, 0.7]} t={t} h={2.2} humor="tedio" />{Array.from({ length: 7 }).map((_, i) => { const k = (t * 0.5 + i / 7) % 1; return <Card key={i} p={[x + 4.6 - k * 3.4, 3 + k * 2.4, 0.5]} t={simbolo("fumaca")} h={0.35 + k * 1.1} shadow={0} />; })}<Gente i={1} t={t} o={POVO[1]} expr="pained" wave={0} p={[-2.1, 0, 2.6]} h={1.9} /></>; },
    hud: (u) => <Faixa u={u - 0.1} texto="2 DIAS ANTES" sub="DE VOLTA PARA O RIO" cor="#ffd9a0" y={230} /> },
  { t: at(114), mood: TARDE, cam: c([0.6, 1.1, 6.8], [-0.3, 1.4, 8.4], [0, 2.2, 0], [0, 2.4, 0], { fov: 48, roll: -0.05, blur: 10 }),
    set: (u, t) => <><Rua />{povo(t, 5, 0.2, "grin", { dx: 0.92, pulo: 0.22, aceno: true })}<Chuva t={t * 1.5} n={60} area={[7, 0, 4]} /></> },
  // contagem
  { t: at(117), mood: FRIO, cam: c([0.8, 1.8, 10.6], [-0.2, 3.2, 10.2], [0, 2, 0], [0, 2.8, 0], { fov: 46, blur: 7 }),
    set: (u, t) => { const k = ease(u / 3.4), n = Math.ceil(k * 20), top = 0.1 + n * 0.14; return <><Sala id="apur" cor={["#4f6490", "#5d739f"]} tipo="painel"><group>{Array.from({ length: n }).map((_, i) => <B key={i} p={[(R(i) - 0.5) * 0.14, 0.1 + i * 0.14, 0]} r={[0, (R(i + 4) - 0.5) * 0.25, 0]} s={[1.9, 0.11, 1.1]} c={i % 2 ? "#fff7e0" : "#e8d8b4"} />)}</group></Sala><Rino p={[0, top, 0]} t={t} h={1.75} humor="feliz" /><Gente i={4} t={t} o={POVO[4]} expr="shock" p={[-2, 0, 0.8]} h={2.1} /><Gente i={0} t={t} o={POVO[0]} expr="shock" p={[2, 0, 0.8]} h={2.1} /><Chuva t={t} n={26} area={[6, 0, 3]} base={[0, 0, -1]} /></>; },
    hud: (u) => <Faixa u={u - 0.1} texto={(Math.round(ease(u / 3.4) * 100) * 1000).toLocaleString("pt-BR")} sub="VOTOS (APROXIMADAMENTE)" y={230} giro={0} /> },
  { t: at(124), mood: FRIO, cam: c([-1.4, 2.4, 10.4], [0, 2.8, 9.4], [0, 2.4, 0], [0, 2.4, 0], { fov: 46, blur: 6 }),
    set: (u, t) => { const k = ease(u / 1.6); return <><Sala id="apur2" cor={["#4f6490", "#5d739f"]} tipo="painel" janelas={false} />{[-1.55, -0.52, 0.52, 1.55].map((x, j) => { const n = Math.max(1, Math.ceil((j === 0 ? 20 : [8, 6, 5][j - 1]) * k)); return <group key={x}>{Array.from({ length: n }).map((_, i) => <B key={i} p={[x, 0.1 + i * 0.14, 0]} s={[0.82, 0.11, 0.7]} c={j === 0 ? (i % 2 ? "#ffd23f" : "#f2b62c") : (i % 2 ? "#f2ede0" : "#cfc8ba")} />)}<Painted p={[x, 0.45, 0.75]} w={0.9} h={0.34} t={placa(j === 0 ? "CACARECO" : "PARTIDO " + "ABC"[j - 1], { w: 640, h: 240, fundo: j === 0 ? "#8c2f28" : "#3a4254" })} />{j === 0 && <Rino p={[x + 0.1, 0.16 + n * 0.14, 0]} t={t} h={1.15} humor="feliz" />}</group>; })}</>; },
    hud: (u) => <Faixa u={u - 0.3} texto="1º LUGAR" cor="#ffd23f" y={250} /> },
  // desfecho
  { t: at(131), mood: INDOOR, cam: c([0, 1.7, 9.6], [0, 2, 7.8], [0, 2.3, -0.5], [0, 2.2, -0.5], { fov: 46, blur: 8 }),
    set: (u, t) => { const hit = at(135) - at(131), h = u > hit; return <><Sala id="trib" cor={["#6d4a3c", "#845a46"]} tipo="painel" titulo="JUSTIÇA ELEITORAL"><Mesa p={[0, 0, -1.5]} w={3.6} /></Sala><Gente i={3} t={t} o={JUIZ} expr="stern" p={[0, 0.65, -2.2]} h={2.7} /><group position={[0.9, h ? 1.62 : 2.4 + Math.sin(t * 8) * 0.12, -1.2]} rotation={[0, 0, h ? 0 : -0.35]}><C p={[0, 0, 0]} rt={0.2} h={0.5} r={[0, 0, Math.PI / 2]} c="#7d4a28" /><C p={[-0.45, 0, 0]} rt={0.05} h={0.6} r={[0, 0, Math.PI / 2]} c="#b07a4e" /></group><Rino p={[0.2, 0, 1.2]} t={t} h={1.9} humor={h ? "susto" : "feliz"} /></>; },
    hud: (u) => { const k = u - (at(135) - at(131)); return k > 0 ? <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}><div style={{ transform: `rotate(-14deg) scale(${3 - 2 * ease(k / 0.18)})`, border: "18px solid #d8202c", color: "#d8202c", background: "rgba(255,246,232,.9)", borderRadius: 24, padding: "0 56px", fontFamily: "'Libre Franklin', Arial", fontWeight: 800, fontSize: 190 }}>NULO</div></div> : null; } },
  { t: at(138), mood: DAY, cam: c([-3.4, 3.8, 14.5], [-0.4, 2.2, 11.6], [0, 3.2, -2], [0, 3, -2], { fov: 46, blur: 6 }),
    set: (u, t) => <><Camara /><Rino p={[0, 0, 1.6]} t={t} h={2.5} humor="feliz" /><Gente i={0} t={t} o={PREFEITO} expr="stern" p={[2.2, 0, 0.4]} h={2.1} /></> },
  { t: at(149), mood: DAY, cam: c([0.9, 1.5, 9.4], [0, 1.4, 7.2], [0, 2.3, -2], [0, 2, -2], { fov: 46, blur: 7 }),
    set: (u, t) => { const hit = at(152) - at(149), k = ease(u / hit), stuck = u > hit; return <><Camara /><Rino p={[stuck ? Math.sin(t * 26) * 0.05 : 0, stuck ? 0 : Math.abs(Math.sin(t * 9)) * 0.12, 1.8 - 3.7 * k]} roll={stuck ? Math.sin(t * 18) * 0.025 : 0} t={t} h={3.1} humor={stuck ? "susto" : "feliz"} />{stuck && [-1, 1].map((s) => <Card key={s} p={[s * 1.75, 1.2, -1.2]} t={simbolo("fumaca")} h={0.8 + Math.abs(Math.sin(t * 12 + s)) * 0.3} shadow={0} />)}</>; },
    hud: (u) => <Faixa u={u - (at(152) - at(149))} texto="NÃO PASSA!" cor="#ff8a65" y={1470} giro={-6} /> },
  // final
  { t: at(155), mood: NOITE, cam: c([-1.9, 0.75, 7.6], [-1.2, 0.85, 6.4], [-0.35, 2.05, 0], [-0.5, 2.05, 0], { fov: 43, roll: 0.05, blur: 14 }),
    set: (u, t) => <><Rua noite /><Rino p={[0.1, 0, 0]} t={t} humor={u > at(160) - at(155) ? "feliz" : "tedio"} /><Chuva t={t * 0.6} n={26} area={[6, 0, 2.5]} base={[0, 0, -1.8]} w={0.26} />{[-2.9, 3].map((x) => <pointLight key={x} position={[x, 3.6, -2.8]} color="#ffb655" intensity={30} />)}</>,
    hud: (u) => <>{u > at(159) - at(155) && <Faixa u={u - (at(159) - at(155))} texto="QUE BICHO?" sub="RESPONDA NOS COMENTÁRIOS" y={300} />}{u > at(158) - at(155) && <Seguir u={u - (at(158) - at(155))} />}</> },
];

const useFonte = () => {
  const [h] = useState(() => delayRender("fonte"));
  useEffect(() => { document.fonts.load("800 60px 'Libre Franklin'").finally(() => continueRender(h)); }, [h]);
};

export const Video: React.FC = () => {
  useFonte();
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t - 0.04) i++;
  const s = SHOTS[i]; const d = (SHOTS[i + 1]?.t ?? data.dur + 0.5) - s.t; const u = Math.max(0, t - s.t);
  const k = ease(u / d) * 0.6 + clamp(u / d) * 0.4;
  const sh = (s.shake ?? 0) * Math.max(0, 1 - u / 0.35) * 0.12 * (f % 2 ? 1 : -1);
  const cam = s.cam;
  const pos = mix(cam.pos[0], cam.pos[1], k), look = mix(cam.look[0], cam.look[1], k);
  pos[0] += sh + Math.sin(t * 1.3) * 0.025; pos[1] += sh * 0.6 + Math.sin(t * 1.9) * 0.018;
  const foco = cam.foco ?? [0, look[1], 0];
  const focus = Math.hypot(pos[0] - foco[0], pos[1] - foco[1], pos[2] - foco[2]);
  // clarao nas trocas fortes
  const flash = [3, 6, 15].includes(i) ? 0.9 * clamp(1 - u / 0.18) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Stage pos={pos} look={look} fov={cam.fov} roll={(cam.roll ?? 0) * (1 - 0.4 * k)} mood={s.mood} lens={{ focus, blur: cam.blur ?? 8 }}>
        <group key={i}>{s.set(u, t, d)}</group>
      </Stage>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      {s.hud?.(u, t)}
      <Legenda words={W} t={t} />
    </AbsoluteFill>
  );
};
