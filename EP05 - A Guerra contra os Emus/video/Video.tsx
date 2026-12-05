// EP05 - A Guerra contra os Emus. Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, Card, Painted, Stage, DAY, Mood, V } from "../../motor/stage";
import { emu, EmuOpts, metra, caminhao, balaCaixa, bum, placa, simbolo } from "../../motor/arte";
import { Trigal } from "../../motor/cenarios";
import { Faixa, Legenda, Seguir } from "../../motor/hud";
import { Gente, TARDE, clamp, ease, back, mix, R } from "../../motor/elenco";
import type { Outfit } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;
const SOL = (i: number): Outfit => ({ jacket: "#8a7a4a", pants: "#6b5d3c", boots: "#2a2018", hat: "cap", cap: "#7a6a3a", skin: ["#e6bd94", "#ecd0b6", "#e0b48a"][i % 3] });
const MAJOR: Outfit = { jacket: "#6f7d4c", pants: "#4d5a38", boots: "#241a1a", hat: "cap", cap: "#4d5a38", glasses: false, tie: "#d8a63a", skin: "#e0b48a" };
const FAZ: Outfit = { jacket: "#4a78b0", pants: "#6a5a3c", boots: "#3a2a20", hat: "cap", cap: "#d8b878", skin: "#e6bd94" };

type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number; foco?: V };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });
const Emu: React.FC<{ p: V; t: number; h?: number; i?: number; flip?: boolean; run?: boolean; roll?: number } & EmuOpts> = ({ p, t, h = 2.6, i = 0, flip, run, roll = 0, humor = "tedio", oculos }) => {
  const pisca = (t + i * 0.83) % 2.9 < 0.11;
  const passo = (run ? Math.floor((t * 7 + i) % 2) : Math.floor((t * 1.4 + i) % 2)) as 0 | 1;
  const hop = run ? Math.abs(Math.sin(t * 7 + i)) * 0.18 : Math.abs(Math.sin(t * 2.2 + i)) * 0.03;
  return <Card p={[p[0], p[1] + hop, p[2]]} t={emu({ humor, pisca, oculos, passo })} h={h * (1 + 0.01 * Math.sin(t * 3 + i))} flip={flip} roll={roll + Math.sin(t * 2 + i) * 0.02} shadow={0.32} foot={0.03} />;
};
const Soldado: React.FC<{ i: number; t: number; p: V; h?: number; expr?: any; flip?: boolean; anda?: boolean }> = ({ i, t, p, h = 2.3, expr = "stern", flip, anda }) => <Gente i={i} t={t} o={SOL(i)} expr={expr} h={h} p={p} flip={flip} anda={anda} />;
const Metra: React.FC<{ p: V; h?: number; flip?: boolean }> = ({ p, h = 1.3, flip }) => <Card p={p} t={metra()} h={h} flip={flip} shadow={0.3} foot={0.02} />;
const Cerca: React.FC<{ z: number; h?: number; quebra?: number }> = ({ z, h = 1.1, quebra = 0 }) => <>{Array.from({ length: 9 }).map((_, i) => <B key={i} p={[-9 + i * 2.25, h / 2, z]} s={[0.14, h, 0.14]} c="#8a5a36" r={[0, 0, i === 4 ? quebra * 0.5 : 0]} />)}{[0.4, 0.8].map((y) => <B key={y} p={[-1.1, y * h / 1.1 + (quebra ? -quebra * 0.3 : 0), z]} s={[9.6, 0.06, 0.06]} c="#c8c8d0" cast={false} r={[0, 0, quebra * 0.25]} />)}{[0.4, 0.8].map((y) => <B key={"r" + y} p={[8.2, y * h / 1.1, z]} s={[5.6, 0.06, 0.06]} c="#c8c8d0" cast={false} />)}</>;

const SHOTS: Shot[] = [
  // 0 gancho: emu de oculos escuros e soldado desanimado
  { t: 0, mood: DAY, cam: c([-1.2, 1.5, 8.6], [-0.4, 1.5, 7.4], [0, 1.4, 0], [0, 1.4, 0], { fov: 46, roll: -0.03, blur: 10 }),
    set: (u, t) => <><Trigal cercas={false} /><Emu p={[1.1, 0, 0.3]} t={t} h={3.4} i={1} oculos humor="pose" /><Soldado i={0} t={t} p={[-1.8, 0, 0.4]} h={2.3} flip /><Metra p={[-0.3, 0, 1]} h={1} /></> },
  // 1 Australia 1932, horda de emus
  { t: at(16), mood: DAY, cam: c([0, 1.7, 9.4], [0.5, 1.6, 8.2], [0, 1.4, -3], [0, 1.4, -3], { fov: 46, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} />{Array.from({ length: 9 }).map((_, i) => <Emu key={i} i={i} t={t} p={[-3 + (i % 5) * 1.5 + (i > 4 ? 0.7 : 0), 0, -1.2 - Math.floor(i / 5) * 1.4]} h={2.5} flip={i % 2 === 0} humor={i === 3 ? "feliz" : "tedio"} />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="AUSTRÁLIA, 1932" y={250} /> },
  // 2 comeram o trigo
  { t: at(26), mood: DAY, cam: c([-1, 1.5, 7.6], [0.6, 1.5, 6.8], [0, 1.1, -2], [0, 1.1, -2], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo={false} />{[0, 1, 2, 3].map((i) => <Emu key={i} i={i + 3} t={t} p={[-2 + i * 1.3, 0, -1.6 - (i % 2) * 0.8]} h={2.4} humor="feliz" />)}</>,
    hud: (u, t) => <Faixa u={u - 0.1} texto="MILHARES DE EMUS" sub="AVES QUE NÃO VOAM" y={250} /> },
  // 3 pisoteavam e arrebentavam as cercas
  { t: at(31), mood: DAY, cam: c([0, 1.6, 8.2], [0, 1.6, 7.4], [0, 1.1, 0], [0, 1.1, 0], { fov: 44, blur: 9 }),
    set: (u, t) => { const q = clamp((t - at(35)) / 0.5); return <><Trigal cercas={false} /><Cerca z={0.2} quebra={q} />{[0, 1, 2].map((i) => <Emu key={i} i={i} t={t} p={[-2 + i * 1.7 + q * (i - 1) * 1.0, 0, 0.9 + (i % 2) * 0.3]} h={2.5} run={q > 0} humor={q > 0 ? "feliz" : "tedio"} />)}{q > 0.1 && <Card p={[0.4, 1.4, 0.8]} t={bum("CRASH!")} h={2.2 * back(q)} shadow={0} />}</>; } },
  // 4 o governo mandou tres militares
  { t: at(38), mood: DAY, cam: c([0, 1.7, 8.4], [0, 1.7, 7.6], [0, 1.3, 0], [0, 1.3, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo />{[0, 1, 2].map((i) => <Soldado key={i} i={i} t={t} p={[-2.3 + i * 1.0, 0, 0.3 - (i % 2) * 0.3]} expr={i === 1 ? "smile" : "stern"} />)}<Metra p={[1.0, 0, 0.9]} h={1.1} /><Metra p={[2.0, 0, 0.5]} h={1.1} flip />{t >= at(46) && <Card p={[2.6, 0, 1.6]} t={balaCaixa()} h={0.9} shadow={0.25} />}</>,
    hud: (u, t) => { const l = t >= at(46) ? "10 MIL BALAS" : t >= at(43) ? "2 METRALHADORAS" : t >= at(41) ? "3 MILITARES" : "O GOVERNO MANDOU"; return <Faixa u={u - 0.05} key={l} texto={l} y={250} />; } },
  // 5 ia ser facil
  { t: at(49), mood: DAY, cam: c([0, 1.5, 7], [0, 1.6, 5.8], [0, 1.5, 0], [0, 1.5, 0], { fov: 42, blur: 10 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo /><Soldado i={1} t={t} p={[0, 0, 0]} h={2.9} expr="smile" /><Card p={[1.9, 2.3, 0.3]} t={simbolo("lampada")} h={0.9 * back(u / 0.3)} shadow={0} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="IA SER FÁCIL" cor="#7cd992" y={250} /> },
  // 6 emus se dividem e correm
  { t: at(52), mood: DAY, cam: c([0, 1.7, 9.4], [0, 1.7, 9.0], [0, 1.2, -1], [0, 1.2, -1], { fov: 46, blur: 9 }),
    set: (u, t, d) => <><Trigal cercas={false} />{Array.from({ length: 8 }).map((_, i) => { const dir = i % 2 ? 1 : -1, sp = 1.4 + (i % 4) * 0.45; return <Emu key={i} i={i} t={t} run p={[dir * (u * sp * 0.9 + 0.1), 0, -0.6 - (i % 4) * 0.9 + i * 0.1]} h={2.3} flip={dir < 0} humor="feliz" />; })}<Soldado i={2} t={t} p={[0.2, 0, 1.2]} h={2.2} expr="shock" /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="GRUPINHOS PARA TODO LADO" cor="#ff8a65" y={250} /> },
  // 7 emboscada, arma travou
  { t: at(65), mood: DAY, cam: c([-1, 1.5, 7.8], [0.5, 1.4, 6.6], [0, 1.2, 0], [0.5, 1.2, 0], { fov: 44, blur: 9 }),
    set: (u, t) => { const trav = t >= at(72); return <><Trigal cercas={false} /><Soldado i={0} t={t} p={[-2.4, 0, 1]} h={2.3} expr={trav ? "shock" : "stern"} flip /><Metra p={[-1.3, 0, 1]} h={1.1} />{Array.from({ length: 7 }).map((_, i) => <Emu key={i} i={i} t={t} p={[0.3 + (i % 4) * 1.0, 0, -0.2 - Math.floor(i / 4) * 1.4]} h={2.4} humor={trav ? "feliz" : "tedio"} />)}{trav && <Card p={[-1.4, 1.9, 1.2]} t={bum("CLIC!")} h={1.7 * back((t - at(72)) / 0.25)} shadow={0} roll={Math.sin(t * 30) * 0.04} />}</>; },
    hud: (u, t) => t >= at(70) ? <Faixa u={t - at(70)} texto="MAIS DE MIL EMUS" y={250} /> : <Faixa u={u - 0.1} texto="EMBOSCADA" cor="#ff8a65" y={250} /> },
  // 8 caminhao
  { t: at(75), mood: DAY, shake: 0, cam: c([-3, 1.7, 10], [3, 1.7, 10], [0, 1.2, -1], [3, 1.2, -1], { fov: 46, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} /><Card p={[-5.5 + u * 1.9, 0.1 + Math.abs(Math.sin(t * 9)) * 0.06, 0.3]} t={caminhao()} h={2.4} shadow={0.35} foot={0.02} /><Metra p={[-5.5 + u * 1.9 - 0.5, 1.5, 0.3]} h={0.9} />{[0, 1].map((i) => <Emu key={i} i={i} t={t} run p={[-1 + u * 3.2 + i * 2.2, 0, -1.5 - i * 0.6]} h={2.5} humor="feliz" />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="METRALHADORA NO CAMINHÃO" y={250} /> },
  // 9 caminhao nao alcanca, atirador pula
  { t: at(81), mood: DAY, cam: c([0, 1.8, 9], [0, 1.8, 8.4], [0, 1.2, 0], [0, 1.2, 0], { fov: 46, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} /><Card p={[-1.2 + Math.sin(t * 1.2) * 0.2, 0.1 + Math.abs(Math.sin(t * 11)) * 0.12, 0.3]} t={caminhao()} h={2.6} shadow={0.35} foot={0.02} /><Soldado i={1} t={t} p={[-2.0, 0.45, 0.4]} h={1.7} expr="shock" /><Emu t={t} run p={[3.4 + (u * 2.4), 0, -0.4]} h={2.5} humor="feliz" flip /></>,
    hud: (u, t) => t >= at(91) ? <Faixa u={t - at(91)} texto="PULA TANTO QUE NÃO MIRA" cor="#ff8a65" y={250} /> : <Faixa u={u - 0.1} texto="NÃO ALCANÇAVA" y={250} /> },
  // 10 comandante: tanques de guerra
  { t: at(94), mood: DAY, cam: c([0, 1.6, 8.2], [0, 1.7, 7.2], [0, 1.4, 0], [0, 1.5, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo /><Gente i={2} t={t} o={MAJOR} expr="shock" h={2.6} p={[-1.9, 0, 0.6]} flip /><B p={[1.4, 0.2, 0]} s={[2.4, 0.4, 1.2]} c="#4d5a38" /><Emu p={[1.4, 0.4, 0]} t={t} h={2.7} humor="pose" oculos /></>,
    hud: (u, t) => <Faixa u={u - 0.1} texto="COMANDANTE" sub="“TANQUES DE GUERRA”" y={250} /> },
  // 11 placar
  { t: at(110), mood: DAY, cam: c([0, 1.8, 8.2], [0, 1.8, 7.4], [0, 1.8, 0], [0, 1.8, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo /><Painted p={[-1.4, 2.3, 0.2]} w={2.5} h={1.3} t={placa("986", { w: 660, h: 340, fundo: "#4d5a38", sub: "EXÉRCITO" })} r={[0, 0.15, -0.04]} /><Painted p={[1.4, 2.3, 0.2]} w={2.5} h={1.3} t={placa("20 MIL", { w: 660, h: 340, fundo: "#85634a", sub: "EMUS" })} r={[0, -0.15, 0.04]} /><Emu p={[0, 0, 1]} t={t} h={2.2} humor="feliz" /></>,
    hud: (u, t) => t >= at(122) ? <Faixa u={t - at(122)} texto="UMAS 20 MIL" y={250} /> : <Faixa u={u - 0.1} texto="MENOS DE MIL" y={250} /> },
  // 12 recompensa e cercas
  { t: at(126), mood: DAY, cam: c([0, 1.8, 8.4], [0, 1.8, 7.6], [0, 1.5, 0], [0, 1.5, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} /><Cerca z={-0.5} h={2.1} /><Gente i={0} t={t} o={FAZ} expr="smile" h={2.4} p={[-1.6, 0, 1.2]} /><Painted p={[1.4, 1.7, 1]} w={2.0} h={1.0} t={placa("RECOMPENSA", { w: 800, h: 400, fundo: "#c8a03a" })} r={[0, -0.1, 0.03]} /></>,
    hud: (u, t) => t >= at(138) ? <Faixa u={t - at(138)} texto="CERCAS MAIS ALTAS" cor="#7cd992" y={250} /> : <Faixa u={u - 0.1} texto="RECOMPENSA A CAÇADORES" cor="#7cd992" y={250} /> },
  // 13 exército foi embora, emus ficaram
  { t: at(141), mood: TARDE, cam: c([0, 1.5, 8.2], [0, 1.5, 7.0], [0, 1.5, 0], [0, 1.5, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo /><Soldado i={0} t={t} p={[-1.6 - u * 0.55, 0, 0.3]} h={2.2} anda flip expr="stern" /><Soldado i={1} t={t} p={[-2.6 - u * 0.55, 0, 0.8]} h={2.2} anda flip expr="stern" /><Emu p={[1.4, 0, 0.3]} t={t} h={3.2} humor="feliz" /></> },
  // 14 pergunta
  { t: at(148), mood: TARDE, cam: c([0, 1.5, 6.4], [0, 1.6, 5.6], [0, 1.6, 0], [0, 1.6, 0], { fov: 42, blur: 10 }),
    set: (u, t) => <><Trigal cercas={false} semTrigo /><Emu p={[0, 0, 0]} t={t} h={3.4} oculos humor="pose" /></>,
    hud: (u, t) => <><Faixa u={u} texto="VOCÊ APOSTARIA EM QUEM?" sub="RESPONDA NOS COMENTÁRIOS" y={250} /><Seguir u={u} /></> },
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
  pos[2] = look[2] + (pos[2] - look[2]) * 1.45;
  pos[0] += sh + Math.sin(t * 1.3) * 0.025; pos[1] += sh * 0.6 + Math.sin(t * 1.9) * 0.018;
  const foco = cam.foco ?? [0, look[1], 0];
  const focus = Math.hypot(pos[0] - foco[0], pos[1] - foco[1], pos[2] - foco[2]);
  const flash = [7].includes(i) ? 0.9 * clamp(1 - Math.max(0, t - at(72)) / 0.18) * (t >= at(72) ? 1 : 0) : 0;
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
