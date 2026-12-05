// EP05 - A Guerra contra os Emus (versao 2). Cada plano comeca no tempo de uma palavra da narracao (words.json).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";
import { B, Card, Painted, Stage, Mood, V } from "../../motor/stage";
import { bum, placa, simbolo } from "../../motor/arte";
import { emu, EmuOpts, lewis, caminhao, caixaBalas, sacos, poeira, fardo, cerca } from "../../motor/emus";
import { Outback, OUTBACK_MOOD, Nuvem } from "../../motor/outback";
import { Faixa, Legenda, Seguir } from "../../motor/hud";
import { Gente, clamp, ease, back, mix, R, TARDE } from "../../motor/elenco";
import type { Outfit } from "../../motor/base/toon";

const W = data.words;
const at = (i: number) => W[i].a;
const MOOD: Mood = OUTBACK_MOOD;
const SOL = (i: number): Outfit => ({ jacket: ["#8a7a4a", "#7d7048", "#968552"][i % 3], pants: "#6b5d3c", boots: "#2a2018", hat: "cap", cap: "#6f6034", belt: "#3a2c1c", skin: ["#e6bd94", "#ecd0b6", "#e0b48a"][i % 3] });
const MAJOR: Outfit = { jacket: "#6f7d4c", pants: "#4d5a38", boots: "#241a1a", hat: "cap", cap: "#4d5a38", belt: "#3a2c1c", tie: "#d8a63a", skin: "#e0b48a" };
const FAZ: Outfit = { jacket: "#4a78b0", pants: "#6a5a3c", boots: "#3a2a20", hat: "cap", cap: "#d8b878", skin: "#e6bd94" };

type Cam = { pos: [V, V]; look: [V, V]; fov?: number; roll?: number; blur?: number };
type Shot = { t: number; mood: Mood; cam: Cam; shake?: number; set: (u: number, t: number, d: number) => React.ReactNode; hud?: (u: number, t: number) => React.ReactNode };
const c = (p0: V, p1: V, l0: V, l1: V, extra: Partial<Cam> = {}): Cam => ({ pos: [p0, p1], look: [l0, l1], ...extra });

const Emu: React.FC<{ p: V; t: number; h?: number; i?: number; flip?: boolean; run?: boolean; roll?: number; pesc?: 0 | 1 | 2 } & EmuOpts> = ({ p, t, h = 3.4, i = 0, flip, run, roll = 0, humor = "tedio", oculos, pesc = 0, bico }) => {
  const pisca = !run && (t + i * 0.83) % 3.1 < 0.12;
  const passo = (run ? [0, 2, 3, 1][Math.floor((t * 6 + i) % 4)] : [0, 0, 1, 0][Math.floor((t * 0.6 + i) % 4)]) as 0 | 1 | 2 | 3;
  const hop = run ? Math.abs(Math.sin(t * 6 + i)) * 0.14 : 0;
  const bob = !run ? Math.sin(t * 1.4 + i) * 0.012 : 0;
  return <Card p={[p[0], p[1] + hop + bob, p[2]]} t={emu({ humor, pisca, oculos, passo, pesc: run ? 2 : pesc, bico })} h={h} flip={flip} roll={roll + (run ? Math.sin(t * 6 + i) * 0.03 : Math.sin(t * 1.6 + i) * 0.01)} shadow={0.34} foot={0.045} />;
};
const Soldado: React.FC<{ i: number; t: number; p: V; h?: number; expr?: any; flip?: boolean; anda?: boolean }> = ({ i, t, p, h = 2.5, expr = "stern", flip, anda }) => <Gente i={i} t={t} o={SOL(i)} expr={expr} h={h} p={p} flip={flip} anda={anda} />;
const Lewis: React.FC<{ p: V; h?: number; flip?: boolean }> = ({ p, h = 1.1, flip }) => <><Card p={p} t={lewis()} h={h} flip={flip} shadow={0.3} foot={0.02} /><Card p={[p[0] + (flip ? 0.9 : -0.9), p[1], p[2] + 0.2]} t={sacos()} h={0.55} shadow={0.25} /></>;
const Poeira: React.FC<{ p: V; t: number; k?: number }> = ({ p, t, k = 1 }) => <>{[0, 1, 2].map((i) => { const a = ((t * 0.7 + i / 3) % 1); return <Nuvem key={i} p={[p[0] - a * 2.4 * k, p[1] + 0.4 + a * 0.9, p[2] + 0.3 - i * 0.1]} w={2.2 + a * 1.6} h={1.1 + a * 0.8} t={poeira(i)} o={1 - a * 0.8} />; })}</>;
const Tanque: React.FC<{ p: V }> = ({ p }) => <group position={p}>
  {[-0.55, 0.55].map((z) => <group key={z}><B p={[0, 0.16, z]} s={[2.4, 0.32, 0.34]} c="#2a2c30" />{[-0.9, -0.3, 0.3, 0.9].map((x) => <mesh key={x} position={[x, 0.18, z + (z > 0 ? 0.18 : -0.18)]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.06, 16]} /><meshLambertMaterial color="#4a4d54" /></mesh>)}</group>)}
  <B p={[0, 0.42, 0]} s={[2.1, 0.34, 1.2]} c="#5f6e44" /><B p={[0.05, 0.68, 0]} s={[1.0, 0.24, 0.9]} c="#6f7d4c" /><B p={[-1.1, 0.5, 0]} s={[0.4, 0.2, 1.1]} c="#546238" r={[0, 0, 0.3]} />
</group>;
const Cerca: React.FC<{ z: number; quebra?: number; alta?: boolean }> = ({ z, quebra = 0, alta }) => <>
  <Card p={[0, alta ? 0.4 : 0, z]} t={cerca()} h={alta ? 2.2 : 1.2} shadow={0.1} roll={quebra * 0.0} />
  {quebra > 0 && <><B p={[0.3, 0.3, z + 0.02]} s={[1.6, 0.06, 0.06]} c="#a9b0ba" r={[0, 0, -0.5 * quebra]} cast={false} /><B p={[0.9, 0.12 + 0.2 * (1 - quebra), z]} s={[0.14, 1.2 * (1 - 0.5 * quebra), 0.14]} c="#8a6a44" r={[0, 0, 1.2 * quebra]} /></>}
</>;

const SHOTS: Shot[] = [
  // 0 gancho: emu de oculos e soldado desanimado
  { t: 0, mood: MOOD, cam: c([-0.5, 1.9, 9.8], [0.2, 1.9, 8.8], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, roll: -0.025, blur: 8 }),
    set: (u, t) => <><Outback fazenda corvos /><Emu p={[1.0, 0, 0.6]} t={t} h={3.3} i={1} oculos humor="pose" /><Soldado i={0} t={t} p={[-1.7, 0, 0.9]} h={2.3} flip expr="stern" /><Lewis p={[-0.35, 0, 1.7]} h={0.9} /></> },
  // 1 Australia 1932, horda de emus
  { t: at(16), mood: MOOD, cam: c([-3, 1.8, 9.4], [3, 1.9, 9.0], [0, 1.5, -3], [0, 1.5, -3], { fov: 46, blur: 9 }),
    set: (u, t) => <><Outback />{Array.from({ length: 15 }).map((_, i) => <Emu key={i} i={i} t={t} p={[-3.8 + (i % 5) * 1.8 + Math.floor(i / 5) * 0.5, 0, 0.2 - Math.floor(i / 5) * 1.6 - R(i) * 0.5]} h={2.9 - Math.floor(i / 5) * 0.2} flip={i % 3 === 0} humor={i === 3 ? "feliz" : "tedio"} pesc={(i % 3 === 1 ? 1 : 0) as 0 | 1} />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="AUSTRÁLIA, 1932" y={250} /> },
  // 2 comeram o trigo
  { t: at(26), mood: MOOD, cam: c([-1.4, 1.5, 7.6], [1.2, 1.5, 7.0], [0, 1.2, -2], [0.4, 1.2, -2], { fov: 44, blur: 9 }),
    set: (u, t) => <><Outback />{[0, 1, 2, 3].map((i) => <Emu key={i} i={i + 3} t={t} p={[-2.4 + i * 1.5, 0, -0.8 - (i % 2) * 0.9]} h={3.1} pesc={i % 2 ? 2 : 0} flip={i % 2 === 1} humor="feliz" />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="MILHARES DE EMUS" sub="AVES QUE NÃO VOAM" y={250} /> },
  // 3 pisoteavam e arrebentavam as cercas
  { t: at(31), mood: MOOD, cam: c([0, 1.6, 8.2], [0, 1.6, 7.4], [0, 1.3, 0], [0, 1.3, 0], { fov: 44, blur: 9 }),
    set: (u, t) => { const q = clamp((t - at(35)) / 0.5); return <><Outback cercas={false} /><Cerca z={0.2} quebra={q} />{[0, 1, 2].map((i) => <Emu key={i} i={i} t={t} p={[-2 + i * 1.8 + q * (i - 1) * 0.8, 0, 0.9 + (i % 2) * 0.3]} h={3.0} run={q > 0} humor={q > 0 ? "feliz" : "tedio"} flip={i === 2} />)}{q > 0.1 && <Card p={[0.4, 1.8, 0.8]} t={bum("CRASH!")} h={2.2 * back(q)} shadow={0} />}</>; } },
  // 4 o governo mandou tres militares
  { t: at(38), mood: MOOD, cam: c([0, 1.8, 10.6], [0, 1.8, 9.4], [0, 1.4, 0], [0, 1.4, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback />{[0, 1, 2].map((i) => <Soldado key={i} i={i} t={t} p={[-2.0 + i * 0.9, 0, 0.9 - (i % 2) * 0.3]} expr={i === 1 ? "smile" : "stern"} />)}<Lewis p={[1.0, 0, 1.3]} h={0.85} /><Lewis p={[1.9, 0, 0.7]} h={0.85} flip />{t >= at(46) && [0, 1, 2].map((i) => <Card key={i} p={[0.4 + i * 0.5, i * 0.28, 1.9 - i * 0.02]} t={caixaBalas()} h={0.5} shadow={0.25} />)}</>,
    hud: (u, t) => { const l = t >= at(46) ? "10 MIL BALAS" : t >= at(43) ? "2 METRALHADORAS" : t >= at(41) ? "3 MILITARES" : "O GOVERNO MANDOU"; return <Faixa u={u - 0.05} key={l} texto={l} y={250} />; } },
  // 5 ia ser facil
  { t: at(49), mood: MOOD, cam: c([0.4, 1.7, 8], [0.2, 1.8, 6.6], [0, 1.6, 0], [0, 1.7, 0], { fov: 44, blur: 9 }),
    set: (u, t) => <><Outback /><Soldado i={1} t={t} p={[-0.2, 0, 0.6]} h={3.0} expr="smile" /><Card p={[1.7, 2.6, 0.3]} t={simbolo("lampada")} h={0.95 * back(u / 0.3)} shadow={0} /><Lewis p={[1.2, 0, 1.4]} h={1.0} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="IA SER FÁCIL" cor="#7cd992" y={250} /> },
  // 6 emus se dividem e correm
  { t: at(52), mood: MOOD, cam: c([0, 1.9, 11], [0, 1.9, 10.4], [0, 1.4, -1], [0, 1.4, -1], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback />{Array.from({ length: 9 }).map((_, i) => { const dir = i % 2 ? 1 : -1, sp = 1.2 + (i % 4) * 0.4; return <Emu key={i} i={i} t={t} run p={[dir * (0.2 + u * sp * 1.3), 0, -0.2 - (i % 4) * 1.0]} h={2.9} flip={dir > 0} humor="feliz" />; })}<Soldado i={2} t={t} p={[0, 0, 1.6]} h={2.3} expr="shock" /><Poeira p={[0, 0, 0.4]} t={t} /></>,
    hud: (u) => <Faixa u={u - 0.1} texto="GRUPINHOS PARA TODO LADO" cor="#ff8a65" y={250} /> },
  // 7 emboscada, arma travou
  { t: at(65), mood: MOOD, cam: c([-1, 1.7, 10.2], [0.3, 1.7, 8.8], [0, 1.4, 0], [0.4, 1.4, 0], { fov: 46, blur: 8 }),
    set: (u, t) => { const trav = t >= at(72); return <><Outback /><Soldado i={0} t={t} p={[-2.3, 0, 1.2]} h={2.4} expr={trav ? "shock" : "stern"} flip /><Lewis p={[-1.1, 0, 1.6]} h={0.95} />{Array.from({ length: 9 }).map((_, i) => <Emu key={i} i={i} t={t} p={[0.3 + (i % 3) * 1.4 - (Math.floor(i / 3) % 2) * 0.4, 0, -0.4 - Math.floor(i / 3) * 1.3]} h={2.9 - Math.floor(i / 3) * 0.15} humor={trav ? "feliz" : "tedio"} bico={trav} />)}{trav && <Card p={[-1.1, 2.2, 1.6]} t={bum("CLIC!")} h={1.7 * back((t - at(72)) / 0.25)} shadow={0} roll={Math.sin(t * 30) * 0.04} />}</>; },
    hud: (u, t) => t >= at(70) ? <Faixa u={t - at(70)} texto="MAIS DE MIL EMUS" y={250} /> : <Faixa u={u - 0.1} texto="EMBOSCADA" cor="#ff8a65" y={250} /> },
  // 8 caminhao com metralhadora
  { t: at(75), mood: MOOD, cam: c([-3.5, 1.9, 11], [2.5, 1.9, 11], [0, 1.4, -1], [3, 1.4, -1], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback /><Card p={[-3.2 + u * 1.5, 0.1 + Math.abs(Math.sin(t * 9)) * 0.05, 0.4]} t={caminhao()} h={2.1} shadow={0.35} foot={0.02} /><Card p={[-3.2 + u * 1.5 - 1.4, 1.6, 0.4]} t={lewis()} h={0.7} shadow={0} /><Poeira p={[-3.2 + u * 1.5 - 1.8, 0, 0.4]} t={t} />{[0, 1].map((i) => <Emu key={i} i={i} t={t} run p={[0.5 + u * 3.4 + i * 2.2, 0, -1.4 - i * 0.7]} h={2.9} humor="feliz" flip />)}</>,
    hud: (u) => <Faixa u={u - 0.1} texto="METRALHADORA NO CAMINHÃO" y={250} /> },
  // 9 caminhao nao alcanca, atirador pula
  { t: at(81), mood: MOOD, cam: c([0, 1.9, 10.4], [0, 1.9, 9.8], [0, 1.4, 0], [0, 1.4, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback /><Card p={[0.3 + Math.sin(t * 1.2) * 0.15, 0.1 + Math.abs(Math.sin(t * 11)) * 0.08, 0.4]} t={caminhao()} h={2.2} shadow={0.35} foot={0.02} /><Soldado i={1} t={t} p={[-0.9, 0.35 + Math.abs(Math.sin(t * 9)) * 0.3, 0.5]} h={1.3} expr="shock" /><Poeira p={[-1.6, 0, 0.5]} t={t} /><Emu t={t} run p={[3.2 + u * 1.4, 0, -0.6]} h={3.0} humor="feliz" flip /></>,
    hud: (u, t) => t >= at(91) ? <Faixa u={t - at(91)} texto="PULA TANTO QUE NÃO MIRA" cor="#ff8a65" y={250} /> : <Faixa u={u - 0.1} texto="NÃO ALCANÇAVA" y={250} /> },
  // 10 comandante: tanques de guerra
  { t: at(94), mood: MOOD, cam: c([0, 1.8, 10], [0, 1.9, 8.8], [0, 1.6, 0], [0, 1.7, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback /><Gente i={2} t={t} o={MAJOR} expr="shock" h={2.5} p={[-1.4, 0, 0.9]} flip /><Tanque p={[0.9, 0, 0.2]} /><Emu p={[0.9, 0.72, 0.2]} t={t} h={2.5} humor="pose" oculos /></>,
    hud: () => <Faixa u={0.8} texto="COMANDANTE" sub="“TANQUES DE GUERRA”" y={250} /> },
  // 11 placar
  { t: at(110), mood: MOOD, cam: c([0, 1.9, 9.6], [0, 1.9, 8.8], [0, 1.9, 0], [0, 1.9, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback /><Painted p={[-1.15, 3.1, 0.3]} w={2.1} h={1.1} t={placa("986", { w: 660, h: 340, fundo: "#4d5a38", sub: "EXÉRCITO" })} r={[0, 0.12, -0.03]} /><Painted p={[1.15, 3.1, 0.3]} w={2.1} h={1.1} t={placa("20 MIL", { w: 660, h: 340, fundo: "#85634a", sub: "EMUS" })} r={[0, -0.12, 0.03]} /><Emu p={[0, 0, 1]} t={t} h={2.8} humor="feliz" pesc={1} /></>,
    hud: (u, t) => t >= at(122) ? <Faixa u={t - at(122)} texto="UMAS 20 MIL" y={250} /> : <Faixa u={u - 0.1} texto="MENOS DE MIL" y={250} /> },
  // 12 recompensa e cercas
  { t: at(126), mood: MOOD, cam: c([0, 1.9, 9.6], [0, 1.9, 8.8], [0, 1.6, 0], [0, 1.6, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback cercas={false} /><Cerca z={-0.5} alta /><Gente i={0} t={t} o={FAZ} expr="smile" h={2.5} p={[-1.0, 0, 1.2]} /><Painted p={[1.1, 2.0, 1]} w={1.9} h={0.95} t={placa("RECOMPENSA", { w: 800, h: 400, fundo: "#c8a03a" })} r={[0, -0.1, 0.03]} /></>,
    hud: (u, t) => t >= at(138) ? <Faixa u={t - at(138)} texto="CERCAS MAIS ALTAS" cor="#7cd992" y={250} /> : <Faixa u={u - 0.1} texto="RECOMPENSA A CAÇADORES" cor="#7cd992" y={250} /> },
  // 13 exercito foi embora, emus ficaram
  { t: at(141), mood: TARDE, cam: c([0, 1.8, 10], [0, 1.8, 9], [0, 1.7, 0], [0, 1.7, 0], { fov: 46, blur: 8 }),
    set: (u, t) => <><Outback /><Soldado i={0} t={t} p={[-0.2 - u * 0.55, 0, 0.9]} h={2.4} anda flip expr="stern" /><Soldado i={1} t={t} p={[-1.2 - u * 0.55, 0, 1.3]} h={2.4} anda flip expr="stern" /><Emu p={[0.9, 0, 0.4]} t={t} h={3.2} humor="feliz" /></> },
  // 14 pergunta
  { t: at(148), mood: TARDE, cam: c([0, 1.7, 8.4], [0, 1.8, 7.4], [0, 1.9, 0], [0, 1.9, 0], { fov: 44, blur: 8 }),
    set: (u, t) => <><Outback /><Emu p={[-0.15, 0, 0.4]} t={t} h={3.4} oculos humor="pose" /></>,
    hud: (u) => <><Faixa u={u} texto="VOCÊ APOSTARIA EM QUEM?" sub="RESPONDA NOS COMENTÁRIOS" y={250} /><Seguir u={u} /></> },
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
  look[1] += 0.8;
  const focus = Math.hypot(pos[0] - look[0], pos[1] - look[1], pos[2] - look[2]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Stage pos={pos} look={look} fov={cam.fov} roll={(cam.roll ?? 0) * (1 - 0.4 * k)} mood={s.mood} lens={{ focus, blur: cam.blur ?? 8 }}>
        <group key={i}>{s.set(u, t, d)}</group>
      </Stage>
      {s.hud?.(u, t)}
      <Legenda words={W} t={t} />
    </AbsoluteFill>
  );
};
