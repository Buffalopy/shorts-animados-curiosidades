// EP02 - A Guerra dos Rabos. Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, C, S, Card, Painted, Stage, DAY, INDOOR, Mood, V } from "../../motor/stage";
import { cedula, placa, simbolo, rabos, rabo1, moeda, saco, lanterna, tesoura } from "../../motor/arte";
import { Esgoto, Fazenda, Guiche, Halo, HANOI, RuaHanoi, Bandeira, Caixote, Poste, NOITE } from "../../motor/cenarios";
import { Faixa, Legenda, Seguir } from "../../motor/hud";
import { Chuva, ESGOTO, Gente, Rato, TARDE, clamp, ease, back, mix, R } from "../../motor/elenco";
import type { Expr, Outfit } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;

const PELE = ["#e0b48a", "#d9a679", "#e6bd94"];
const NATIVO = (i: number): Outfit => ({ jacket: ["#5a7a58", "#9a6a3a", "#3f5f78", "#8a4a4a"][i % 4], pants: "#2f2a30", boots: "#3a2a20", hat: "nonla", skin: PELE[i % 3] });
const CHEFE: Outfit = { jacket: "#f4efe2", pants: "#d8d0bc", boots: "#3a2a20", hat: "pith", moustache: "#3a2a20", build: "stout", sash: "#2a4ba8" };
const FISCAL: Outfit = { jacket: "#e8e0cc", pants: "#cfc7b0", boots: "#3a2a20", hat: "pith", moustache: "#5a3a28", glasses: true, tie: "#2a4ba8" };
const CACADOR = (i: number): Outfit => ({ jacket: ["#2f3a48", "#3a3040", "#2a3f3a"][i % 3], pants: "#26242c", boots: "#18141a", hat: "nonla", skin: PELE[i % 3] });

const hanoiLoja = (t: number) => null;
const Moeda3: React.FC<{ p: V; t: number; s?: number }> = ({ p, t, s = 0.9 }) => <Card p={p} t={moeda()} h={s * (0.35 + 0.65 * Math.abs(Math.cos(t * 5)))} shadow={0} />;

type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number; foco?: V };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });

// bandos de ratos espalhados pelo chao
const bando = (t: number, n: number, z0: number, o: { rabo?: boolean; dx?: number; h?: number; humor?: "tedio" | "feliz" | "susto"; x?: number; danca?: boolean } = {}) =>
  Array.from({ length: n }).map((_, i) => <Rato key={i} i={i} t={t} rabo={o.rabo ?? false} humor={o.humor ?? "tedio"} danca={o.danca} h={o.h ?? 1.2} flip={i % 2 === 0} p={[(o.x ?? 0) + (i - (n - 1) / 2) * (o.dx ?? 1.1) + Math.sin(i * 3.1) * 0.25, 0, z0 - (i % 3) * 0.8]} />);

const SHOTS: Shot[] = [
  // 0 gancho
  { t: 0, mood: TARDE, cam: c([-1.5, 1.1, 8.4], [-0.6, 1.2, 6.6], [0.2, 1.2, 0], [0, 1.3, 0], { fov: 46, roll: -0.04, blur: 11 }),
    set: (u, t) => <><RuaHanoi /><Rato p={[0.3, 0, 0]} t={t} h={2.4} acena humor="feliz" rabo={false} /><Gente i={2} t={t} o={FISCAL} expr="shock" p={[-1.3, 0, -0.6]} /><Gente i={1} t={t} o={NATIVO(1)} expr="grin" p={[2.4, 0, -1.4]} /></> },
  // 1 rua cheia de ratos sem rabo
  { t: at(7), mood: TARDE, cam: c([0, 4.6, 12.5], [0, 3.2, 10], [0, 1, 0], [0, 1, 0], { fov: 48, blur: 7 }),
    set: (u, t) => <><RuaHanoi />{bando(t, 9, 1.4, { dx: 1.05, h: 1.1 })}{bando(t, 7, -0.6, { dx: 1.3, h: 1.0, x: 0.4 })}</> },
  // 2 Hanói, 1902
  { t: at(16), mood: TARDE, cam: c([-3, 2.6, 11.5], [2.2, 3.4, 11.5], [0, 3, 0], [0, 3.2, 0], { fov: 48, blur: 7 }),
    set: (u, t) => <><RuaHanoi />{Array.from({ length: 6 }).map((_, i) => { const dir = i % 2 ? 1 : -1; return <Gente key={i} i={i} t={t} o={NATIVO(i)} anda expr="neutral" facing={dir as 1} h={2.2} p={[((((i * 1.9 + dir * t * 0.7) % 10) + 10) % 10) - 5, 0, 0.8 - (i % 3) * 0.8]} />; })}</>,
    hud: (u) => <Faixa u={u - 0.2} texto="HANÓI, 1902" sub="INDOCHINA FRANCESA" y={260} /> },
  // 3 franceses com a planta
  { t: at(18), mood: TARDE, cam: c([-2.4, 1.5, 7.8], [-0.4, 1.7, 7.2], [-0.6, 2.2, 0], [0.2, 2.2, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><Gente i={1} t={t} o={CHEFE} expr="smile" h={2.5} p={[-0.9, 0, 0]} /><Gente i={3} t={t} o={FISCAL} expr="grin" h={2.3} p={[1.1, 0, 0.3]} /><Painted p={[0.1, 3.4, 1.1]} w={1.5} h={1.05} t={placa("PLANTA", { w: 512, h: 360, fundo: "#2a5a8a", sub: "ESGOTOS NOVOS" })} r={[-0.1, 0.1, 0.05 * Math.sin(t * 2)]} /></> },
  // 4 esgoto novinho
  { t: at(24), mood: ESGOTO, cam: c([0, 1.9, 9], [0, 1.7, 3.6], [0, 1.7, -8], [0, 1.6, -8], { fov: 52, blur: 9 }),
    set: (u, t) => <><Esgoto novo /></> },
  // 5 rato espiando -> festa
  { t: at(33), mood: ESGOTO, cam: c([-1, 1.0, 5.8], [-0.2, 1.1, 5.2], [0, 1, 0], [0, 1.1, 0], { fov: 44, blur: 10 }),
    set: (u, t, d) => { const fest = u > 1.8; return <><Esgoto novo />{!fest ? <Rato p={[0.4, 0, 0]} t={t} h={1.8} humor="feliz" flip /> : <>{bando(t, 6, 0.6, { dx: 0.95, h: 1.5, danca: true, humor: "feliz" }).map((x, i) => x)}<Chuva t={t} n={50} area={[5, 0, 2]} y={5} base={[0, 0, 0]} w={0.16} tex={moeda()} vel={0.7} /></>}</>; } },
  // 6 bueiro derramando ratos / peste
  { t: at(41), mood: TARDE, shake: 0.6, cam: c([0, 1.0, 9.5], [0, 1.9, 7.5], [0, 1.2, 0], [0, 1.5, 0], { fov: 50, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><C p={[0, 0.03, 0]} rt={0.9} h={0.06} c="#2a2a30" seg={24} />{Array.from({ length: 16 }).map((_, i) => { const a = clamp((u - i * 0.07) / 0.6); return <Rato key={i} i={i} t={t} rabo h={1.0} humor="susto" flip={i % 2 === 0} p={[Math.sin(i * 2.4) * 2.8 * ease(a), Math.abs(Math.sin(a * Math.PI)) * 1.2, 0.5 + Math.cos(i * 1.7) * 1.2 * ease(a)]} />; })}</>,
    hud: (u) => u > 0.8 ? <Faixa u={u - 0.8} texto="PESTE" cor="#ff6a5a" y={260} /> : null },
  // 7 caçadores com lanternas
  { t: at(47), mood: NOITE, cam: c([-3, 1.4, 8], [2, 1.5, 7.4], [0, 1.6, 0], [0, 1.6, 0], { fov: 48, blur: 9 }),
    set: (u, t) => <><RuaHanoi noite />{[-2.6, 0, 2.6].map((x, i) => <group key={i}><Gente i={i} t={t} o={CACADOR(i)} expr="stern" h={2.3} p={[x, 0, 0]} /><Card p={[x + 0.7, 1.0, 0.4]} t={lanterna()} h={0.9} shadow={0} /><Halo p={[x + 0.7, 1.2, 0.5]} s={2.6} o={0.8} /></group>)}{bando(t, 4, 2.2, { rabo: true, dx: 1.6, h: 0.9, humor: "susto" })}</> },
  // 8 contador 20.000
  { t: at(53), mood: TARDE, cam: c([2.4, 2.2, 9.6], [0.2, 2, 8.4], [0, 2, 0], [0, 2, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi />{[-2.2, -0.9, 0.4].map((x, i) => <Card key={i} p={[x, 0, 0.2 + i * 0.1]} t={saco(i)} h={1.3} shadow={0.3} />)}<Gente i={2} t={t} o={CACADOR(1)} expr="smile" h={2.3} p={[1.7, 0, 0.4]} /></>,
    hud: (u) => <Faixa u={u - 0.2} texto={Math.round(ease(u / 1.8) * 20000).toLocaleString("pt-BR").replace(",", ".") + " RATOS"} sub="POR DIA" y={250} /> },
  // 9 esgoto ainda cheio
  { t: at(62), mood: ESGOTO, cam: c([0, 2.0, 9], [0, 1.8, 6.5], [0, 1.5, -6], [0, 1.5, -6], { fov: 52, blur: 9 }),
    set: (u, t) => <><Esgoto />{bando(t, 8, 2.6, { rabo: true, dx: 0.95, h: 1.25, x: 0 })}{bando(t, 7, -0.4, { rabo: true, dx: 1.1, h: 1.1 })}{bando(t, 6, -3.8, { rabo: true, dx: 1.2, h: 1.0 })}</> },
  // 10 ideia genial
  { t: at(67), mood: INDOOR, cam: c([0, 2.0, 7.6], [0, 2.3, 6.4], [0, 2.4, 0], [0, 2.6, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><Gente i={1} t={t} o={CHEFE} expr={u > 0.7 ? "laugh" : "neutral"} h={2.6} p={[0, 0, 0]} />{u > 0.7 && <Card p={[0.2, 3.7 + Math.sin(t * 4) * 0.1, 0.1]} t={simbolo("lampada")} h={1.5 * back((u - 0.7) / 0.3)} shadow={0} />}</> },
  // 11 guichê: 1 centavo por rato
  { t: at(72), mood: TARDE, cam: c([-2, 2.3, 9.4], [0, 2.4, 8.2], [0, 2.6, 0], [0, 2.6, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><Guiche p={[0, 0, -1.4]} /><Moeda3 p={[0, 1.7, 0.8]} t={t} s={1.0} /><Gente i={1} t={t} o={FISCAL} expr="smile" h={2.0} p={[0, 0.0, -0.3]} /></> },
  // 12 provar: entrega do rabo
  { t: at(79), mood: TARDE, cam: c([1.6, 1.8, 7.4], [0.4, 1.9, 6.4], [0, 1.9, 0], [0, 1.9, 0], { fov: 44, blur: 9 }),
    set: (u, t) => { const x = -1.8 + 1.4 * ease(u / 1.1); return <><RuaHanoi /><Gente i={2} t={t} o={CHEFE} expr="stern" h={2.4} p={[1.4, 0, 0]} /><Gente i={1} t={t} o={NATIVO(0)} expr="smile" h={2.2} p={[-1.0, 0, 0.2]} /><Card p={[x, 3.0 + Math.sin(u * 5) * 0.1, 0.9]} t={rabo1()} h={0.5} shadow={0} />{u > 1.5 && <Card p={[1.1, 1.4, 0.9]} t={simbolo("coracao")} h={0.7 * back((u - 1.5) / 0.2)} shadow={0} />}</>; } },
  // 13 pilha de rabos + fila
  { t: at(85), mood: TARDE, cam: c([0, 1.8, 10], [0, 2.2, 8], [0, 1.5, 0], [0, 1.5, 0], { fov: 48, blur: 8 }),
    set: (u, t) => <><RuaHanoi /><Card p={[0, 0, 0]} t={rabos(0)} h={2.6} shadow={0.3} />{Array.from({ length: 7 }).map((_, i) => <Gente key={i} i={i} t={t} o={NATIVO(i)} h={2.2} expr="smile" facing={1} p={[-6 + i * 1.5 - (u > 2 ? 0.3 : 0), 0, 2.2 - (i % 2) * 0.7]} />)}</> },
  // 14 chefes comemoram + gráfico
  { t: at(92), mood: INDOOR, cam: c([-1, 2.2, 8.4], [0.6, 2.3, 7.6], [0, 2.3, 0], [0.6, 2.3, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><Gente i={1} t={t} o={CHEFE} expr="laugh" pulo={0.12} h={2.5} p={[-1.4, 0, 0]} /><Gente i={3} t={t} o={FISCAL} expr="laugh" pulo={0.12} h={2.3} p={[-0.2, 0, 0.3]} />{[0, 1, 2, 3].map((k) => <B key={k} p={[1.4 + k * 0.6, (0.5 + k * 0.6 * ease(u / 1.5)) / 2, 0]} s={[0.46, 0.5 + k * 0.6 * ease(u / 1.5), 0.46]} c={["#7fc97f", "#5fb85f", "#3fa84f", "#2f9a40"][k]} />)}</> },
  // 15 inspetor vê rato sem rabo
  { t: at(95), mood: ESGOTO, cam: c([-1.4, 1.5, 6.4], [0, 1.4, 5.2], [0, 1.2, 0], [0.2, 1.1, 0], { fov: 44, blur: 10 }),
    set: (u, t) => <><Esgoto /><Gente i={2} t={t} o={FISCAL} expr="shock" h={2.3} p={[-0.9, 0, 0.5]} /><Rato p={[0.7, 0, 0.6]} t={t} h={1.5} rabo={false} humor="feliz" acena /></> },
  // 16 caçador corta e solta
  { t: at(104), mood: ESGOTO, cam: c([0.4, 1.4, 5.8], [-0.2, 1.3, 5.0], [0, 1.2, 0], [0, 1.2, 0], { fov: 42, blur: 10 }),
    set: (u, t) => { const cut = u > 1.1; return <><Esgoto /><Gente i={1} t={t} o={CACADOR(0)} expr={cut ? "grin" : "neutral"} h={2.3} p={[-1.3, 0, 0.2]} /><Rato p={[0.6 + (cut ? Math.max(0, u - 1.4) * 2.2 : 0), 0, 0.5]} t={t} h={1.5} rabo={!cut} humor={cut ? "feliz" : "susto"} flip={cut} /><Card p={[-0.3, 1.3, 1.0]} t={tesoura()} h={0.8} roll={cut ? -0.5 : 0.1} shadow={0} />{cut && u < 1.9 && <Painted p={[0.4, 2.3, 1.2]} w={1.3} h={0.45} t={placa("SNIP!", { w: 512, h: 180, fundo: "#ffd23f", letra: "#2a1a10" })} />}</>; } },
  // 17 mãe e filhotes
  { t: at(116), mood: ESGOTO, cam: c([0, 1.3, 6.8], [0, 1.3, 5.6], [0, 1, 0], [0, 1, 0], { fov: 44, blur: 10 }),
    set: (u, t) => <><Esgoto /><Rato p={[0, 0, 0]} t={t} h={1.9} humor="feliz" />{Array.from({ length: 6 }).map((_, i) => <Rato key={i} i={i} t={t} h={0.7} humor="feliz" flip={i % 2 === 0} p={[-2 + i * 0.8, 0, 1 + (i % 2) * 0.5]} />)}<Chuva t={t} n={30} area={[4, 0, 2]} y={5} w={0.18} tex={moeda()} vel={0.8} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto={u > 1.0 ? "MAIS RABOS" : "MAIS FILHOTES"} cor="#ffb74d" y={250} /> },
  // 18 fazenda de ratos
  { t: at(120), mood: TARDE, cam: c([-2, 3.2, 17], [2, 3.4, 16], [0, 2.4, 0], [0, 2.4, 0], { fov: 48, blur: 8 }),
    set: (u, t) => <><Fazenda />{Array.from({ length: 14 }).map((_, i) => <Rato key={i} i={i} t={t} h={0.9} humor="feliz" flip={i % 2 === 0} p={[-5 + (i % 7) * 1.6, 0, 1 + Math.floor(i / 7) * 1.8]} />)}</> },
  // 19 cancelado
  { t: at(129), mood: TARDE, shake: 1, cam: c([0, 1.8, 9], [0, 2.0, 7.4], [0, 2.1, 0], [0, 2.1, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi /><Gente i={1} t={t} o={CHEFE} expr="shock" h={2.5} p={[-1.5, 0, 0]} /><Gente i={3} t={t} o={FISCAL} expr="shock" h={2.3} p={[1.3, 0, 0.2]} />{u > 0.25 && <Painted p={[0, 2.5, 1.2]} w={3.6 * back((u - 0.25) / 0.2)} h={1.1 * back((u - 0.25) / 0.2)} t={placa("CANCELADO", { w: 1024, h: 320, fundo: "#c0353a" })} r={[0, 0, -0.1]} />}</> },
  // 20 final
  { t: at(133), mood: NOITE, cam: c([0, 1.6, 9.2], [0, 1.8, 7.8], [0, 1.4, 0], [0, 1.5, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><RuaHanoi noite /><Rato p={[0, 0, 0]} t={t} h={2.2} acena humor="feliz" rabo={false} /></>,
    hud: (u, t) => <>{t >= at(140) && <Faixa u={t - at(140)} texto="FARIA O QUÊ?" sub={t >= at(143) ? "SEJA HONESTO NOS COMENTÁRIOS" : undefined} y={250} />}{t >= at(134) && <Seguir u={t - at(134)} />}</> },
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
  const flash = [6, 11, 19].includes(i) ? 0.9 * clamp(1 - u / 0.18) : 0;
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
