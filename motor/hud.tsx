// Legenda no padrao da referencia: uma palavra por vez, branca, contorno fino, troca seca.
import React from "react";
import "@fontsource/libre-franklin/latin-800.css";
export type W = { w: string; a: number; b: number };
export const Legenda: React.FC<{ words: W[]; t: number }> = ({ words, t }) => {
  let i = words.findIndex((x, k) => t >= x.a - 0.02 && t < (words[k + 1]?.a ?? x.b + 0.35) - 0.02);
  if (i < 0) return null;
  const txt = words[i].w.replace(/[,:]$/, "");
  return <div style={{ position: "absolute", left: 30, right: 30, top: 1300, textAlign: "center", fontFamily: "'Libre Franklin', 'Franklin Gothic Medium', Arial, sans-serif", fontWeight: 800, fontSize: 74, color: "#fff", WebkitTextStroke: "11px #0d0a10", paintOrder: "stroke fill", textShadow: "0 5px 8px rgba(0,0,0,.35)" }}>{txt}</div>;
};
/** etiqueta com linha-guia apontando para o objeto */
export const Etiqueta: React.FC<{ x: number; y: number; alvo: [number, number]; titulo: string; sub: string }> = ({ x, y, alvo, titulo, sub }) => (
  <>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={x + 60} y1={y + 120} x2={alvo[0]} y2={alvo[1]} stroke="#0d0a10" strokeWidth={10} /><line x1={x + 60} y1={y + 120} x2={alvo[0]} y2={alvo[1]} stroke="#fff" strokeWidth={4} />
      <circle cx={alvo[0]} cy={alvo[1]} r={13} fill="#fff" stroke="#0d0a10" strokeWidth={5} />
    </svg>
    <div style={{ position: "absolute", left: x, top: y, background: "#fffaf0", border: "6px solid #1b1420", borderRadius: 18, padding: "16px 34px", textAlign: "center", boxShadow: "0 12px 0 rgba(0,0,0,.28)", fontFamily: "'Libre Franklin', Arial, sans-serif", fontWeight: 800 }}>
      <div style={{ fontSize: 56, color: "#1b1420" }}>{titulo}</div><div style={{ fontSize: 38, color: "#c0362f" }}>{sub}</div>
    </div>
  </>
);
export const Seguir: React.FC<{ u?: number }> = ({ u = 1 }) => (
  <div style={{ position: "absolute", top: 1610, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ transform: `scale(${Math.min(1, u / 0.25) * (1 + 0.035 * Math.sin(u * 7))})`, display: "flex", alignItems: "center", gap: 22, background: "#e8453c", border: "7px solid #1b1420", borderRadius: 70, padding: "20px 56px 20px 34px", boxShadow: "0 13px 0 #1b1420", fontFamily: "'Libre Franklin', Arial, sans-serif", fontWeight: 800, fontSize: 62, color: "#fff" }}>
      <svg width={66} height={66} viewBox="0 0 66 66"><circle cx={33} cy={33} r={30} fill="#fff" /><path d="M33 17V49M17 33H49" stroke="#e8453c" strokeWidth={9} strokeLinecap="round" /></svg>Seguir
    </div>
  </div>
);
/** carimbo / faixa que entra com mola: t0 em segundos desde o inicio do plano (u) */
export const Faixa: React.FC<{ u: number; texto: string; sub?: string; y?: number; cor?: string; giro?: number }> = ({ u, texto, sub, y = 230, cor = "#ffd23f", giro = -3 }) => {
  if (u <= 0) return null;
  const x = Math.min(1, u / 0.28), s = 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
  return <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ transform: `scale(${s}) rotate(${giro}deg)`, background: cor, border: "8px solid #1b1420", borderRadius: 22, padding: "18px 46px", textAlign: "center", boxShadow: "0 15px 0 rgba(0,0,0,.3)", fontFamily: "'Libre Franklin', Arial, sans-serif", fontWeight: 800 }}>
      <div style={{ fontSize: 82, color: "#1b1420", lineHeight: 1.05 }}>{texto}</div>{sub && <div style={{ fontSize: 42, color: "#7a1f2a" }}>{sub}</div>}
    </div>
  </div>;
};
