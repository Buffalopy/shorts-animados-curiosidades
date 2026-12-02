// EP03 - Gatos de Paraquedas. Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, C, S, Card, Painted, Stage, DAY, INDOOR, Mood, V } from "../../motor/stage";
import { planksHD } from "../../motor/base/paint";
import { placa, simbolo, rato, gato, paraq, mosquito, borrifador, nuvemDDT, tigela, aviao, jornal, arroz, bum } from "../../motor/arte";
import { Caixote, Ceu, Mesa, VilaBorneu } from "../../motor/cenarios";
import { Faixa, Legenda, Seguir } from "../../motor/hud";
import { Gato, Gente, Rato, clamp, ease, back, mix, R } from "../../motor/elenco";
import type { Outfit } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;

const ALDEAO = (i: number): Outfit => ({ jacket: ["#c9542f", "#3f7a8a", "#d9a441", "#7a4a8a"][i % 4], pants: "#3b3328", boots: "#4a3426", hat: "hair", hair: "#241a14", skin: ["#b98a60", "#c99a70", "#a97a52"][i % 3] });
const PILOTO: Outfit = { jacket: "#4a6a8a", pants: "#3a4a60", boots: "#241a1a", hat: "cap", cap: "#3a5a78", glasses: true, moustache: "#5a3a28" };
const MOSQ = ({ p, t, h = 0.9 }: { p: V; t: number; h?: number }) => <Card p={[p[0] + Math.sin(t * 3) * 0.5, p[1] + Math.sin(t * 7) * 0.2, p[2]]} t={mosquito()} h={h} flip={Math.sin(t * 3) > 0} shadow={0} />;

/** gato de paraquedas: as cordas do arnes encontram a base do paraquedas */
const Pdq: React.FC<{ p: V; h: number; t: number; i?: number; humor?: "tedio" | "feliz" | "susto"; v?: number; roll?: number }> = ({ p, h, t, i = 0, humor = "tedio", v = 0, roll = 0 }) => (
  <group rotation={[0, 0, roll]} position={[p[0], p[1], p[2]]}><Gato p={[0, 0, 0]} t={t} i={i} h={h} arnes humor={humor} /><Card p={[0.245 * h, 0.79 * h, -0.15]} t={paraq(v)} h={h * 1.75} shadow={0} /></group>
);
/** mural de madeira com o jornal pregado */
const Mural: React.FC<{ p: V; w: number; n23: boolean; k?: number }> = ({ p, w, n23, k = 1 }) => (
  <group position={p}>{[-1, 1].map((sd) => <B key={sd} p={[sd * (w / 2 + 0.1), 1.6, 0]} s={[0.16, 3.2, 0.16]} c="#6d4128" />)}<B p={[0, 2.4, -0.06]} s={[w + 0.5, w * 1.35 + 0.4, 0.1]} c="#a5663c" map={planksHD()} rep={[1, 1]} /><Painted p={[0, 2.4, 0.03]} w={w * k} h={w * 1.29 * k} t={jornal(n23)} r={[0, 0, 0.03]} /></group>
);
type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number; foco?: V };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });

const ratos = (t: number, n: number, z0: number, o: { dx?: number; h?: number; x?: number; fuga?: boolean } = {}) =>
  Array.from({ length: n }).map((_, i) => <Rato key={i} i={i} t={t} h={o.h ?? 0.9} flip={o.fuga ? false : i % 2 === 0} humor={o.fuga ? "susto" : "tedio"} p={[(o.x ?? 0) + (i - (n - 1) / 2) * (o.dx ?? 1.1) + Math.sin(i * 3.1) * 0.25 + (o.fuga ? -Math.sin(t * 7 + i) * 0.1 : 0), 0, z0 - (i % 3) * 0.7]} />);
const pouso = (u: number, t: number) => [0, 1, 2].map((i) => { const a = clamp((u - i * 0.25) / 0.7); return <group key={i}><Gato p={[-2.2 + i * 2.2, Math.max(0, (1 - a) * 6), 0.2]} t={t} i={i} h={1.5} humor={a < 1 ? "susto" : "feliz"} arnes /><Card p={[-2.2 + i * 2.2, Math.max(0, (1 - a) * 6) + 1.3, 0.2]} t={paraq(i % 2)} h={2.4 * (1 - 0.55 * ease((a - 0.85) / 0.15))} shadow={0} /></group>; });

const SHOTS: Shot[] = [
  // 0 gancho: gato de paraquedas passa pela camera
  { t: 0, mood: DAY, cam: c([0, 2.4, 13.5], [0.4, 2.0, 12], [0, 3.1, 0], [0, 2.2, 0], { fov: 50, roll: 0.03, blur: 10 }),
    set: (u, t) => <><Ceu /><Card p={[-9, 11, -16]} t={aviao()} h={1.8} shadow={0} /><Pdq p={[-0.5, 0.2 - u * 0.25 + Math.sin(t * 1.6) * 0.15, 0]} h={3.3} t={t} roll={Math.sin(t * 1.4) * 0.04} /></>,
    hud: (u) => <Faixa u={u - 1.2} texto="FORÇA AÉREA BRITÂNICA" y={250} /> },
  // 1 Bornéu, 1960
  { t: at(11), mood: DAY, cam: c([-3, 2.8, 12], [2.4, 3.2, 11], [0, 2.2, -2], [0, 2.4, -2], { fov: 48, blur: 7 }),
    set: (u, t) => <><VilaBorneu />{[0, 1, 2, 3].map((i) => <Gente key={i} i={i} t={t} o={ALDEAO(i)} anda={i % 2 === 0} facing={(i % 2 ? 1 : -1) as 1} h={2.2} expr="neutral" p={[-3 + i * 2.1, 0, 1 - (i % 2) * 0.8]} />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="BORNÉU, 1960" sub="SARAWAK" y={260} /> },
  // 2 ratos devorando as plantações
  { t: at(20), mood: DAY, cam: c([1.5, 1.2, 7], [0, 1.4, 6], [0, 0.9, 0], [0, 1.1, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><VilaBorneu />{Array.from({ length: 6 }).map((_, i) => <Card key={i} p={[-2.6 + i * 1.05, 0, -0.9]} t={arroz(i)} h={1.4 - 0.5 * ease((u - 0.4 * i) / 2.5)} shadow={0.1} />)}{ratos(t, 6, 0.4, { dx: 1.0, h: 1.05, x: 0.1 })}<Gente i={2} t={t} o={ALDEAO(1)} expr="shock" h={2.3} p={[3.2, 0, -0.2]} /></> },
  // 3 e? tigela vazia
  { t: at(26), mood: DAY, cam: c([0, 1.1, 6.6], [0, 1.0, 5.4], [0, 0.7, 0], [0, 0.7, 0], { fov: 44, blur: 10 }),
    set: (u, t) => <><VilaBorneu /><Card p={[0, 0, 0]} t={tigela()} h={1.1} shadow={0.35} /><Gente i={0} t={t} o={ALDEAO(0)} expr="nervous" h={2.2} p={[-2.2, 0, 0.3]} /></> },
  // 4 DDT: borrifador, nuvem, mosquito
  { t: at(33), mood: DAY, cam: c([-1.2, 1.8, 8.6], [0.4, 1.9, 7.2], [0, 1.4, 0], [0, 1.4, 0], { fov: 46, blur: 9 }),
    set: (u, t) => { const qd = clamp((u - 1.4) / 1.2); return <><VilaBorneu /><Card p={[-1.0, 0, 0]} t={borrifador()} h={1.9} shadow={0.3} />{[0, 1, 2, 3].map((k) => { const a = clamp((u - 0.3 - k * 0.25) / 1.6); return <Card key={k} p={[-0.2 + a * (1.0 + k * 0.5), 1.27 + a * 0.55 + k * 0.1, 0.2]} t={nuvemDDT()} h={(0.6 + k * 0.5) * ease(a)} shadow={0} />; })}<Card p={[1.9 - qd * 0.2, 2.2 * (1 - ease(qd)) + 0.1, 0.4]} t={mosquito()} h={0.8} roll={qd * 2.8} shadow={0.2} /></>; },
    hud: (u, t) => t >= at(38) ? <Faixa u={t - at(38)} texto="DDT" sub="CONTRA A MALÁRIA" y={260} /> : null },
  // 5 gato espirra
  { t: at(47), mood: DAY, shake: 0.4, cam: c([0, 1.5, 7], [0, 1.4, 6], [0, 1.1, 0], [0, 1.2, 0], { fov: 44, blur: 10 }),
    set: (u, t) => { const esp = u % 1.8 > 1.0; return <><VilaBorneu /><Gato p={[0.3, 0, 0]} t={t} h={2.5} humor={esp ? "espirro" : "tedio"} />{esp && <Card p={[-2.0, 1.7, 0.4]} t={bum("ATCHIM!")} h={1.9 * back((u % 1.8 - 1.0) / 0.18)} shadow={0} />}</>; } },
  // 6 corrente de azar: gangorra (gatos sobem, ratos pesam)
  { t: at(55), mood: DAY, cam: c([-0.7, 2.0, 11], [-0.7, 2.0, 9.8], [-0.7, 1.4, 0], [-0.7, 1.4, 0], { fov: 46, blur: 8 }),
    set: (u, t) => { const k = ease((u - 0.4) / 2.6), th = 0.3 * k, n = Math.min(7, 1 + Math.floor(Math.max(0, u - 0.5) * 2.2)), Lx = 2.3, yEnd = (x: number) => 1.18 + x * Math.sin(-th) * 1;
      return <><VilaBorneu />
        <B p={[0, 0.55, 0]} s={[0.9, 1.1, 0.9]} c="#7d4329" /><group position={[0, 1.15, 0]} rotation={[0, 0, -th]}><B p={[0, 0, 0]} s={[5.4, 0.22, 1]} c="#c58a50" map={planksHD()} rep={[3, 1]} /></group>
        <Gato p={[-Lx * Math.cos(th) + 0.3, yEnd(-Lx) + 0.12, 0.1]} t={t} h={1.7} pelo={0} humor={k > 0.6 ? "susto" : "tedio"} flip />
        {Array.from({ length: n }).map((_, i) => { const x = Lx - 0.28 - (i % 4) * 0.62, row = Math.floor(i / 4); return <Rato key={i} i={i} t={t} h={0.95} humor="feliz" flip={i % 2 === 0} p={[x * Math.cos(th), yEnd(x) + 0.12 + row * 0.62, 0.15 + (i % 2) * 0.1]} />; })}</>; },
    hud: (u, t) => t >= at(60) ? <Faixa u={t - at(60)} texto="MENOS GATOS, MAIS RATOS" cor="#ffb74d" y={250} /> : null },
  // 6b menos comida na mesa
  { t: at(64), mood: INDOOR, cam: c([0, 2.2, 9.5], [0, 2.3, 8.3], [0, 1.6, 0], [0, 1.6, 0], { fov: 46, blur: 9 }),
    set: (u, t) => { const vazia = u > 1.4; return <><VilaBorneu /><Gente i={1} t={t} o={ALDEAO(1)} expr="nervous" h={2.2} p={[-2.0, 0, -0.6]} /><Gente i={2} t={t} o={ALDEAO(2)} expr="nervous" h={2.2} p={[2.0, 0, -0.6]} /><Mesa p={[0, 0, 0]} w={3.0} />{[-1, 1].map((x, i) => <Card key={i} p={[x * 0.55, 1.27, 0.15]} t={tigela("", !vazia)} h={0.55} shadow={0.15} />)}{[-1.1, 1.1].map((x, i) => <Rato key={i} i={i} t={t} h={0.8} humor="feliz" flip={i === 0} p={[x, 1.27, 0.35 + (vazia ? 0 : 0)]} />)}</>; },
    hud: (u, t) => t >= at(66) ? <Faixa u={t - at(66)} texto="MENOS COMIDA NA MESA" cor="#ff7a6a" y={250} /> : null },
  // 7 reforço urgente
  { t: at(70), mood: DAY, cam: c([-1.5, 1.7, 8.4], [0.8, 1.9, 7.4], [0, 1.7, 0], [0, 1.8, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><VilaBorneu />{[0, 1, 2].map((i) => <Gente key={i} i={i} t={t} o={ALDEAO(i + 1)} expr={i === 1 ? "shock" : "nervous"} h={2.3} p={[-2 + i * 2, 0, 0.3 - (i % 2) * 0.5]} />)}{ratos(t, 5, -1.6, { dx: 1.4, h: 0.9, x: 0.5 })}</>,
    hud: (u, t) => t >= at(75) ? <Faixa u={t - at(75)} texto="REFORÇO URGENTE" cor="#ff7a6a" y={250} /> : null },
  // 8 solução pelo céu: avião cruza
  { t: at(77), mood: DAY, cam: c([0, 1.0, 9], [0, 1.8, 8], [0, 5, 0], [0, 5.2, 0], { fov: 50, blur: 8 }),
    set: (u, t) => <><Ceu /><Card p={[-5 + u * 3.2, 5.4, 0]} t={aviao()} h={1.9} shadow={0} />{u > 0.6 && <Card p={[-5 + u * 3.2 + 0.4, 4.9 - 0.5 * (u - 0.6), 0.2]} t={paraq(0)} h={0.001 + 0.9 * ease((u - 0.6) / 0.6)} shadow={0} />}</> },
  // 9 Singapura: gatos em caixotes
  { t: at(82), mood: DAY, cam: c([-1, 1.8, 9], [0.4, 1.9, 7.8], [0, 1.4, 0], [0, 1.4, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><VilaBorneu />{[-2.4, 0, 2.4].map((x, i) => <group key={i}><Gato p={[x, 0.55, -0.35]} t={t} i={i} h={1.9} humor={i === 1 ? "feliz" : "tedio"} /><Caixote p={[x, 0.55, 0.3]} s={[1.9, 1.1, 0.9]} texto="GATOS" /></group>)}<Gente i={3} t={t} o={PILOTO} expr="smile" h={2.2} p={[4.2, 0, 0.4]} flip /></>,
    hud: (u, t) => t >= at(86) ? <Faixa u={t - at(86)} texto="SINGAPURA" y={260} /> : null },
  // 10 caixotes lançados de paraquedas
  { t: at(87), mood: DAY, cam: c([0, 1.0, 10], [0, 2.0, 9], [0, 4.2, 0], [0, 3.4, 0], { fov: 50, roll: 0.03, blur: 9 }),
    set: (u, t) => <><Ceu /><Card p={[-8.5 + u * 1.6, 8.4, -6]} t={aviao()} h={3} shadow={0} />{[0, 1, 2, 3].map((i) => { const y = 9 - ((u * 1.5 + i * 0.5) % 6) - i * 0.3; const x = -5 + i * 3.2 + Math.sin(t * 1.2 + i) * 0.4; return <group key={i}><Card p={[x, y + 0.5, -0.1]} t={paraq(i % 2)} h={2.5} shadow={0} /><Caixote p={[x, y, 0]} s={[1, 0.9, 0.9]} texto="GATO" /></group>; })}</> },
  // 11 jornais: 23 gatos, sucesso
  { t: at(95), mood: DAY, cam: c([0, 2.0, 9.5], [0, 2.0, 8.2], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><VilaBorneu /><Mural p={[2.0, 0, -1.0]} w={1.5} n23 />{[0, 1].map((i) => { const a = clamp((u - i * 0.3) / 0.8); const y = (1 - ease(a)) * 6; return <Pdq key={i} p={[-3.2 + i * 2.0, y, 0.3]} h={1.4} t={t} i={i} v={i} humor={a < 1 ? "susto" : "feliz"} />; })}{[-1.2, 0.4].map((x, i) => <Rato key={i} i={i} t={t} h={0.9} humor="susto" p={[x - Math.max(0, u - 0.9) * 1.2, 0, -1.4]} />)}</>,
    hud: (u, t) => t >= at(100) ? <Faixa u={t - at(100)} texto="23 GATOS" cor="#7cd992" y={250} /> : null },
  // 12 internet: 14.000?
  { t: at(110), mood: INDOOR, cam: c([0, 2.3, 9.4], [0, 2.4, 8.2], [0, 2.3, 0], [0, 2.3, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><VilaBorneu /><Mural p={[0, 0, -0.2]} w={2.4} n23={false} />{[-2.4, 2.4].map((x, i) => <Gente key={i} i={i} t={t} o={ALDEAO(i + 2)} expr={t >= at(117) ? "nervous" : "shock"} h={2.2} p={[x, 0, 0.5]} />)}</>,
    hud: (u, t) => <Faixa u={u - 0.1} texto={t >= at(117) ? "NÃO FORAM" : "14.000 GATOS?"} cor={t >= at(117) ? "#ff7a6a" : "#ffd23f"} y={250} /> },
  // 13 contador cai, gato gigante
  { t: at(119), mood: DAY, shake: 0.5, cam: c([0, 1.6, 10], [0, 2.4, 8.4], [0, 2.2, 0], [0, 3, 0], { fov: 48, blur: 9 }),
    set: (u, t) => <><VilaBorneu /><Gato p={[1.2, 0, -3.2]} t={t} h={6} humor="tedio" />{ratos(t, 8, 0.6, { dx: 1.15, h: 1.1, fuga: true })}</>,
    hud: (u, t) => { const k = ease((t - at(119)) / (at(123) - at(119))); const n = Math.round(14000 - (14000 - 23) * k); return <Faixa u={u - 0.1} texto={n.toLocaleString("pt-BR").replace(",", ".") + " GATOS"} cor={k > 0.95 ? "#7cd992" : "#ffd23f"} y={250} />; } },
  // 14 final: pergunta + Seguir
  { t: at(130), mood: DAY, cam: c([0, 1.7, 7.6], [0, 1.7, 6.6], [0, 1.5, 0], [0, 1.6, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><VilaBorneu /><Gato p={[0, 0, 0]} t={t} h={3.2} arnes={false} humor="tedio" acena /></>,
    hud: (u, t) => <>{t >= at(133) && <Faixa u={t - at(133)} texto="SEU GATO ACEITARIA?" sub="RESPONDA NOS COMENTÁRIOS" y={250} />}{t >= at(131) && <Seguir u={t - at(131)} />}</> },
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
  const flash = [5, 11, 14].includes(i) ? 0.9 * clamp(1 - u / 0.18) : 0;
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
