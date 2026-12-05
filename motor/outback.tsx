// EP05 - interior australiano denso: ceu, colinas, trigal em camadas, eucaliptos, moinho, cercas, fardos, pedras, poeira.
import React from "react";
import { B, Card, Painted, Sky } from "./stage";
import { Clouds } from "./cenarios";
import { colina, cabana } from "./arte";
import { grassHD, ctex } from "./base/paint";
import { corvoVoo, eucalipto, trigoMaduro, touceira, pedra, fardo, moinho, cerca, corvo, poeira, sacos } from "./emus";
import type { V } from "./stage";
import * as THREE from "three";
import { NOINK } from "./base/ink";

const R = (i: number) => { const x = Math.sin(i * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
const chao = () => ctex("outbackChao", 1024, 1024, (g, r) => {
  g.fillStyle = "#c9a85a"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) { const x = r() * 1024, y = r() * 1024, rr = 80 + r() * 200; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r() < 0.5 ? "rgba(224,196,110,.45)" : "rgba(150,112,60,.35)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.lineCap = "round"; for (let i = 0; i < 2600; i++) { const x = r() * 1024, y = r() * 1024, h = 6 + r() * 14; g.strokeStyle = r() < 0.5 ? "rgba(120,92,40,.5)" : "rgba(238,214,140,.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y - h); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = "rgba(90,66,36,.35)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 2 + r() * 5, 1 + r() * 2, 0, 0, 7); g.fill(); }
});
const trilha = () => ctex("outbackTrilha", 1024, 512, (g, r) => {
  g.fillStyle = "#b98d58"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(236,204,150,.35)" : "rgba(106,72,40,.3)"; g.beginPath(); g.ellipse(r() * 1024, r() * 512, 4 + r() * 16, 1.5 + r() * 4, 0, 0, 7); g.fill(); }
  g.fillStyle = "rgba(92,60,34,.45)"; g.fillRect(0, 150, 1024, 38); g.fillRect(0, 320, 1024, 38);
  for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(140,100,60,.6)"; g.beginPath(); g.ellipse(r() * 1024, r() * 512, 6 + r() * 12, 4 + r() * 6, 0, 0, 7); g.fill(); }
});
/** sprite translucido (poeira, brilho): sem tinta, mistura suave */
export const Nuvem: React.FC<{ p: V; w: number; h: number; t: THREE.Texture; o?: number }> = ({ p, w, h, t, o = 1 }) => <mesh position={p} layers={NOINK} renderOrder={3}><planeGeometry args={[w, h]} /><meshBasicMaterial map={t} transparent opacity={o} depthWrite={false} fog={false} /></mesh>;
export const OUTBACK_MOOD = { sun: [-8, 9, 6] as V, lit: [1.7, 1.38, 1.0] as V, shade: [0.4, 0.3, 0.42] as V, lift: [0.05, 0.035, 0.08] as V, fog: "#e8c8a0", fogNear: 30, fogFar: 330 };

export const Outback: React.FC<{ trigo?: number; cercas?: boolean; estrada?: boolean; fazenda?: boolean; corvos?: boolean; densidade?: number }> = ({ trigo = 1, cercas = true, estrada = true, fazenda = true, corvos = true, densidade = 1 }) => (
  <>
    <Sky stops={["#fff0cf", "#f5c898", "#5f98dc"]} /><Clouds />
    {[0, 1, 2, 3, 4].map((i) => <Card key={"c" + i} p={[-80 + i * 40, 0, -92 - (i % 2) * 8]} t={colina(i % 3)} h={8 + R(i) * 3} flip={i % 2 === 0} shadow={0} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <Card key={"d" + i} p={[-60 + i * 26, 0, -56 - (i % 2) * 6]} t={colina((i + 1) % 3)} h={4.5 + R(i + 9) * 2.5} flip={i % 2 === 1} shadow={0} />)}
    <B p={[0, -0.3, -20]} s={[240, 0.5, 120]} map={chao()} rep={[26, 14]} c="#ffffff" cast={false} />
    <B p={[0, -0.25, -3]} s={[240, 0.5, 14]} map={grassHD()} rep={[40, 3]} c="#d8b04c" cast={false} />
    {estrada && <B p={[0, -0.2, 2.2]} s={[240, 0.5, 3.6]} map={trilha()} rep={[24, 1]} c="#ffffff" cast={false} />}
    {/* trigal em camadas */}
    {trigo > 0 && Array.from({ length: Math.round(90 * trigo * densidade) }).map((_, i) => { const row = i % 5, x = -24 + (i / 5 | 0) * (46 / (18 * trigo * densidade)) + R(i) * 1.1 - 0.5; return <Card key={"w" + i} p={[x, 0, -1.2 - row * 1.3 - R(i + 4) * 0.7]} t={trigoMaduro(i % 3)} h={1.5 + R(i + 5) * 0.55 + row * 0.04} flip={i % 2 === 0} shadow={0.12} />; })}
    {Array.from({ length: Math.round(34 * densidade) }).map((_, i) => <Card key={"t" + i} p={[-18 + i * 1.1 + R(i + 40) * 0.8, 0, 3.0 + R(i + 7) * 1.8]} t={touceira(i % 3)} h={0.3 + R(i + 11) * 0.38} flip={i % 2 === 0} shadow={0.05} />)}
    {Array.from({ length: Math.round(12 * densidade) }).map((_, i) => <Card key={"p" + i} p={[-16 + i * 2.8 + R(i + 60) * 1.4, 0, 3.2 + R(i + 6) * 3]} t={pedra(i % 3)} h={0.22 + R(i + 22) * 0.34} flip={i % 2 === 1} shadow={0.25} />)}
    {cercas && <Card p={[0, 0, -0.5]} t={cerca()} h={1.2} shadow={0.1} />}
    {cercas && [-10, -5.5, 5.5, 10].map((x, i) => <Card key={"cc" + i} p={[x, 0, -0.55]} t={cerca()} h={1.2} shadow={0.1} flip={i % 2 === 1} />)}
    {/* eucaliptos em varias profundidades */}
    {[[-14, -12, 5.8], [-8.5, -16, 6.6], [-3, -22, 7.4], [4, -14, 6.2], [9.5, -19, 7], [15, -12, 5.6], [-20, -17, 6.4], [21, -20, 7.2]].map(([x, z, h], i) => <Card key={"e" + i} p={[x, 0, z]} t={eucalipto(i % 3)} h={h} flip={i % 2 === 1} shadow={0.22} />)}
    <Card p={[-3.9, 0, -4.2]} t={eucalipto(1)} h={10.5} shadow={0.25} />
    <Card p={[4.4, 0, -6.2]} t={eucalipto(2)} h={11.5} flip shadow={0.25} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Nuvem key={"b" + i} p={[-9 + i * 3.2 + R(i) * 1.6, 8 + R(i + 3) * 3.4, -30]} w={3} h={1.5} t={corvoVoo((i % 2) as 0 | 1)} />)}
    {fazenda && <><Card p={[12.5, 0, -8.5]} t={moinho()} h={6.4} shadow={0.25} /><Card p={[-9.5, 0, -9]} t={cabana(0)} h={3.8} shadow={0.35} /><Card p={[-6.8, 0, -8.4]} t={fardo()} h={0.9} shadow={0.25} /><Card p={[-12.4, 0, -8]} t={fardo()} h={1.0} flip shadow={0.25} /></>}
    {corvos && [0, 1, 2].map((i) => <Card key={"v" + i} p={[-7 + i * 4.5, 0.35 + (i % 2) * 0.1, 1.9 + i * 0.3]} t={corvo(0)} h={0.32} flip={i % 2 === 0} shadow={0.1} />)}
  </>
);
