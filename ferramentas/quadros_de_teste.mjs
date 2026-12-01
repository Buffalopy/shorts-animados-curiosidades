// Quadros de teste (nunca o video inteiro). Uso, na raiz do repositorio:
//   node ferramentas/quadros_de_teste.mjs "EP01 - A Rinoceronte Vereadora" 0.9,3.0,17.4 [saida]
// Variaveis: CHROME (caminho do chrome headless; omitido = o do Remotion), GL (padrao "angle"; no Linux sem GPU use "swangle"),
//            ESCALA (padrao 0.5; use 1.3333333333333333 para conferir o tamanho final 1440x2560).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
const [ep, tempos, saida = "quadros"] = process.argv.slice(2);
if (!ep || !tempos) { console.log("uso: node ferramentas/quadros_de_teste.mjs <pasta-do-episodio> <segundos,separados,por,virgula> [pasta-de-saida]"); process.exit(1); }
mkdirSync(saida, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve(ep, "video/index.tsx") });
const o = { ...(process.env.CHROME ? { browserExecutable: process.env.CHROME } : {}), chromiumOptions: { gl: process.env.GL || "angle" } };
const composition = await selectComposition({ serveUrl, id: "Video", ...o });
for (const s of tempos.split(",").map(Number)) {
  await renderStill({ composition, serveUrl, frame: Math.round(s * 30), output: path.join(saida, `t${s.toFixed(1)}.jpg`), scale: Number(process.env.ESCALA || 0.5), imageFormat: "jpeg", timeoutInMilliseconds: 400000, ...o });
  console.log("quadro", s);
}
