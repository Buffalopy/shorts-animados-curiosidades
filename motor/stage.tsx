// Palco: luz de dois tons, tinta no cenario, desfoque de lente, brilho e correcao de cor (base MIT do repositorio).
import React, { createContext, useContext, useEffect, useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, NOINK, noInkFallback } from "./base/ink";
import { LensBlur } from "./base/lensblur";
import { GradeEffect, GRADES } from "./base/grade";
import { CHAR, TONE, twoTone, untone } from "./base/shade";
import { cardShade } from "./base/cardshade";
import { Pen } from "./base/toon";
import { ctex } from "./base/paint";

export type V = [number, number, number];
export const CamCtx = createContext(new THREE.Vector3());
export type Mood = { sun: V; lit: V; shade: V; lift: V; fog: string; fogNear: number; fogFar: number };
export const DAY: Mood = { sun: [7, 10, 6], lit: [1.55, 1.45, 1.25], shade: [0.36, 0.33, 0.46], lift: [0.04, 0.045, 0.09], fog: "#bcd6f2", fogNear: 25, fogFar: 200 };
export const INDOOR: Mood = { sun: [-6, 8, 6], lit: [1.38, 1.2, 0.96], shade: [0.42, 0.32, 0.4], lift: [0.045, 0.03, 0.07], fog: "#b98a68", fogNear: 40, fogFar: 200 };

// ---------- materiais e pecas ----------
const mats = new Map<string, THREE.MeshLambertMaterial>();
export const mat = (color: string, map?: THREE.Texture, repx = 1, repy = 1) => {
  const key = `${color}|${map?.uuid}|${repx}|${repy}`;
  let m = mats.get(key);
  if (!m) {
    let t: THREE.Texture | null = null;
    if (map) { t = map.clone(); t.repeat.set(repx, repy); t.needsUpdate = true; }
    m = twoTone(new THREE.MeshLambertMaterial({ color, map: t })); mats.set(key, m);
  }
  return m;
};
type MP = { c?: string; map?: THREE.Texture; rep?: [number, number]; p: V; r?: V; cast?: boolean };
export const B: React.FC<MP & { s: V }> = ({ c = "#ffffff", map, rep = [1, 1], p, r, s, cast = true }) => (
  <mesh position={p} rotation={r} material={mat(c, map, rep[0], rep[1])} castShadow={cast} receiveShadow><boxGeometry args={s} /></mesh>
);
export const C: React.FC<MP & { rt: number; rb?: number; h: number; seg?: number }> = ({ c = "#ffffff", map, rep = [1, 1], p, r, rt, rb = rt, h, seg = 20, cast = true }) => (
  <mesh position={p} rotation={r} material={mat(c, map, rep[0], rep[1])} castShadow={cast} receiveShadow><cylinderGeometry args={[rt, rb, h, seg]} /></mesh>
);
export const S: React.FC<MP & { rad: number; sc?: V; detail?: number }> = ({ c = "#ffffff", map, p, r, rad, sc, detail = 2, cast = true }) => (
  <mesh position={p} rotation={r} scale={sc} material={mat(c, map)} castShadow={cast} receiveShadow><icosahedronGeometry args={[rad, detail]} /></mesh>
);
const pm = new Map<string, THREE.Material>();
const paintMat = (t: THREE.Texture, glow?: number) => {
  const k = t.uuid + (glow ?? ""); let m = pm.get(k);
  if (!m) { m = glow ? new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(glow, glow, glow) }) : twoTone(new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })); pm.set(k, m); }
  return m;
};
/** plano pintado (placa, quadro, cartaz) */
export const Painted: React.FC<{ p: V; w: number; h: number; t: THREE.Texture; r?: V; glow?: number }> = ({ p, w, h, t, r, glow }) => {
  const m = paintMat(t, glow);
  return <mesh position={p} rotation={r} material={m} receiveShadow><planeGeometry args={[w, h]} /></mesh>;
};

// ---------- cartoes (personagens e objetos 2D) ----------
const cards = new Map<string, THREE.CanvasTexture>();
export const art = (key: string, w: number, h: number, k: number, draw: (p: Pen) => void) => {
  let t = cards.get(key);
  if (!t) {
    const cv = document.createElement("canvas"); cv.width = w * k; cv.height = h * k;
    const g = cv.getContext("2d")!; g.scale(k, k); draw(new Pen(g));
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cards.set(key, t);
  }
  return t;
};
const cm = new WeakMap<THREE.Texture, [THREE.Material, THREE.Material]>();
const cardMats = (t: THREE.Texture) => {
  let v = cm.get(t);
  if (!v) { v = [cardShade(new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })), new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 })]; cm.set(t, v); }
  return v;
};
const blob = () => ctex("blobsoft", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, "rgba(35,15,35,.62)"); gr.addColorStop(0.6, "rgba(35,15,35,.34)"); gr.addColorStop(1, "rgba(35,15,35,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
export const Card: React.FC<{ p: V; t: THREE.Texture; h: number; roll?: number; flip?: boolean; shadow?: number; foot?: number }> = ({ p, t, h, roll = 0, flip, shadow = 0.42, foot = 0.025 }) => {
  const cam = useContext(CamCtx);
  const im = t.image as HTMLCanvasElement, w = (h * im.width) / im.height;
  const [m, d] = cardMats(t);
  return (
    <group position={p}>
      {shadow > 0 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} layers={NOINK} renderOrder={0.5}><planeGeometry args={[w * shadow * 2, w * shadow * 0.8]} /><meshBasicMaterial map={blob()} transparent depthWrite={false} /></mesh>}
      <group rotation={[0, Math.atan2(cam.x - p[0], cam.z - p[2]), 0]}><group rotation={[0, 0, roll]} scale={[flip ? -1 : 1, 1, 1]}>
        <mesh position={[0, h * (0.5 - foot), 0]} material={m} customDepthMaterial={d} castShadow layers={NOINK} renderOrder={1}><planeGeometry args={[w, h]} /></mesh>
      </group></group>
    </group>
  );
};
export const Sky: React.FC<{ stops: string[] }> = ({ stops }) => {
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: untone(stops[0]) }, b: { value: untone(stops[1]) }, c: { value: untone(stops[2]) } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "uniform vec3 a; uniform vec3 b; uniform vec3 c; varying vec3 d; void main(){ float e = max(d.y,0.); vec3 col = mix(a,b,smoothstep(0.,.16,e)); col = mix(col,c,smoothstep(.14,.62,e)); gl_FragColor = vec4(col,1.); }" }), [stops.join()]);
  return <mesh material={m} layers={NOINK} renderOrder={-2}><sphereGeometry args={[300, 48, 24]} /></mesh>;
};

// ---------- composicao ----------
export type Lens = { focus: number; blur: number };
const Rig: React.FC<{ pos: V; look: V; fov: number; roll: number; mood: Mood; lens: Lens }> = ({ pos, look, fov, roll, mood, lens }) => {
  const { camera, scene } = useThree(); const cam = camera as THREE.PerspectiveCamera;
  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam, { widthNear: 4.6, widthFar: 2.6 }), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.7, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, radius: 0.65 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, 1),
  }), [cam, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const passes = useMemo(() => (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  ), [fx]);
  cam.position.set(...pos); cam.up.set(0, 1, 0); cam.lookAt(...look); cam.rotateZ(roll); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  TONE.uLitCol.value.set(...mood.lit); TONE.uShadeCol.value.set(...mood.shade); TONE.uShadeLift.value.set(...mood.lift); TONE.uSat.value = 1.12; TONE.uTerm.value = 0.2; TONE.uLambert.value = 0.35;
  CHAR.uCharTint.value.set(1, 0.95, 0.92); CHAR.uCharShade.value = 0.86; CHAR.uGrad.value = 0.08; CHAR.uBodyGrad.value = 0.22; CHAR.uSideTint.value.set(0.9, 0.87, 0.97);
  fx.lens.focus = lens.focus; fx.lens.cInf = lens.blur;
  noInkFallback(scene);
  return passes;
};
export const Stage: React.FC<{ pos: V; look: V; fov?: number; roll?: number; mood: Mood; lens: Lens; children: React.ReactNode }> = ({ pos, look, fov = 42, roll = 0, mood, lens, children }) => (
  <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false }} camera={{ fov, near: 0.2, far: 900, position: pos }}>
    <fog attach="fog" args={[untone(mood.fog), mood.fogNear, mood.fogFar]} />
    <hemisphereLight args={["#dcecff", "#b49a78", 0.6]} />
    <directionalLight position={mood.sun} intensity={2.6} color="#fff3e0" castShadow shadow-mapSize={[4096, 4096]} shadow-camera-left={-18} shadow-camera-right={18} shadow-camera-top={18} shadow-camera-bottom={-18} shadow-bias={-0.00025} shadow-normalBias={0.02} />
    <CamCtx.Provider value={new THREE.Vector3(...pos)}>{children}</CamCtx.Provider>
    <Rig pos={pos} look={look} fov={fov} roll={roll} mood={mood} lens={lens} />
  </ThreeCanvas>
);
