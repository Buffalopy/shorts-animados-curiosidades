// Elenco compartilhado entre episodios: pessoas vivas, ratos vivos, chuva de objetos, humores de luz e funcoes de tempo.
import React from "react";
import * as THREE from "three";
import { Card, Painted, Mood, V } from "./stage";
import { gente, rato, RatoOpts, gato, GatoOpts } from "./arte";
import { cedula } from "./arte";
import type { Expr, Outfit, FrontOpts } from "./base/toon";

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const back = (x: number) => { x = clamp(x); return x <= 0 ? 0.001 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; };
export const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const R = (i: number) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
export const TARDE: Mood = { sun: [-9, 5, 5], lit: [1.6, 1.0, 0.6], shade: [0.3, 0.22, 0.46], lift: [0.05, 0.03, 0.1], fog: "#e89a7c", fogNear: 14, fogFar: 90 };
export const FRIO: Mood = { sun: [6, 8, 6], lit: [1.1, 1.05, 1.15], shade: [0.3, 0.28, 0.5], lift: [0.03, 0.03, 0.09], fog: "#8890b8", fogNear: 40, fogFar: 200 };
export const ESGOTO: Mood = { sun: [2, 9, 5], lit: [0.95, 1.05, 0.95], shade: [0.14, 0.2, 0.24], lift: [0.015, 0.04, 0.05], fog: "#1d3a38", fogNear: 12, fogFar: 52 };

type PO = FrontOpts & { p: V; o: Outfit; h?: number; t: number; i?: number; pulo?: number; anda?: boolean; flip?: boolean };
/** pessoa viva: pisca, respira, balanca, anda ou pula */
export const Gente: React.FC<PO> = ({ p, o, h = 2.4, t, i = 0, pulo = 0, anda, flip, ...f }) => {
  const blink = (t + i * 0.83) % 2.9 < 0.11;
  const phase = anda ? Math.floor(((t * 1.5 + i * 0.3) % 1) * 12) / 12 : 0;
  const jump = Math.abs(Math.sin(t * 5.4 + i * 1.9)) * pulo;
  const wave = f.wave !== undefined ? Math.round(Math.sin(t * 9 + i) * 3) / 3 : undefined;
  const roll = Math.sin(t * 2.1 + i * 2) * 0.018;
  return <Card p={[p[0], p[1] + jump, p[2]]} roll={roll} flip={flip} h={h * (1 + 0.008 * Math.sin(t * 3.3 + i))} shadow={0.34}
    t={gente(o, { seed: (i % 6) + 1, ...f, wave, blink, ...(anda ? { mode: "stroll" as const, phase } : {}) })} />;
};
type RP = { p: V; t: number; h?: number; i?: number; acena?: boolean; danca?: boolean; pulo?: number; flip?: boolean; roll?: number } & RatoOpts;
/** rato vivo: pisca, balanca, acena ou dança */
export const Rato: React.FC<RP> = ({ p, t, h = 1.3, i = 0, acena, danca, pulo = 0, flip, roll = 0, humor = "tedio", rabo = true, festa, maleta }) => {
  const pisca = (t + i * 0.71) % 2.8 < 0.11;
  const braco: 0 | 1 | 2 = acena ? (Math.floor(t * 3 + i) % 2 ? 1 : 2) : danca ? (Math.floor(t * 4 + i) % 2 ? 2 : 0) : 0;
  const jump = Math.abs(Math.sin(t * (danca ? 7 : 5.6) + i * 2.1)) * (danca ? Math.max(pulo, 0.18) : pulo);
  const fl = danca ? Math.floor(t * 2 + i) % 2 === 1 : flip;
  return <Card p={[p[0], p[1] + jump, p[2]]} t={rato({ rabo, humor, pisca, braco, festa, maleta })} h={h * (1 + 0.012 * Math.sin(t * 2.8 + i))} flip={fl} roll={roll + Math.sin(t * (danca ? 6 : 2.4) + i) * (danca ? 0.09 : 0.02)} shadow={0.45} foot={0.03} />;
};
/** objetos pintados caindo (cedulas, moedas, rabos, confetes) */
export const Chuva: React.FC<{ t: number; n: number; area: V; y?: number; base?: V; w?: number; tex?: THREE.Texture; vel?: number }> = ({ t, n, area, y = 7, base = [0, 0, 0], w = 0.3, tex, vel = 1 }) => {
  const tx = tex ?? cedula();
  const im = tx.image as HTMLCanvasElement, asp = im.height / im.width;
  return <>{Array.from({ length: n }).map((_, i) => { const fall = (R(i) * y + t * vel * (1.2 + R(i + 3))) % y;
    return <Painted key={i} p={[base[0] + (R(i + 1) - 0.5) * area[0] + Math.sin(t * 2 + i) * 0.18, base[1] + y - fall, base[2] + (R(i + 2) - 0.5) * area[2]]} r={[Math.sin(t * 3 + i) * 0.6, Math.sin(t + i) * 0.8, t * (R(i) - 0.5) * 3 + i]} w={w} h={w * asp} t={tx} />; })}</>;
};

type GP = { p: V; t: number; h?: number; i?: number; acena?: boolean; pulo?: number; flip?: boolean; roll?: number } & GatoOpts;
/** gato vivo: pisca, respira, balanca */
export const Gato: React.FC<GP> = ({ p, t, h = 1.5, i = 0, acena, pulo = 0, flip, roll = 0, humor = "tedio", arnes, braco = 0, pelo }) => {
  const pisca = (t + i * 0.77) % 3.1 < 0.11;
  const b: 0 | 1 | 2 = acena ? (Math.floor(t * 3 + i) % 2 ? 1 : 2) : braco;
  const jump = Math.abs(Math.sin(t * 5.2 + i * 2.3)) * pulo;
  return <Card p={[p[0], p[1] + jump, p[2]]} t={gato({ humor, pisca, braco: b, arnes, pelo: pelo ?? i % 3 })} h={h * (1 + 0.012 * Math.sin(t * 2.6 + i))} flip={flip} roll={roll + Math.sin(t * 2.2 + i) * 0.02} shadow={0.45} foot={0.03} />;
};

import { ave, AveOpts } from "./arte";
type AP = { p: V; t: number; h?: number; i?: number; flip?: boolean; roll?: number } & AveOpts;
/** passaro vivo */
export const Ave: React.FC<AP> = ({ p, t, h = 1.5, i = 0, flip, roll = 0, humor = "feliz", mergulho, peixe, chave }) => {
  const pisca = (t + i * 0.9) % 2.7 < 0.11;
  return <Card p={[p[0], p[1] + Math.abs(Math.sin(t * 3.4 + i)) * 0.04, p[2]]} t={ave({ humor, pisca, mergulho, peixe, chave })} h={h * (1 + 0.012 * Math.sin(t * 2.9 + i))} flip={flip} roll={roll + Math.sin(t * 2 + i) * 0.03} shadow={0.4} foot={0.03} />;
};
