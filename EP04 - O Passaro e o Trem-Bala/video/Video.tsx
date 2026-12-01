// EP04 - O Passaro e o Trem-Bala. Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, C, S, Card, Painted, Stage, DAY, INDOOR, Mood, V } from "../../motor/stage";
import { simbolo, trem, montanha, coruja, seringa, computador, nariz, bum, placa, arroz, cartaz } from "../../motor/arte";
import { Japao, Rio } from "../../motor/cenarios";
import { Faixa, Legenda, Seguir } from "../../motor/hud";
import { Ave, Gente, clamp, ease, back, mix, R } from "../../motor/elenco";
import type { Outfit } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;
const ENG: Outfit = { jacket: "#e8eef6", pants: "#3a4358", boots: "#241a1a", hat: "cap", cap: "#f4f4f4", glasses: true, tie: "#2a4ba8", skin: "#e6bd94" };
const VIZ = (i: number): Outfit => ({ jacket: ["#c9542f", "#3f7a8a", "#d9a441", "#7a4a8a"][i % 4], pants: "#3b3328", boots: "#4a3426", hat: "hair", hair: "#241a14", skin: ["#e6bd94", "#ecd0b6", "#e0b48a"][i % 3] });

type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number; foco?: V };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });
const Trem: React.FC<{ x: number; v?: number; z?: number; h?: number; flip?: boolean }> = ({ x, v = 1, z = -2.4, h = 1.6, flip }) => <Card p={[x, 0.1, z]} t={trem(v)} h={h} flip={flip} shadow={0.3} foot={0.02} />;
const Linhas: React.FC<{ x: number; t: number; z?: number }> = ({ x, t, z = -2 }) => <>{[0, 1, 2, 3].map((i) => <B key={i} p={[x - 3.8 - i * 1.4 - ((t * 9) % 1.4), 0.4 + i * 0.28, z + 0.5]} s={[1.0, 0.04, 0.04]} c="#ffffff" cast={false} />)}</>;
const Tunel: React.FC<{ x?: number; z?: number }> = ({ x = 2, z = -1.6 }) => <Card p={[x, 0, z]} t={montanha()} h={6.2} shadow={0.2} />;

const SHOTS: Shot[] = [
  // 0 gancho: passarinho no nariz do trem
  { t: 0, mood: DAY, cam: c([-1.5, 1.4, 8.4], [-0.5, 1.5, 7.2], [0, 1.5, -2], [0, 1.5, -2], { fov: 46, roll: -0.03, blur: 10 }),
    set: (u, t) => <><Japao casas={false} /><Trem x={1.4} z={-2.2} h={2.2} /><Ave p={[-1.6, 1.15, -1.6]} t={t} h={1.9} humor="feliz" /></> },
  // 1 trens rapidissimos
  { t: at(9), mood: DAY, cam: c([2, 1.3, 9], [-1, 1.3, 9], [0, 1.0, -2], [-1, 1.0, -2], { fov: 46, blur: 9 }),
    set: (u, t) => <><Japao /><Trem x={-9 + u * 10} v={0} /><Linhas x={-9 + u * 10} t={t} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="SHINKANSEN" sub="JAPÃO" y={260} /> },
  // 2 problema: tunel
  { t: at(14), mood: DAY, cam: c([-0.5, 1.8, 10], [0.6, 1.9, 9], [1.5, 1.6, -2], [1.5, 1.6, -2], { fov: 46, blur: 9 }),
    set: (u, t) => <><Japao casas={false} /><Tunel x={3.2} /><Trem x={-8 + u * 6.5} v={0} /></> },
  // 3 empurra o ar
  { t: at(21), mood: DAY, cam: c([1, 1.6, 10.5], [1, 1.7, 9.5], [1, 1.6, -2], [1, 1.6, -2], { fov: 48, blur: 9 }),
    set: (u, t) => <><Japao casas={false} /><Tunel x={3.4} /><Trem x={-3.6 + u * 2.6} v={0} />{[0, 1, 2, 3].map((i) => <Painted key={i} p={[-0.2 + u * 2.2 + i * 0.7, 1.1 + (i % 2) * 0.5, -0.9]} w={0.7} h={0.18} t={placa("", { w: 256, h: 64, fundo: "#bfe8ff" })} />)}</> },
  // 4 estrondo na outra ponta
  { t: at(30), mood: DAY, shake: 1, cam: c([-2, 1.6, 9], [-1, 1.7, 8], [0, 2, -2], [0, 2, -2], { fov: 46, blur: 9 }),
    set: (u, t) => <><Japao /><Card p={[-0.6, 1.8, -0.6]} t={bum()} h={3 * back(u / 0.25)} shadow={0} roll={Math.sin(t * 30) * 0.03} /><Tunel x={-0.8} /></> },
  // 5 vizinhos reclamam
  { t: at(36), mood: DAY, cam: c([0, 1.7, 8.4], [0, 1.7, 7.4], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><Japao />{[0, 1, 2].map((i) => <group key={i}><Gente i={i} t={t} o={VIZ(i)} expr={i === 1 ? "shock" : "stern"} pulo={0.05} h={2.2} p={[-2.2 + i * 2.2, 0, 0.3 - (i % 2) * 0.5]} /><Painted p={[-2.2 + i * 2.2 + 0.6, 2.8 + Math.sin(t * 8 + i) * 0.05, 0.6]} w={0.9} h={0.9} t={simbolo("duvida")} r={[0, 0, 0.2 * Math.sin(t * 6 + i)]} /></group>)}</>,
    hud: (u, t) => <Faixa u={u - 0.1} texto="VIZINHOS REAGEM" cor="#ff8a65" y={250} /> },
  // 6 seringa
  { t: at(39), mood: INDOOR, cam: c([0, 1.8, 8], [0, 1.8, 6.8], [0, 1.8, 0], [0, 1.8, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Japao semTrilho casas={false} /><Card p={[0, 0.6, 0]} t={seringa(Math.max(0.15, 0.7 - 0.55 * ease((t - at(44)) / 3)))} h={2.6} shadow={0.2} /></>,
    hud: (u, t) => <Faixa u={u - 0.1} texto="O AR É ESPREMIDO" y={250} /> },
  // 7 engenheiro Nakatsu
  { t: at(55), mood: DAY, cam: c([-1, 1.6, 8], [0.2, 1.7, 7], [0, 1.7, 0], [0, 1.7, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Rio /><Gente i={1} t={t} o={ENG} expr="smile" h={2.5} p={[0, 0, 0]} /><Ave p={[2.2, 0, 0.2]} t={t} h={1.4} humor="tedio" /></>,
    hud: (u, t) => t >= at(57) ? <Faixa u={t - at(57)} texto="EIJI NAKATSU" sub="ENGENHEIRO" y={260} /> : null },
  // 8 martim-pescador
  { t: at(63), mood: DAY, cam: c([0, 1.6, 7.6], [0, 1.7, 6.6], [0, 1.6, 0], [0, 1.6, 0], { fov: 44, blur: 10 }),
    set: (u, t) => <><Rio /><Ave p={[0, 0, 0]} t={t} h={2.8} humor="feliz" /></>,
    hud: (u, t) => <Faixa u={u - 0.1} texto="MARTIM-PESCADOR" y={260} /> },
  // 9 mergulho
  { t: at(66), mood: DAY, cam: c([0, 2.0, 8.6], [0, 1.0, 7.6], [0, 1.6, 0], [0, 0.6, 0], { fov: 46, blur: 9 }),
    set: (u, t) => { const a = clamp(u / 1.3); const y = 3.6 * (1 - ease(a)); return <><Rio />{a < 1 ? <Ave p={[0.2 - 1.2 * (1 - a), y + 0.2, 0.2]} t={t} h={1.6} humor="feliz" roll={-0.9 * (1 - a)} /> : <Ave p={[0.2, 0, 0.2]} t={t} h={1.5} humor="feliz" peixe />}{a >= 1 && [0, 1, 2].map((i) => <Painted key={i} p={[0.2 + (i - 1) * 0.5, 0.15 + Math.max(0, 0.4 - (u - 1.3) * 0.5) * i * 0.2, 0.5]} w={0.35} h={0.2} t={simbolo("fumaca")} />)}</>; } },
  // 10 segredo no bico
  { t: at(77), mood: DAY, cam: c([-0.6, 1.5, 6], [-0.9, 1.4, 4.8], [-0.7, 1.3, 0], [-0.8, 1.3, 0], { fov: 42, blur: 10 }),
    set: (u, t) => <><Rio /><Ave p={[0.4, 0, 0]} t={t} h={3.4} humor="feliz" /></>,
    hud: (u, t) => t >= at(81) ? <Faixa u={t - at(81)} texto="O BICO" sub="LONGO E PONTUDO" y={260} /> : null },
  // 11 coruja
  { t: at(85), mood: DAY, cam: c([0, 1.8, 7.4], [0, 1.9, 6.4], [0, 1.8, 0], [0, 1.8, 0], { fov: 44, blur: 10 }),
    set: (u, t) => <><Rio /><Card p={[0, 0, 0]} t={coruja(t % 3 < 0.12)} h={3.4} shadow={0.4} />{[0, 1, 2].map((i) => <Painted key={i} p={[1.9 + i * 0.2, 3.0 - ((t * 0.8 + i * 0.6) % 2), 0.4]} w={0.3} h={0.6} t={placa("", { w: 128, h: 256, fundo: "#d8c4a0" })} r={[0, 0, Math.sin(t * 3 + i)]} />)}</>,
    hud: (u, t) => t >= at(93) ? <Faixa u={t - at(93)} texto="PENAS DE CORUJA" sub="MENOS BARULHO" y={260} /> : null },
  // 12 testes: computador + formatos
  { t: at(103), mood: INDOOR, cam: c([0, 1.9, 8.2], [0, 1.9, 7.2], [0, 1.8, 0], [0, 1.8, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><Japao semTrilho casas={false} /><Card p={[-1.8, 0, 0]} t={computador()} h={2.5} shadow={0.3} />{[0, 1, 2, 3].map((i) => <Card key={i} p={[0.9 + (i % 2) * 1.5, 0.4 + Math.floor(i / 2) * 1.2 + (u > 0.3 + i * 0.5 ? 0 : 5), 0.2]} t={nariz(i)} h={0.85} shadow={0.15} />)}</>,
    hud: (u, t) => t >= at(106) ? <Faixa u={t - at(106)} texto="VÁRIOS FORMATOS" y={260} /> : null },
  // 13 o que parecia o bico venceu
  { t: at(115), mood: DAY, cam: c([0, 1.8, 8], [0, 1.9, 7], [0, 1.8, 0], [0, 1.8, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Rio /><Ave p={[-1.6, 0, 0]} t={t} h={2.2} humor="feliz" /><Card p={[1.5, 0.4, 0.2]} t={nariz(1)} h={1.5} shadow={0.2} />{u > 1.5 && <Card p={[1.5, 2.4, 0.3]} t={simbolo("coracao")} h={0.9 * back((u - 1.5) / 0.25)} shadow={0} />}</>,
    hud: (u, t) => t >= at(119) ? <Faixa u={t - at(119)} texto="O BICO VENCEU" cor="#7cd992" y={260} /> : null },
  // 14 1997, serie 500
  { t: at(121), mood: DAY, cam: c([0, 1.3, 9], [0, 1.3, 9], [0, 1.1, -2], [0, 1.1, -2], { fov: 46, blur: 9 }),
    set: (u, t, d) => <><Japao /><Trem x={-5 + (u / d) * 10} v={1} h={2.5} /><Linhas x={-5 + (u / d) * 10} t={t} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="1997" sub="SÉRIE 500" y={260} /> },
  // 15 nariz comprido, 300 km/h...
  { t: at(128), mood: DAY, cam: c([0, 1.4, 9], [0, 1.4, 9], [0, 1.1, -2], [0, 1.1, -2], { fov: 46, blur: 9 }),
    set: (u, t, d) => <><Japao /><Trem x={-5 + (u / d) * 10} v={1} h={2.5} /><Linhas x={-5 + (u / d) * 10} t={t} /></>,
    hud: (u, t) => { const l = t >= at(137) ? ["MENOS ENERGIA", "#7cd992"] : t >= at(134) ? ["MENOS BARULHO", "#7cd992"] : t >= at(130) ? ["300 KM/H", "#ffd23f"] : ["NARIZ COMPRIDO", "#ffd23f"]; return <Faixa u={0.8} texto={l[0]} cor={l[1]} y={260} />; } },
  // 16 anos de engenharia
  { t: at(140), mood: INDOOR, cam: c([0, 1.7, 8], [0, 1.8, 7], [0, 1.7, 0], [0, 1.7, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Japao semTrilho casas={false} /><Gente i={1} t={t} o={ENG} expr="relief" h={2.5} p={[0, 0, 0]} />{[0, 1, 2, 3].map((i) => <Painted key={i} p={[1.0 + (i % 2) * 0.5, 0.25 + i * 0.28, 0.5]} w={1.1} h={0.28} t={placa("PLANTA " + (i + 1), { w: 400, h: 100, fundo: "#2a5a8a" })} r={[0, 0, (i % 2 ? 1 : -1) * 0.05]} />)}</> },
  // 17 a resposta estava pescando no rio + pergunta
  { t: at(146), mood: DAY, cam: c([0, 1.5, 7.4], [0, 1.6, 6.4], [0, 1.5, 0], [0, 1.5, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Rio /><Ave p={[0, 0, 0]} t={t} h={2.6} humor="feliz" peixe={t % 4 > 2} /></>,
    hud: (u, t) => <>{t >= at(150) && <Faixa u={t - at(150)} texto="QUE BICHO VIRARIA INVENÇÃO?" sub="RESPONDA NOS COMENTÁRIOS" y={250} />}{t >= at(150) && <Seguir u={t - at(150)} />}</> },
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
  const flash = [4, 9, 13].includes(i) ? 0.9 * clamp(1 - u / 0.18) : 0;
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
