import React from "react";
import * as THREE from "three";
import { B, C, S, Card, Painted, Sky, mat, V, art } from "./stage";
import { cartaz, placa, arvore, moita, palmeira, cabana, arroz, montanha, casa, trem, colina, bananeira } from "./arte";
import { brick, cobbleHD, facadeHD, grassHD, planksHD, roofHD, stoneHD, cloudHD, ctex } from "./base/paint";

export const NOITE = { sun: [-8, 5, 6] as V, lit: [0.62, 0.58, 0.92] as V, shade: [0.1, 0.09, 0.27] as V, lift: [0.02, 0.025, 0.1] as V, fog: "#34306a", fogNear: 10, fogFar: 60 };
export const R = (i: number) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
export const Clouds: React.FC = () => <>{[[-38, 34, -120, 40], [22, 52, -130, 52], [55, 22, -110, 30], [-10, 70, -140, 44]].map(([x, y, z, w], i) => <mesh key={i} position={[x, y, z]} layers={3}><planeGeometry args={[w, w / 2]} /><meshBasicMaterial map={cloudHD(i + 2)} transparent depthWrite={false} fog={false} /></mesh>)}</>;

// ---------------- RUA ----------------
export type PalPredio = { walls: string[]; shutters: string[]; signs: string[]; roofs?: string[] };
export const Predio: React.FC<{ x: number; z: number; w: number; h: number; i: number; ry?: number; noite?: boolean; pal?: PalPredio }> = ({ x, z, w, h, i, ry = 0, noite, pal }) => {
  const wall = (pal?.walls ?? ["#e8a15c", "#f1dca6", "#c9604a", "#8fbcae", "#e6c06a", "#b8735e"])[i % (pal?.walls.length ?? 6)];
  const fac = facadeHD("p" + i + w + h + wall, w, h, { wall, shutter: (pal?.shutters ?? ["#2f6f6a", "#7a3b30", "#37547f"])[i % (pal?.shutters.length ?? 3)], door: false, brick: !pal && i % 6 === 5 });
  const andares = Math.floor((h - 3.2) / 1.9), cols = Math.max(2, Math.floor(w / 1.5));
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]}>
      <B p={[0, h / 2, -1.5]} s={[w, h, 3]} map={fac} />
      <B p={[0, 0.35, 0.04]} s={[w + 0.1, 0.7, 0.14]} map={stoneHD()} rep={[w / 3, 0.25]} />
      <B p={[0, 3.05, 0.12]} s={[w + 0.25, 0.22, 0.34]} c="#f6ead0" />
      <B p={[0, h + 0.08, -0.05]} s={[w + 0.4, 0.3, 0.55]} c="#f6ead0" /><B p={[0, h - 0.18, 0.08]} s={[w + 0.2, 0.14, 0.3]} c="#c9a878" />
      <B p={[0, h + 0.55, -0.75]} s={[w + 0.15, 0.12, 1.9]} r={[0.55, 0, 0]} map={roofHD(pal?.roofs ? pal.roofs[i % pal.roofs.length] : i % 2 ? "#b8452f" : "#6f5f78")} rep={[w / 2, 1]} />
      <B p={[w * 0.28, h + 1.25, -1.5]} s={[0.45, 1.1, 0.45]} map={brick()} /><B p={[w * 0.28, h + 1.85, -1.5]} s={[0.6, 0.14, 0.6]} c="#5a4a50" />
      {Array.from({ length: andares }).map((_, a) => Array.from({ length: cols }).map((__, k) => { const X = (k - (cols - 1) / 2) * (w / cols), Y = 4.1 + a * 1.9; return (
        <group key={`${a}.${k}`} position={[X, Y, 0.02]}>
          <B p={[0, 0, 0]} s={[0.86, 1.18, 0.1]} c="#fbf0d8" /><B p={[0, 0, 0.05]} s={[0.66, 0.98, 0.06]} c={(a + k + i) % 5 === 0 ? "#ffd98a" : "#5e9cc4"} /><B p={[0, 0, 0.1]} s={[0.05, 0.98, 0.03]} c="#fbf0d8" /><B p={[0, 0.12, 0.1]} s={[0.66, 0.05, 0.03]} c="#fbf0d8" />{noite && (a * 3 + k + i) % 3 !== 0 && <mesh position={[0, 0, 0.09]}><planeGeometry args={[0.62, 0.94]} /><meshBasicMaterial color={[2.2, 1.35, 0.5] as never} /></mesh>}
          <B p={[0, -0.66, 0.14]} s={[1.02, 0.12, 0.28]} c="#e9d6b2" /><B p={[0, 0.68, 0.08]} s={[0.98, 0.16, 0.18]} c="#e9d6b2" />
          {[-0.58, 0.58].map((sx) => <B key={sx} p={[sx, 0, 0.05]} s={[0.24, 1.12, 0.07]} c={["#2f7d6d", "#8a3f33", "#3d5f90"][i % 3]} />)}
          {(a + k + i) % 3 === 0 && <><B p={[0, -0.55, 0.28]} s={[0.8, 0.2, 0.22]} c="#a5542f" />{[-0.28, -0.08, 0.12, 0.3].map((fx, j) => <S key={fx} p={[fx, -0.4, 0.3]} rad={0.13} c={j % 2 ? "#e0483f" : "#3f9a46"} detail={1} />)}</>}
        </group>); }))}
      {/* loja */}
      <B p={[-w * 0.22, 1.15, 0.06]} s={[1.05, 2.3, 0.14]} c="#5b3324" /><B p={[-w * 0.22, 1.5, 0.14]} s={[0.7, 1.1, 0.06]} c="#8cc6d8" /><S p={[-w * 0.22 + 0.34, 1.05, 0.2]} rad={0.07} c="#f2c14e" />
      <B p={[w * 0.2, 1.55, 0.06]} s={[w * 0.42, 1.7, 0.12]} c="#f6ead0" /><B p={[w * 0.2, 1.55, 0.12]} s={[w * 0.38, 1.5, 0.08]} c="#ffd47f" />
      {Array.from({ length: 7 }).map((_, k) => <B key={k} p={[w * 0.2 + (k - 3) * w * 0.064, 2.62, 0.55]} s={[w * 0.064, 0.07, 1.05]} r={[0.38, 0, 0]} c={k % 2 ? "#fff1d8" : ["#d2433a", "#2f8a6c", "#3d6ab0"][i % 3]} />)}
      <Painted p={[0, 3.55, 0.12]} w={w * 0.8} h={w * 0.8 * 0.18} t={placa((pal?.signs ?? ["PADARIA", "ALFAIATE", "CAFÉ PAULISTA", "FARMÁCIA", "ARMAZÉM", "BARBEARIA"])[i % (pal?.signs.length ?? 6)], { w: 1024, h: 184, fundo: ["#7d2f2a", "#1f5560", "#4a3270"][i % 3] })} />
    </group>
  );
};
export const Poste: React.FC<{ p: V }> = ({ p }) => <group position={p}><C p={[0, 0.25, 0]} rt={0.16} rb={0.24} h={0.5} c="#2f3a46" /><C p={[0, 1.9, 0]} rt={0.06} rb={0.09} h={3.4} c="#34434f" /><C p={[0, 3.62, 0]} rt={0.24} rb={0.15} h={0.46} seg={6} c="#ffe39a" /><C p={[0, 3.96, 0]} rt={0.02} rb={0.34} h={0.24} seg={6} c="#26323d" /><S p={[0, 4.14, 0]} rad={0.07} c="#26323d" /></group>;
export const Rua: React.FC<{ noite?: boolean }> = ({ noite }) => (
  <>
    <Sky stops={noite ? ["#7a4f8a", "#2f2c6e", "#0e1238"] : ["#d7ecfb", "#8cc3f0", "#2f73c9"]} />{!noite && <Clouds />}
    <B p={[0, -0.25, -2]} s={[60, 0.5, 40]} map={cobbleHD()} rep={[14, 9]} cast={false} />
    <B p={[0, 0.08, -4.4]} s={[60, 0.16, 2.4]} map={stoneHD("calc")} rep={[20, 0.8]} /><B p={[0, 0.1, -3.15]} s={[60, 0.22, 0.2]} c="#e8dcc4" />
    {[-15.4, -10.6, -6, -1.6, 3.1, 7.8, 12.6].map((x, i) => <Predio key={x} x={x} z={-5.6 - (i % 2) * 0.45} w={4.35} h={[7.2, 8.8, 6.6, 9.4, 7.6, 8.2, 7][i]} i={i} noite={noite} />)}
    {[-1, 1].map((sd) => [0, 1].map((k) => <Predio key={`${sd}${k}`} x={sd * 9.6} z={-1 + k * 4.4} w={4.3} h={7 + k * 2} i={(sd > 0 ? 2 : 4) + k} ry={-sd * Math.PI / 2} noite={noite} />))}
    <Poste p={[-3.7, 0, -3.4]} /><Poste p={[3.9, 0, -3.4]} />
    {[0, 1].map((row) => Array.from({ length: 22 }).map((_, i) => { const x = -6 + i * 0.57, y = 5.5 + row * 1.3 - 0.9 * Math.sin((i / 21) * Math.PI); return <mesh key={`${row}.${i}`} position={[x, y, -3.2 - row]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.2, 0.42, 3]} /><meshBasicMaterial color={["#e5483d", "#f4c431", "#2e9d6a", "#3f78c4"][(i + row) % 4]} /></mesh>; }))}
    {[-2.55, 2.75].map((x, i) => <group key={x} position={[x, 0, -3.5]}><B p={[0, 1.35, 0]} s={[1.25, 1.75, 0.1]} c="#6d4128" /><Painted p={[0, 1.35, 0.07]} w={1.1} h={1.55} t={cartaz(i)} />{[-0.45, 0.45].map((l) => <B key={l} p={[l, 0.3, 0]} s={[0.1, 0.65, 0.1]} c="#6d4128" />)}</group>)}
    {[[-4.6, -2.2], [4.7, -1.6]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><C p={[0, 0.45, 0]} rt={0.4} rb={0.34} h={0.9} map={planksHD()} rep={[1, 0.4]} />{[0.18, 0.72].map((y) => <C key={y} p={[0, y, 0]} rt={0.42} h={0.07} c="#3d3640" />)}</group>)}
  </>
);

// ---------------- ZOO ----------------
export const Arvore: React.FC<{ p: V; s: number; i: number }> = ({ p, s, i }) => <Card p={p} t={arvore(i % 3)} h={5.2 * s} flip={i % 2 === 1} shadow={0.3} foot={0.03} />;
export const Moita: React.FC<{ p: V; w: number; i: number }> = ({ p, w, i }) => <Card p={p} t={moita(i % 3)} h={w * 0.55} flip={i % 2 === 0} shadow={0.4} foot={0.1} />;
export const Zoo: React.FC<{ semPortal?: boolean }> = ({ semPortal }) => {
  const flor = (j: number) => ["#ff5d73", "#ffd23f", "#ffffff", "#a36bd6"][j % 4];
  return (
    <>
      <Sky stops={["#e2f3fb", "#93cdf4", "#2f7bd2"]} /><Clouds />
      <B p={[0, -0.25, -8]} s={[70, 0.5, 50]} map={grassHD()} rep={[16, 12]} cast={false} />
      <B p={[0, 0.01, 0]} s={[5.6, 0.04, 22]} map={ctex("terra", 512, 512, (g, r) => { g.fillStyle = "#e0b878"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1400; i++) { g.fillStyle = r() > 0.5 ? "rgba(255,236,190,.35)" : "rgba(130,86,48,.28)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 2 + r() * 9, 1 + r() * 5, r() * 3, 0, 7); g.fill(); } })} rep={[1.5, 5]} cast={false} />
      {[-2.95, 2.95].map((x) => Array.from({ length: 26 }).map((_, i) => <S key={`${x}${i}`} p={[x + (R(i + x) - 0.5) * 0.2, 0.07, 6 - i * 0.55]} rad={0.14 + R(i) * 0.09} sc={[1, 0.6, 1]} c={i % 2 ? "#b9b2ac" : "#d6cec2"} detail={1} />))}
      {!semPortal && <group>
      {[-3.6, 3.6].map((x) => <group key={x} position={[x, 0, -3.6]}><B p={[0, 1.75, 0]} s={[0.95, 3.5, 0.95]} map={stoneHD("pilar")} rep={[0.4, 1.4]} /><B p={[0, 3.62, 0]} s={[1.2, 0.26, 1.2]} c="#efe3c8" /><B p={[0, 0.15, 0]} s={[1.2, 0.3, 1.2]} c="#cbbda4" /><S p={[0, 4.02, 0]} rad={0.32} c="#e0aa4f" /></group>)}
      <mesh position={[0, 3.55, -3.6]} castShadow material={undefined}><torusGeometry args={[3.55, 0.11, 8, 48, Math.PI]} /><meshLambertMaterial color="#2f3d48" /></mesh>
      <B p={[0, 5.35, -3.4]} s={[4.9, 1.35, 0.18]} c="#3b241c" /><Painted p={[0, 5.35, -3.29]} w={4.8} h={1.28} t={placa("ZOOLÓGICO", { w: 1024, h: 272, fundo: "#2c6a4a", sub: "DE SÃO PAULO" })} />
      </group>}
      {[-1, 1].map((sd) => <group key={sd}>{Array.from({ length: 24 }).map((_, i) => { const x = sd * (4.2 + i * 0.36); return <group key={i}><C p={[x, 0.85, -3.7]} rt={0.035} h={1.7} seg={8} c="#2f4650" /><S p={[x, 1.76, -3.7]} rad={0.075} c="#e0aa4f" detail={1} /></group>; })}{[0.35, 1.4].map((y) => <B key={y} p={[sd * 8.4, y, -3.7]} s={[8.6, 0.08, 0.08]} c="#2f4650" />)}</group>)}
      {[-12, -8.6, -5.6, -2.4, 1.8, 5.2, 8.4, 12].map((x, i) => <Arvore key={x} p={[x, 0, -8 - (i % 3) * 2.8]} s={1 + R(i) * 0.45} i={i} />)}
      <Arvore p={[-6.4, 0, -1.8]} s={1.15} i={9} /><Arvore p={[6.9, 0, -2.4]} s={1.05} i={11} />
      {Array.from({ length: 13 }).map((_, i) => <Card key={"h" + i} p={[-27 + i * 4.5, -0.4, -23 - (i % 3) * 2.5]} t={arvore((i + 1) % 3)} h={6 + R(i) * 2.5} flip={i % 2 === 0} shadow={0} />)}
      {Array.from({ length: 16 }).map((_, i) => <Moita key={"hm" + i} p={[-24 + i * 3.2, 0, -17 - (i % 2) * 2]} w={4.2 + R(i) * 1.5} i={i} />)}
      {[[-4.6, -1.2], [4.7, -0.6], [-6, -3.2], [6.2, -3], [-4.2, 2.4], [4.4, 2.8], [-8.4, -4.4], [8.6, -4.6]].map(([x, z], i) => <Moita key={i} p={[x, 0, z]} w={2.1} i={i} />)}
      {Array.from({ length: 220 }).map((_, i) => { const sd = i % 2 ? 1 : -1, x = sd * (3.3 + R(i) * 7), z = -3 + R(i + 1) * 10; return <mesh key={i} position={[x, 0.12, z]} rotation={[0, R(i + 2) * 3, (R(i + 3) - 0.5) * 0.5]}><coneGeometry args={[0.05, 0.3, 4]} /><meshLambertMaterial color={i % 3 ? "#4f9e3c" : "#86c94f"} /></mesh>; })}
    </>
  );
};

// ---------------- REDACAO ----------------
export const Redacao: React.FC = () => {
  const parede = ctex("papel", 512, 512, (g, r) => { g.fillStyle = "#3f8076"; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 64) { g.fillStyle = "#4c9084"; g.fillRect(x, 0, 30, 512); g.fillStyle = "#e0c27a55"; g.fillRect(x + 44, 0, 3, 512); } for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(20,40,45,.08)"; g.beginPath(); g.arc(r() * 512, r() * 512, 5 + r() * 30, 0, 7); g.fill(); } });
  const jornal = ctex("jornal", 512, 640, (g, r) => { g.fillStyle = "#efe6cc"; g.fillRect(0, 0, 512, 640); g.fillStyle = "#241726"; g.textAlign = "center"; g.font = "900 62px Georgia, serif"; g.fillText("O DIÁRIO", 256, 80); g.fillRect(30, 100, 452, 6); g.font = "900 44px Georgia, serif"; g.fillText("ELEIÇÕES 1959", 256, 165); for (let c = 0; c < 3; c++) for (let y = 200; y < 610; y += 16) g.fillRect(34 + c * 154, y, 100 + r() * 38, 6); g.fillStyle = "#8d8474"; g.fillRect(190, 250, 135, 150); });
  const relogio = ctex("relogio", 256, 256, (g) => { g.fillStyle = "#241726"; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill(); g.fillStyle = "#c0443a"; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.fill(); g.fillStyle = "#fff6e0"; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.fill(); g.strokeStyle = "#241726"; g.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(128 + Math.cos(a) * 78, 128 + Math.sin(a) * 78); g.lineTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90); g.stroke(); } g.lineWidth = 10; g.beginPath(); g.moveTo(128, 60); g.lineTo(128, 128); g.lineTo(172, 150); g.stroke(); });
  return (
    <>
      <Sky stops={["#3f8076", "#3f8076", "#3f8076"]} />
      <B p={[0, -0.25, 0]} s={[24, 0.5, 20]} map={planksHD()} rep={[5, 4]} cast={false} />
      <B p={[0, 5, -3.9]} s={[24, 10, 0.3]} map={parede} rep={[6, 2.5]} cast={false} />
      <B p={[0, 0.75, -3.68]} s={[24, 1.5, 0.14]} c="#8a4f2f" />{Array.from({ length: 16 }).map((_, i) => <B key={i} p={[-11.2 + i * 1.5, 0.75, -3.58]} s={[1.15, 1.05, 0.08]} c="#9c5e38" />)}<B p={[0, 1.56, -3.58]} s={[24, 0.14, 0.24]} c="#c9884f" />
      {/* janela com persiana */}
      <group position={[-2.9, 4.1, -3.7]}><B p={[0, 0, 0]} s={[2.5, 3, 0.18]} c="#f0dfba" /><Painted p={[0, 0, 0.12]} w={2.15} h={2.65} t={ctex("vista", 256, 320, (g, r) => { const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, "#7fc4ff"); gr.addColorStop(1, "#ffe9c0"); g.fillStyle = gr; g.fillRect(0, 0, 256, 320); for (let x = 0; x < 256; x += 40) { const h = 70 + r() * 110; g.fillStyle = ["#7e8fb8", "#99799a", "#6f86a8"][x % 3]; g.fillRect(x, 320 - h, 36, h); g.fillStyle = "#ffe7a0"; for (let y = 330 - h; y < 310; y += 22) { g.fillRect(x + 7, y, 8, 11); g.fillRect(x + 22, y, 8, 11); } } })} glow={1.25} />
        {Array.from({ length: 9 }).map((_, i) => <B key={i} p={[0, 1.25 - i * 0.13, 0.22]} s={[2.2, 0.065, 0.08]} c="#e9c98c" />)}<B p={[0, 0, 0.2]} s={[0.09, 2.7, 0.08]} c="#f0dfba" /><B p={[0, -1.58, 0.28]} s={[2.75, 0.18, 0.5]} c="#c9884f" /></group>
      <Painted p={[-0.25, 4.85, -3.65]} w={2.4} h={0.7} t={placa("REDAÇÃO", { w: 1024, h: 296, fundo: "#27323f" })} />
      <Painted p={[1.75, 4.15, -3.66]} w={0.95} h={0.95} t={relogio} />
      <B p={[2.55, 2.75, -3.66]} s={[2.5, 1.9, 0.12]} c="#8a5530" /><B p={[2.55, 2.75, -3.58]} s={[2.28, 1.68, 0.06]} c="#d59a5c" />{[[1.85, 3.05, 0.1], [2.7, 2.95, -0.08], [3.35, 2.6, 0.14], [2.1, 2.35, -0.12]].map(([x, y, a], i) => <group key={i}><Painted p={[x, y, -3.5 + i * 0.005]} w={0.62} h={0.76} t={jornal} r={[0, 0, a]} /><S p={[x, y + 0.32, -3.45]} rad={0.05} c="#e0483f" detail={1} /></group>)}
      {/* estante e arquivo */}
      <group position={[4.9, 0, -2.9]}><B p={[0, 1.4, 0]} s={[1.5, 2.8, 0.9]} c="#4f6f78" />{[0.5, 1.35, 2.2].map((y) => <group key={y}><B p={[0, y, 0.48]} s={[1.3, 0.72, 0.06]} c="#688d95" /><B p={[0, y + 0.12, 0.54]} s={[0.4, 0.09, 0.07]} c="#e8d9a8" /></group>)}{[0, 1, 2].map((i) => <B key={i} p={[0.1 * i - 0.1, 2.9 + i * 0.13, 0]} s={[0.95, 0.12, 0.65]} c={["#c0443a", "#e8c45a", "#35688f"][i]} />)}</group>
      <group position={[-5, 0, -2.8]}><B p={[0, 1.6, 0]} s={[1.5, 3.2, 0.7]} c="#6d4128" />{[0.55, 1.45, 2.35].map((y, s) => <group key={y}><B p={[0, y - 0.38, 0.25]} s={[1.45, 0.08, 0.5]} c="#c9884f" />{Array.from({ length: 8 }).map((_, k) => <B key={k} p={[-0.56 + k * 0.16, y - 0.05, 0.36]} s={[0.12, 0.45 + R(k + s * 9) * 0.18, 0.25]} r={[0, 0, k === 7 ? 0.25 : 0]} c={["#c0443a", "#e8c45a", "#35688f", "#4f9a6a", "#8a5a9c"][(k + s) % 5]} />)}</group>)}</group>
      {/* luminaria pendente */}
      <C p={[1.45, 7.05, -1.2]} rt={0.025} h={2.6} c="#241a1c" /><C p={[1.45, 5.67, -1.2]} rt={0.12} rb={0.65} h={0.45} c="#2f7d6d" /><mesh position={[1.45, 5.41, -1.2]}><sphereGeometry args={[0.2, 20, 12]} /><meshBasicMaterial color={[4, 3, 1.5] as never} /></mesh>
      {/* mesa */}
      <group position={[0, 0, 0.35]}>
        <B p={[0, 1.18, 0]} s={[3.7, 0.15, 1.35]} map={planksHD()} rep={[1, 0.35]} /><B p={[0, 1.06, 0.55]} s={[3.5, 0.12, 0.12]} c="#6d3d24" />
        {[-1.35, 1.35].map((x) => <group key={x}><B p={[x, 0.56, 0]} s={[0.85, 1.1, 1.15]} c="#8a4f2f" />{[0.35, 0.78].map((y) => <group key={y}><B p={[x, y, 0.6]} s={[0.68, 0.34, 0.05]} c="#a5663c" /><S p={[x, y, 0.66]} rad={0.05} c="#f2c14e" /></group>)}</group>)}
        <group position={[0.85, 1.27, 0.05]}><B p={[0, 0.12, 0]} s={[0.85, 0.24, 0.55]} c="#27323f" /><B p={[0, 0.3, -0.12]} s={[0.75, 0.16, 0.25]} c="#34465a" /><C p={[0, 0.44, -0.16]} rt={0.07} h={0.95} r={[0, 0, Math.PI / 2]} c="#16191f" /><Painted p={[0, 0.72, -0.18]} w={0.45} h={0.55} t={jornal} />{Array.from({ length: 21 }).map((_, k) => <C key={k} p={[-0.3 + (k % 7) * 0.1, 0.27 - Math.floor(k / 7) * 0.03, 0.04 + Math.floor(k / 7) * 0.1]} rt={0.032} h={0.03} seg={8} c="#f3ead2" />)}</group>
        {Array.from({ length: 9 }).map((_, i) => <B key={i} p={[-1.15 + (R(i) - 0.5) * 0.09, 1.29 + i * 0.045, 0]} s={[0.72, 0.035, 0.56]} r={[0, (R(i + 3) - 0.5) * 0.35, 0]} c={i % 3 ? "#fbf3da" : "#e6d6b0"} />)}
        <C p={[-0.45, 1.38, 0.35]} rt={0.11} rb={0.09} h={0.24} c="#e0483f" /><mesh position={[-0.32, 1.38, 0.35]} material={undefined}><torusGeometry args={[0.07, 0.022, 8, 20]} /><meshLambertMaterial color="#e0483f" /></mesh>
      </group>
    </>
  );
};


// ---------------- interiores e cenas extras ----------------
const parede = (key: string, a: string, b: string, tipo: "listra" | "azulejo" | "painel") => ctex("par" + key, 512, 512, (g, r) => {
  g.fillStyle = a; g.fillRect(0, 0, 512, 512);
  if (tipo === "listra") for (let x = 0; x < 512; x += 64) { g.fillStyle = b; g.fillRect(x, 0, 30, 512); g.fillStyle = "#ffe0a044"; g.fillRect(x + 44, 0, 3, 512); }
  if (tipo === "azulejo") for (let y = 0, row = 0; y < 512; y += 64, row++) for (let x = -(row % 2) * 64; x < 512; x += 128) { g.fillStyle = r() > 0.5 ? b : a; g.fillRect(x + 3, y + 3, 122, 58); g.fillStyle = "#ffffff30"; g.fillRect(x + 8, y + 8, 100, 6); }
  if (tipo === "painel") for (let x = 0; x < 512; x += 128) { g.fillStyle = b; g.fillRect(x + 14, 30, 100, 452); g.strokeStyle = "#00000044"; g.lineWidth = 5; g.strokeRect(x + 26, 44, 76, 424); }
  for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(30,20,40,.06)"; g.beginPath(); g.arc(r() * 512, r() * 512, 6 + r() * 34, 0, 7); g.fill(); }
});
const xadrez = (a: string, b: string) => ctex("xad" + a + b, 512, 512, (g, r) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } for (let i = 0; i < 500; i++) { g.fillStyle = "rgba(60,40,40,.08)"; g.fillRect(r() * 512, r() * 512, 3 + r() * 14, 3); } });
export const Lampada: React.FC<{ p: V; cor?: string }> = ({ p, cor = "#2f7d6d" }) => <group position={p}><C p={[0, 1.4, 0]} rt={0.025} h={2.6} c="#241a1c" /><C p={[0, 0, 0]} rt={0.12} rb={0.65} h={0.45} c={cor} /><mesh position={[0, -0.26, 0]}><sphereGeometry args={[0.2, 20, 12]} /><meshBasicMaterial color={[4, 3, 1.5] as never} /></mesh></group>;
export const Janela: React.FC<{ p: V }> = ({ p }) => (
  <group position={p}><B p={[0, 0, 0]} s={[1.9, 2.7, 0.18]} c="#f0dfba" /><mesh position={[0, 0, 0.11]}><planeGeometry args={[1.6, 2.4]} /><meshBasicMaterial color={[0.75, 1.15, 1.5] as never} /></mesh><B p={[0, 0, 0.16]} s={[0.09, 2.45, 0.08]} c="#f0dfba" /><B p={[0, 0.35, 0.16]} s={[1.65, 0.09, 0.08]} c="#f0dfba" /><B p={[0, -1.44, 0.28]} s={[2.15, 0.18, 0.5]} c="#c9884f" />
    {[-1.15, 1.15].map((x) => <group key={x}>{[0, 1, 2].map((k) => <C key={k} p={[x + (k - 1) * 0.14, -0.05, 0.28]} rt={0.09} rb={0.12} h={2.95} c={k % 2 ? "#9c2f3a" : "#bb3d46"} />)}</group>)}<C p={[0, 1.52, 0.32]} rt={0.05} h={3} r={[0, 0, Math.PI / 2]} c="#e0aa4f" /></group>
);
export const Sala: React.FC<{ id: string; cor: [string, string]; tipo: "listra" | "azulejo" | "painel"; piso?: [string, string]; titulo?: string; janelas?: boolean; children?: React.ReactNode }> = ({ id, cor, tipo, piso, titulo, janelas = true, children }) => (
  <>
    <Sky stops={[cor[0], cor[0], cor[0]]} />
    {piso ? <B p={[0, -0.25, 0]} s={[24, 0.5, 20]} map={xadrez(piso[0], piso[1])} rep={[4, 3.4]} cast={false} /> : <B p={[0, -0.25, 0]} s={[24, 0.5, 20]} map={planksHD()} rep={[5, 4]} cast={false} />}
    <B p={[0, 5, -3.9]} s={[24, 10, 0.3]} map={parede(id, cor[0], cor[1], tipo)} rep={[6, 2.5]} cast={false} />
    <B p={[0, 0.75, -3.68]} s={[24, 1.5, 0.14]} c="#7d4329" />{Array.from({ length: 16 }).map((_, i) => <B key={i} p={[-11.2 + i * 1.5, 0.75, -3.58]} s={[1.15, 1.05, 0.08]} c="#9c5e38" />)}<B p={[0, 1.56, -3.58]} s={[24, 0.14, 0.24]} c="#c9884f" />
    {janelas && [-3.6, 3.6].map((x) => <Janela key={x} p={[x, 3.9, -3.7]} />)}
    {titulo && <Painted p={[0, 5.45, -3.6]} w={3.9} h={0.86} t={placa(titulo, { w: 1024, h: 226, fundo: "#27323f" })} />}
    {children}
  </>
);
export const Mesa: React.FC<{ p: V; w?: number }> = ({ p, w = 3.4 }) => (
  <group position={p}><B p={[0, 1.18, 0]} s={[w, 0.15, 1.35]} map={planksHD()} rep={[1, 0.35]} /><B p={[0, 0.6, 0.45]} s={[w - 0.25, 1.05, 0.12]} c="#7d4329" />{[-1, 0, 1].map((k) => <B key={k} p={[k * w * 0.3, 0.6, 0.53]} s={[w * 0.24, 0.75, 0.05]} c="#a5663c" />)}{[-1, 1].map((k) => <B key={k} p={[k * (w / 2 - 0.15), 0.55, -0.4]} s={[0.2, 1.1, 0.2]} c="#7d4329" />)}</group>
);
export const Caixote: React.FC<{ p: V; s: V; texto?: string }> = ({ p, s, texto }) => (
  <group position={p}><B p={[0, 0, 0]} s={s} map={planksHD()} rep={[0.5, 0.5]} />{[-1, 1].map((k) => <group key={k}><B p={[0, k * (s[1] / 2 - 0.12), s[2] / 2 + 0.03]} s={[s[0] + 0.06, 0.2, 0.08]} c="#7d4a28" /><B p={[k * (s[0] / 2 - 0.12), 0, s[2] / 2 + 0.03]} s={[0.2, s[1] + 0.04, 0.08]} c="#7d4a28" /></group>)}{texto && <Painted p={[0, 0, s[2] / 2 + 0.09]} w={s[0] * 0.65} h={s[0] * 0.2} t={placa(texto, { w: 640, h: 200, fundo: "#f0dcae", letra: "#8c2f28", borda: "#7d4a28" })} />}</group>
);
export const Roda: React.FC<{ p: V; rad?: number; giro?: number }> = ({ p, rad = 0.45, giro = 0 }) => (
  <group position={p} rotation={[0, 0, giro]}><C p={[0, 0, 0]} rt={rad} h={0.22} r={[Math.PI / 2, 0, 0]} c="#3a3038" /><C p={[0, 0, 0.13]} rt={rad * 0.74} h={0.05} r={[Math.PI / 2, 0, 0]} c="#b03c30" />{[0, 1, 2].map((k) => <B key={k} p={[0, 0, 0.17]} s={[rad * 1.4, 0.07, 0.04]} r={[0, 0, k * 1.047]} c="#e8c45a" />)}</group>
);
export const Ferrovia: React.FC = () => (
  <>
    <Sky stops={["#ffd08a", "#e8806c", "#5a4a8c"]} />
    <B p={[0, -0.25, -8]} s={[80, 0.5, 50]} map={grassHD()} rep={[18, 12]} cast={false} />
    <B p={[0, 0.03, 0.7]} s={[80, 0.1, 2.6]} c="#9a8478" />{Array.from({ length: 70 }).map((_, i) => <B key={i} p={[-28 + i * 0.8, 0.11, 0.7]} s={[0.32, 0.08, 2.3]} c="#6b432c" />)}
    {[-0.15, 1.55].map((z) => <B key={z} p={[0, 0.2, z]} s={[80, 0.12, 0.12]} c="#6a6a7a" />)}
    {Array.from({ length: 16 }).map((_, i) => <Card key={i} p={[-30 + i * 4, 0, -10 - (i % 3) * 4]} t={arvore(i % 3)} h={4.6 + R(i) * 2} flip={i % 2 === 0} shadow={0.25} />)}
    {[-7, 0, 7].map((x) => <group key={x} position={[x, 0, -3.4]}><C p={[0, 2.4, 0]} rt={0.08} h={4.8} c="#5a3a30" /><B p={[0, 4.5, 0]} s={[1.5, 0.1, 0.1]} c="#5a3a30" />{[-0.6, 0.6].map((v) => <S key={v} p={[v, 4.65, 0]} rad={0.09} c="#8fd0ee" />)}</group>)}
  </>
);
export const Camara: React.FC = () => (
  <>
    <Sky stops={["#d7ecfb", "#8cc3f0", "#2f73c9"]} /><Clouds />
    <B p={[0, -0.25, -2]} s={[60, 0.5, 40]} map={cobbleHD()} rep={[14, 9]} cast={false} />
    {[-4.4, 4.4].map((x) => <B key={x} p={[x, 3.4, -3]} s={[6, 6.8, 1]} map={stoneHD("cam")} rep={[1.6, 1.8]} />)}
    <B p={[0, 5.35, -3]} s={[2.9, 2.9, 1]} map={stoneHD("cam")} rep={[0.8, 0.8]} /><B p={[0, 1.95, -3.45]} s={[2.9, 3.9, 0.1]} c="#2a1a1e" />
    {[-1.5, 1.5].map((x) => <B key={x} p={[x, 1.95, -2.45]} s={[0.22, 3.95, 0.2]} c="#c9a878" />)}<B p={[0, 4, -2.45]} s={[3.3, 0.26, 0.26]} c="#c9a878" />
    {[-6.2, -4.4, -2.5, 2.5, 4.4, 6.2].map((x) => <group key={x} position={[x, 0, -2.1]}><B p={[0, 0.25, 0]} s={[0.9, 0.5, 0.9]} c="#d8c7a8" /><C p={[0, 3.2, 0]} rt={0.28} rb={0.36} h={5.5} c="#fff0d4" seg={12} /><B p={[0, 6.1, 0]} s={[0.9, 0.35, 0.9]} c="#e6d3b0" /></group>)}
    <B p={[0, 6.55, -2.4]} s={[15, 0.55, 1.8]} c="#e6d3b0" /><mesh position={[0, 8, -2.4]} rotation={[0, Math.PI / 4, 0]} scale={[1, 0.34, 0.22]} material={mat("#d9c29a")} castShadow><coneGeometry args={[7.4, 7, 4]} /></mesh>
    <Painted p={[0, 4.75, -2.42]} w={4.3} h={0.9} t={placa("CÂMARA MUNICIPAL", { w: 1024, h: 214, fundo: "#27323f" })} />
    {[0, 1, 2].map((k) => <B key={k} p={[0, 0.06 + k * 0.04, -1.6 - k * 0.35]} s={[5 - k * 0.5, 0.1 + k * 0.08, 0.4]} c="#cbbda4" />)}
    {[-9.5, 9.5].map((x, i) => <Card key={x} p={[x, 0, -2]} t={arvore(i)} h={6} shadow={0.3} />)}
  </>
);

// ---------------- EP02: Hanói, esgoto, guichê, fazenda ----------------
export const HANOI: PalPredio = { walls: ["#e9c15a", "#f2d995", "#d9a05a", "#e8b86a", "#c9d6a0"], shutters: ["#2f7d52", "#2f7d52", "#3a6f8a"], signs: ["PHỞ", "TRÀ", "LỤA", "CHỢ", "THUỐC", "GẠO"], roofs: ["#b8452f", "#a63f2c"] };
export const Halo: React.FC<{ p: V; s: number; c?: [number, number, number]; o?: number }> = ({ p, s, c = [2.2, 1.5, 0.7], o = 1 }) => {
  const t = React.useMemo(() => ctex("halo", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }), []);
  const m = React.useMemo(() => new THREE.SpriteMaterial({ map: t, color: new THREE.Color(...c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false }), [t, c.join(), o]);
  return <sprite position={p} scale={[s, s, 1]} material={m} />;
};
export const bandeira = () => ctex("bandeiraFR", 256, 170, (g) => { g.fillStyle = "#2a4ba8"; g.fillRect(0, 0, 86, 170); g.fillStyle = "#f6f2ea"; g.fillRect(86, 0, 84, 170); g.fillStyle = "#d8363a"; g.fillRect(170, 0, 86, 170); });
export const Lanternas: React.FC<{ y: number; z: number; x0: number; x1: number; n: number }> = ({ y, z, x0, x1, n }) => (
  <>{Array.from({ length: n }).map((_, i) => { const x = x0 + ((x1 - x0) * i) / (n - 1), yy = y - 0.5 * Math.sin((i / (n - 1)) * Math.PI) * 0.9; return <group key={i} position={[x, yy, z]}><S p={[0, 0, 0]} rad={0.2} sc={[1, 1.25, 1]} c="#e8352f" detail={1} cast={false} /><B p={[0, 0.3, 0]} s={[0.08, 0.1, 0.08]} c="#e0aa4f" cast={false} /><B p={[0, -0.3, 0]} s={[0.06, 0.18, 0.06]} c="#e0aa4f" cast={false} /></group>; })}</>
);
export const RuaHanoi: React.FC<{ noite?: boolean }> = ({ noite }) => (
  <>
    <Sky stops={noite ? ["#7a4f8a", "#2f2c6e", "#0e1238"] : ["#f5e2c0", "#9fd0ee", "#3a82d0"]} />{!noite && <Clouds />}
    <B p={[0, -0.25, -2]} s={[70, 0.5, 40]} map={cobbleHD()} rep={[16, 9]} c="#e8d2a4" cast={false} />
    <B p={[0, 0.08, -4.4]} s={[70, 0.16, 2.4]} map={stoneHD("calc")} rep={[22, 0.8]} c="#e8d8b8" /><B p={[0, 0.1, -3.15]} s={[70, 0.22, 0.2]} c="#e8dcc4" />
    {[-15.4, -10.6, -6, -1.6, 3.1, 7.8, 12.6].map((x, i) => <Predio key={x} x={x} z={-5.6 - (i % 2) * 0.45} w={4.35} h={[6.4, 7.6, 6.8, 8.2, 6.6, 7.4, 6.9][i]} i={i} pal={HANOI} noite={noite} />)}
    {[-1, 1].map((sd) => [0, 1].map((k) => <Predio key={`${sd}${k}`} x={sd * 9.6} z={-1 + k * 4.4} w={4.3} h={6.6 + k * 1.4} i={(sd > 0 ? 1 : 3) + k} ry={-sd * Math.PI / 2} pal={HANOI} noite={noite} />))}
    <Painted p={[-1.7, 6.6, -3.9]} w={1.6} h={1.07} t={bandeira()} r={[0, 0, 0.04]} />
    <Lanternas y={5.2} z={-3.5} x0={-6} x1={6} n={9} />
    <Poste p={[-3.7, 0, -3.4]} /><Poste p={[3.9, 0, -3.4]} />
    {[-6.2, 6.4].map((x, i) => <Card key={x} p={[x, 0, -3.1]} t={palmeira(i)} h={6.2} flip={i === 1} shadow={0.25} />)}
    {[-3.2, 2.2].map((x, i) => <group key={x} position={[x, 0, -3.5]}><C p={[0, 0.4, 0]} rt={0.35} rb={0.3} h={0.8} map={planksHD()} rep={[1, 0.4]} /><S p={[0, 0.95, 0]} rad={0.36} sc={[1, 0.5, 1]} c={["#e8c25a", "#c9a05a"][i]} /></group>)}
  </>
);
const esgotoAgua = () => ctex("esgotoAgua", 512, 512, (g, r) => { g.fillStyle = "#3f8f78"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 60; i++) { g.strokeStyle = r() > 0.5 ? "rgba(190,255,230,.35)" : "rgba(10,60,60,.3)"; g.lineWidth = 3 + r() * 4; const y = r() * 512; g.beginPath(); g.moveTo(r() * 512, y); g.quadraticCurveTo(r() * 512, y + 14, r() * 512, y); g.stroke(); } });
export const Esgoto: React.FC<{ comprimento?: number; novo?: boolean }> = ({ comprimento = 46, novo }) => (
  <>
    <Sky stops={["#1d3a38", "#1d3a38", "#1d3a38"]} />
    <B p={[0, -0.25, -comprimento / 2 + 6]} s={[9, 0.5, comprimento]} map={stoneHD("esg")} rep={[2.2, comprimento / 4]} c="#b8c9c0" cast={false} />
    <B p={[0, -0.02, -comprimento / 2 + 6]} s={[2.4, 0.08, comprimento]} map={esgotoAgua()} rep={[1, comprimento / 3]} cast={false} />
    {[-1, 1].map((sd) => <group key={sd}><B p={[sd * 4.4, 3, -comprimento / 2 + 6]} s={[0.4, 6.4, comprimento]} map={brick()} rep={[comprimento / 3, 2]} c={novo ? "#e6c6a0" : "#c8a888"} /><B p={[sd * 1.3, 0.14, -comprimento / 2 + 6]} s={[0.3, 0.3, comprimento]} c="#8fa59c" /><C p={[sd * 3.7, 4.7, -comprimento / 2 + 6]} rt={0.22} h={comprimento} r={[Math.PI / 2, 0, 0]} c={sd > 0 ? "#b0753f" : "#5a8a8c"} /></group>)}
    <B p={[0, 6.4, -comprimento / 2 + 6]} s={[9, 0.4, comprimento]} map={brick()} rep={[3, comprimento / 3]} c="#a88868" />
    {Array.from({ length: Math.floor(comprimento / 6) }).map((_, i) => <group key={i} position={[0, 0, 5 - i * 6]}><mesh position={[0, 3.2, 0]} material={mat("#c8b090")} castShadow><torusGeometry args={[4.2, 0.2, 8, 24, Math.PI]} /></mesh><C p={[0, 5.2, 0]} rt={0.02} h={1.6} c="#2f2a2a" /><S p={[0, 4.35, 0]} rad={0.2} c="#ffe39a" cast={false} /><Halo p={[0, 4.35, 0]} s={3.2} c={[1.6, 1.25, 0.6]} o={0.7} /></group>)}
  </>
);
export const Guiche: React.FC<{ p: V; texto?: string }> = ({ p, texto = "1 CENTAVO POR RATO" }) => (
  <group position={p}>
    <B p={[0, 1.6, -0.6]} s={[3.6, 3.2, 0.5]} c="#a5663c" map={planksHD()} rep={[1, 1]} />
    {[-1.75, 1.75].map((x) => <B key={x} p={[x, 1.6, -0.1]} s={[0.12, 3.2, 1]} c="#8a5a3a" />)}
    <B p={[0, 1.38, 0.35]} s={[3, 0.14, 0.9]} c="#6d3d24" />
    {Array.from({ length: 9 }).map((_, k) => <B key={k} p={[(k - 4) * 0.46, 3.45, 0.38]} s={[0.46, 0.08, 1.2]} r={[0.42, 0, 0]} c={k % 2 ? "#fff1d8" : "#d2433a"} />)}
    <Painted p={[0, 4.5, 0.22]} w={3.4} h={0.85} t={placa(texto, { w: 1024, h: 256, fundo: "#2c6a4a", sub: undefined })} />
    {[-1.6, 1.6].map((x) => <B key={x} p={[x, 1.6, 0.4]} s={[0.18, 3.2, 0.18]} c="#7d4329" />)}
  </group>
);
export const Fazenda: React.FC = () => (
  <>
    <Sky stops={["#ffd9a0", "#f2a280", "#6a5aa0"]} />
    <B p={[0, -0.25, -8]} s={[80, 0.5, 50]} map={grassHD()} rep={[18, 12]} c="#cfe0a0" cast={false} />
    <B p={[0, 0.02, 1.5]} s={[16, 0.04, 9]} c="#b99a6a" cast={false} />
    {[-6, -3, 0, 3, 6].map((x) => <group key={x}><B p={[x, 0.6, 5.8]} s={[0.16, 1.2, 0.16]} c="#8a5a36" /></group>)}{[0.4, 0.9].map((y) => <B key={y} p={[0, y, 5.8]} s={[12.2, 0.1, 0.1]} c="#a06c42" />)}
    {[-6, 6].map((x) => <group key={x}><B p={[x, 0.6, 0.2]} s={[0.16, 1.2, 0.16]} c="#8a5a36" /><B p={[x, 0.65, 3]} s={[0.1, 0.1, 5.8]} c="#a06c42" /></group>)}
    <group position={[-5.2, 0, -3.4]}><B p={[0, 1.7, 0]} s={[5, 3.4, 3.6]} c="#b8452f" map={planksHD()} rep={[2, 1.4]} /><B p={[0, 3.9, 0]} s={[5.4, 0.14, 4.2]} r={[0, 0, 0]} c="#e8dcc4" /><mesh position={[0, 4.6, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.4, 0.56, 1]} material={mat("#6f5f78")} castShadow><coneGeometry args={[3.7, 3.2, 4]} /></mesh><B p={[0, 1.2, 1.82]} s={[1.9, 2.4, 0.1]} c="#e8dcc4" /><B p={[0, 1.2, 1.9]} s={[1.5, 2.2, 0.08]} c="#8a2f28" /></group>
    {[[4.6, -3.2], [6.4, -2.4], [2.4, -4]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><C p={[0, 0.5, 0]} rt={0.6} h={1} c="#e0c060" seg={16} /><C p={[0, 0.5, 0.01]} rt={0.62} h={0.1} c="#a8452f" seg={16} /></group>)}
    {Array.from({ length: 12 }).map((_, i) => <Card key={i} p={[-30 + i * 5.2, 0, -14 - (i % 3) * 3]} t={arvore(i % 3)} h={5 + R(i) * 2} flip={i % 2 === 0} shadow={0.2} />)}
    <Painted p={[0, 3.3, 6]} w={4.2} h={1.05} t={placa("FAZENDA DE RATOS", { w: 1024, h: 256, fundo: "#6a2f28" })} />{[-2, 2].map((x) => <C key={x} p={[x, 1.6, 6]} rt={0.09} h={3.2} c="#6d4128" />)}
  </>
);
export const Bandeira: React.FC<{ p: V; h?: number; roll?: number }> = ({ p, h = 2.6, roll = 0 }) => <group position={p}><C p={[0, h / 2, 0]} rt={0.045} h={h} c="#5a3a30" /><S p={[0, h + 0.04, 0]} rad={0.08} c="#e0aa4f" detail={1} cast={false} /><Painted p={[0.62, h - 0.42, 0.02]} w={1.2} h={0.8} t={bandeira()} r={[0, 0, roll]} /></group>;

// ---------------- EP03: vila em Bornéu, ceu ----------------
export const VilaBorneu: React.FC<{ noite?: boolean }> = () => {
  const terr = [0, 1, 2];
  return (
    <>
      <Sky stops={["#fff1c9", "#a8dcc8", "#3f9ab8"]} /><Clouds />
      {[[-34, 0], [-2, 1], [32, 2], [60, 0]].map(([x, v], i) => <Card key={i} p={[x, 0, -52 - (i % 2) * 6]} t={colina(v)} h={22 + (i % 2) * 6} shadow={0} />)}
      {[[-22, 1], [14, 2], [44, 1]].map(([x, v], i) => <Card key={i} p={[x, 0, -36 - (i % 2) * 4]} t={colina(v)} h={13} shadow={0} />)}
      <B p={[0, -0.25, -12]} s={[110, 0.5, 70]} map={grassHD()} rep={[26, 16]} c="#97c765" cast={false} />
      {terr.map((k) => <group key={k}><B p={[0, 0.25 + k * 0.42, -8.6 - k * 2.6]} s={[70, 0.5 + k * 0.84, 2.3]} c={["#a98a58", "#9c7e50", "#8f7448"][k]} /><B p={[0, 0.52 + k * 0.84, -8.6 - k * 2.6]} s={[69, 0.05, 1.9]} c="#79c8c0" cast={false} />
        {Array.from({ length: 34 }).map((_, i) => <Card key={i} p={[-34 + i * 2.05 + (k % 2) * 0.8, 0.54 + k * 0.84, -8.6 - k * 2.6 + (i % 2) * 0.25]} t={arroz((i + k) % 3)} h={1.15} shadow={0.05} />)}</group>)}
      {[[-12, 0], [11, 1]].map(([x, v], i) => <group key={i}><Card p={[x, 2.1, -15.5]} t={cabana(v)} h={4.6} shadow={0.3} /><B p={[x - 1.6, 1.3, -14.8]} s={[0.06, 2.4, 0.06]} c="#5a3a20" /></group>)}
      {Array.from({ length: 26 }).map((_, i) => { const x = -44 + i * 3.6 + R(i) * 1.2; const k = i % 4; return <Card key={i} p={[x, 0, -22 - (i % 3) * 2.6]} t={k === 3 ? palmeira(i) : k === 2 ? bananeira(i % 2) : arvore(i % 3)} h={k === 3 ? 7.5 : k === 2 ? 5 : 5.5 + R(i) * 2.2} flip={i % 2 === 0} shadow={0.2} />; })}
      {[-9, 9.5].map((x, i) => <Card key={x} p={[x, 0, -3.3]} t={cabana(i)} h={4.1} shadow={0.35} />)}
      <B p={[0, 0.02, 1.8]} s={[70, 0.04, 2.6]} map={cobbleHD()} rep={[30, 1]} c="#c9a368" cast={false} />{Array.from({ length: 22 }).map((_, i) => <Card key={"f" + i} p={[-16 + i * 1.5 + R(i) * 0.6, 0, 3.4 + (i % 3) * 0.7]} t={i % 5 === 0 ? moita(i % 3) : arroz(i % 3)} h={i % 5 === 0 ? 1.1 : 1.0} shadow={0.1} />)}<B p={[0, 0.03, -0.6]} s={[70, 0.03, 2.3]} c="#9fcc66" cast={false} />
      {[-7, -5.3, 5.2, 7.2].map((x, i) => <Card key={x} p={[x, 0, -1.4 - (i % 2) * 0.5]} t={moita(i % 3)} h={1.5} shadow={0.35} foot={0.1} />)}
      {Array.from({ length: 26 }).map((_, i) => <S key={i} p={[-9 + R(i) * 18, 0.07, -0.9 - R(i + 4) * 1.4]} rad={0.07} c={["#ff6a7a", "#ffd23f", "#fff", "#c58bf0"][i % 4]} cast={false} />)}
      {[-1, 1].map((sd) => <group key={sd}>{Array.from({ length: 6 }).map((_, i) => <B key={i} p={[sd * (3.4 + i * 1.2), 0.5, -2.7]} s={[0.12, 1, 0.12]} c="#8a5a36" />)}<B p={[sd * 6.3, 0.75, -2.7]} s={[6, 0.08, 0.08]} c="#a06c42" /><B p={[sd * 6.3, 0.4, -2.7]} s={[6, 0.08, 0.08]} c="#a06c42" /></group>)}
    </>
  );
};
export const Ceu: React.FC<{ topo?: string; base?: string }> = ({ topo = "#2f84d6", base = "#cfe8f6" }) => <><Sky stops={[base, "#8ec8ee", topo]} /><Clouds /></>;

// ---------------- EP04: Japao, linha do trem, rio ----------------
export const Japao: React.FC<{ casas?: boolean; semTrilho?: boolean }> = ({ casas = true, semTrilho }) => (
  <>
    <Sky stops={["#fff0cc", "#a8dcf0", "#4a9ae0"]} /><Clouds />
    <mesh position={[0, 6, -70]}><coneGeometry args={[34, 30, 4]} /><meshBasicMaterial color="#8aa0d0" fog={false} /></mesh>
    <mesh position={[0, 17, -69]}><coneGeometry args={[11, 8, 4]} /><meshBasicMaterial color="#f6f8ff" fog={false} /></mesh>
    <B p={[0, -0.25, -8]} s={[90, 0.5, 60]} map={grassHD()} rep={[20, 14]} c="#97c765" cast={false} />
    {!semTrilho && <><B p={[0, 0.04, -2.2]} s={[80, 0.1, 2.2]} c="#8d8a92" cast={false} /><B p={[0, 0.13, -2.55]} s={[80, 0.06, 0.1]} c="#c8ccd6" cast={false} /><B p={[0, 0.13, -1.85]} s={[80, 0.06, 0.1]} c="#c8ccd6" cast={false} />{Array.from({ length: 40 }).map((_, i) => <B key={i} p={[-30 + i * 1.6, 0.09, -2.2]} s={[0.3, 0.05, 1.7]} c="#6a5a4a" cast={false} />)}</>}
    {casas && [-9, -4.5, 6, 10.5].map((x, i) => <Card key={x} p={[x, 0, -6.5 - (i % 2)]} t={casa(i % 2)} h={3.2} shadow={0.3} />)}
    {Array.from({ length: 20 }).map((_, i) => <Card key={i} p={[-38 + i * 4, 0, -12 - (i % 3) * 2.5]} t={arvore(i % 3)} h={5 + R(i) * 2} flip={i % 2 === 0} shadow={0.2} />)}
  </>
);
export const Rio: React.FC = () => (
  <>
    <Sky stops={["#fff0cc", "#a8dcf0", "#4a9ae0"]} /><Clouds />
    <B p={[0, -0.3, -4]} s={[90, 0.5, 14]} c="#4aa8c8" cast={false} /><B p={[0, -0.28, -4]} s={[90, 0.1, 14]} map={cloudHD(4)} c="#8ad4e8" cast={false} />
    <B p={[0, -0.25, -16]} s={[90, 0.5, 18]} map={grassHD()} rep={[20, 5]} c="#b8e07a" cast={false} />
    <B p={[0, -0.25, 6]} s={[90, 0.5, 8]} map={grassHD()} rep={[20, 3]} c="#b8e07a" cast={false} />
    {Array.from({ length: 16 }).map((_, i) => <Card key={i} p={[-34 + i * 4.4, 0, -11 + R(i) * 2]} t={arvore(i % 3)} h={5 + R(i) * 2} flip={i % 2 === 0} shadow={0.2} />)}
    {Array.from({ length: 14 }).filter((_, i) => Math.abs(-14 + i * 2.1) > 4.6).map((_, i) => <Card key={i} p={[(i < 4 ? -14 + i * 2.1 : 5 + (i - 4) * 2.1), 0, 4.2 + (i % 2) * 0.5]} t={arroz(i % 3)} h={1.6} shadow={0.1} />)}
  </>
);

// ---------------- EP05: plantacao de trigo na Australia ----------------
import { trigo } from "./arte";
export const Trigal: React.FC<{ cercas?: boolean; semTrigo?: boolean }> = ({ cercas = true, semTrigo }) => (
  <>
    <Sky stops={["#ffe6b0", "#f6b07a", "#5a8ad8"]} /><Clouds />
    <B p={[0, -0.25, -8]} s={[100, 0.5, 60]} map={grassHD()} rep={[22, 14]} c="#d8c06a" cast={false} />
    <B p={[0, -0.22, 1.2]} s={[100, 0.5, 3.2]} c="#b88c58" cast={false} />
    {!semTrigo && Array.from({ length: 34 }).map((_, i) => <Card key={i} p={[-30 + i * 1.9 + R(i) * 1.2, 0, -3.2 - (i % 4) * 1.5 - R(i + 9)]} t={trigo(i % 3)} h={1.5 + R(i + 5) * 0.4} flip={i % 2 === 0} shadow={0.1} />)}
    {cercas && <>{Array.from({ length: 16 }).map((_, i) => <B key={i} p={[-28 + i * 3.8, 0.55, -1.2]} s={[0.14, 1.1, 0.14]} c="#8a5a36" />)}{[0.45, 0.9].map((y) => <B key={y} p={[0, y, -1.2]} s={[60, 0.05, 0.05]} c="#c8c8d0" cast={false} />)}</>}
    {Array.from({ length: 14 }).map((_, i) => <Card key={"a" + i} p={[-34 + i * 5.2, 0, -15 - (i % 3) * 3]} t={arvore(i % 3)} h={4.6 + R(i) * 2} flip={i % 2 === 0} shadow={0.2} />)}
    <Card p={[11, 0, -9]} t={cabana(0)} h={3.4} shadow={0.3} />
  </>
);
