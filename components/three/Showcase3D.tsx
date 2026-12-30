"use client";
/*
 * A printed mug and a printed phone cover, modelled in code (no downloaded files).
 * The print artwork is painted on a canvas with the shop's own mark.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type Show = "both" | "mug" | "cover";

/** Calls `draw` now, and again once the logo image has loaded. */
function usePrint(width: number, height: number, draw: (g: CanvasRenderingContext2D, mark?: HTMLImageElement) => void) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext("2d")!);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
    // The artwork is fixed, so it is painted once.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const mark = new Image();
    mark.onload = () => {
      draw((texture.image as HTMLCanvasElement).getContext("2d")!, mark);
      texture.needsUpdate = true;
    };
    mark.src = "/logo-mark.png";
    return () => texture.dispose();
  }, [texture]); // eslint-disable-line react-hooks/exhaustive-deps

  return texture;
}

/** Stands in for the customer's photo. */
function scene(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const sky = g.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#14466b");
  sky.addColorStop(0.55, "#f08a5d");
  sky.addColorStop(1, "#fde068");
  g.fillStyle = sky;
  g.fillRect(x, y, w, h);
  g.fillStyle = "#fff6cc";
  g.beginPath();
  g.arc(x + w * 0.64, y + h * 0.56, Math.min(w, h) * 0.13, 0, Math.PI * 2);
  g.fill();
  const hill = (base: number, peak: number, color: string, shift: number) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(x, y + h);
    g.lineTo(x, y + h * base);
    g.quadraticCurveTo(x + w * shift, y + h * peak, x + w, y + h * base);
    g.lineTo(x + w, y + h);
    g.fill();
  };
  hill(0.74, 0.5, "#1d5c63", 0.25);
  hill(0.86, 0.66, "#0b2e35", 0.75);
}

function drawMug(g: CanvasRenderingContext2D, mark?: HTMLImageElement) {
  g.fillStyle = "#f5f7f8";
  g.fillRect(0, 0, 1024, 384);
  g.fillStyle = "#071317";
  g.fillRect(0, 24, 1024, 336);
  g.fillStyle = "#00e5ff";
  g.fillRect(0, 34, 1024, 6);
  g.fillRect(0, 344, 1024, 6);
  // Centred on the side of the mug that faces the camera.
  scene(g, 640, 62, 280, 260);
  g.strokeStyle = "#ffffff";
  g.lineWidth = 10;
  g.strokeRect(640, 62, 280, 260);
  if (mark) g.drawImage(mark, 250, 80, 210, (210 * mark.height) / mark.width);
  g.fillStyle = "#fde068";
  g.font = "800 46px sans-serif";
  g.textAlign = "center";
  g.fillText("INTERNET POINT", 355, 300);
}

function drawCover(g: CanvasRenderingContext2D, mark?: HTMLImageElement) {
  scene(g, 0, 0, 512, 1024);
  g.fillStyle = "rgba(5,7,8,0.82)";
  g.fillRect(0, 790, 512, 234);
  if (mark) g.drawImage(mark, 181, 808, 150, (150 * mark.height) / mark.width);
  g.fillStyle = "#fde068";
  g.font = "800 44px sans-serif";
  g.textAlign = "center";
  g.fillText("INTERNET POINT", 256, 975);
}

function Mug({ still, x }: { still: boolean; x: number }) {
  const ref = useRef<THREE.Group>(null);
  const print = usePrint(1024, 384, drawMug);
  const body = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          [0, -0.6], [0.47, -0.6], [0.52, -0.55], [0.52, 0.57], [0.5, 0.61], [0.475, 0.61], [0.455, 0.57], [0.455, -0.49], [0, -0.49],
        ].map(([px, py]) => new THREE.Vector2(px, py)),
        64,
      ),
    [],
  );
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = still ? 0 : clock.elapsedTime;
    ref.current.rotation.y = -0.12 + Math.sin(t * 0.45) * 0.5;
    ref.current.position.y = -0.3 + Math.sin(t * 0.9) * 0.05;
  });
  return (
    <group ref={ref} position={[x, -0.3, 0.35]}>
      <mesh geometry={body}>
        <meshStandardMaterial color="#eef2f4" roughness={0.28} metalness={0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.523, 0.523, 1.02, 64, 1, true, Math.PI / 2 + 0.15, Math.PI * 2 - 0.3]} />
        <meshStandardMaterial map={print} roughness={0.3} />
      </mesh>
      <mesh position={[0.52, 0.01, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.31, 0.07, 18, 48, Math.PI]} />
        <meshStandardMaterial color="#eef2f4" roughness={0.28} />
      </mesh>
    </group>
  );
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function Cover({ still, x }: { still: boolean; x: number }) {
  const ref = useRef<THREE.Group>(null);
  const print = usePrint(512, 1024, drawCover);
  const { shell, face, bump } = useMemo(() => {
    const [w, h] = [1.02, 2.04];
    const outline = roundedRect(w, h, 0.17);
    const face = new THREE.ShapeGeometry(outline, 12);
    const pos = face.attributes.position;
    const uv = face.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
    return {
      face,
      shell: new THREE.ExtrudeGeometry(outline, { depth: 0.09, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 4, curveSegments: 12 }),
      bump: new THREE.ExtrudeGeometry(roundedRect(0.4, 0.42, 0.11), { depth: 0.035, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }),
    };
  }, []);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = still ? 0 : clock.elapsedTime;
    ref.current.rotation.y = -0.32 + Math.sin(t * 0.55 + 1) * (still ? 0 : 0.36);
    ref.current.position.y = 0.06 + Math.sin(t * 0.8 + 2) * 0.06;
  });
  return (
    <group ref={ref} position={[x, 0.06, 0]} rotation={[0, -0.32, -0.1]}>
      <mesh geometry={shell}>
        <meshStandardMaterial color="#10262c" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh geometry={face} position={[0, 0, 0.117]}>
        <meshStandardMaterial map={print} roughness={0.4} />
      </mesh>
      <group position={[-0.23, 0.72, 0.125]}>
        <mesh geometry={bump}>
          <meshStandardMaterial color="#0b1114" roughness={0.3} metalness={0.7} />
        </mesh>
        {[[-0.08, 0.085], [-0.08, -0.085], [0.085, 0]].map(([lx, ly]) => (
          <group key={`${lx}${ly}`} position={[lx, ly, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.072, 0.072, 0.03, 32]} />
              <meshStandardMaterial color="#8fa3ad" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.018, 0]}>
              <cylinderGeometry args={[0.048, 0.048, 0.01, 32]} />
              <meshStandardMaterial color="#02080c" metalness={0.6} roughness={0.1} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Leans the whole display a little toward a mouse pointer. */
function Rig({ still, children }: { still: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still]);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += (target.current.x * 0.35 - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (target.current.y * 0.18 - ref.current.rotation.x) * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

export default function Showcase3D({
  show = "both",
  still = false,
  active = true,
  capture = false,
  onReady,
}: {
  show?: Show;
  /** Freeze the pose (used to make the poster images). */
  still?: boolean;
  /** Stop drawing while off screen to save battery. */
  active?: boolean;
  capture?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: capture, powerPreference: "low-power" }}
      camera={{ position: [0, 0.9, 4.9], fov: 30 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        onReady?.();
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[2.5, 3.5, 5]} intensity={1.7} color="#fff4e0" />
      <pointLight position={[-2.8, 1, 1.2]} intensity={14} color="#00e5ff" />
      <pointLight position={[2.8, -1.2, 1.6]} intensity={9} color="#fde068" />
      <Rig still={still}>
        {show !== "cover" && <Mug still={still} x={show === "mug" ? -0.14 : -0.74} />}
        {show !== "mug" && <Cover still={still} x={show === "cover" ? 0 : 0.74} />}
      </Rig>
    </Canvas>
  );
}
