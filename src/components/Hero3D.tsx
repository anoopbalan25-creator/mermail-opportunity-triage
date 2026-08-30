import { useRef, useMemo, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// Generate high-resolution, pixel-perfect texture for the Opportunity Card
function createCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background - Dark Deep Slate Indigo
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
  bgGrad.addColorStop(0, "#0e172a");
  bgGrad.addColorStop(1, "#070b14");
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.roundRect(0, 0, 1024, 640, 36);
  ctx.fill();

  // Clean 1px inner border
  ctx.strokeStyle = "rgba(21, 143, 147, 0.45)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(4, 4, 1016, 632, 34);
  ctx.stroke();

  // Top Status Row: Emerald Status Pill
  ctx.fillStyle = "rgba(16, 185, 129, 0.15)";
  ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(50, 48, 220, 52, 26);
  ctx.fill();
  ctx.stroke();

  // Green Dot
  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(76, 74, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#34d399";
  ctx.font = "bold 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("LIVE BOUNTY", 96, 82);

  // Superteam Tag
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("SUPERTEAM", 974, 82);
  ctx.textAlign = "left";

  // Divider Line
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(50, 130);
  ctx.lineTo(974, 130);
  ctx.stroke();

  // Card Title
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 44px system-ui, -apple-system, sans-serif";
  ctx.fillText("Mermail Agent Skill", 50, 205);

  // Opportunity Type Subtitle
  ctx.fillStyle = "#7dd3fc";
  ctx.font = "500 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("Automated Opportunity Triage Brief", 50, 250);

  // Reward Amount Callout Box
  const rewardGrad = ctx.createLinearGradient(50, 290, 974, 460);
  rewardGrad.addColorStop(0, "rgba(21, 143, 147, 0.22)");
  rewardGrad.addColorStop(1, "rgba(14, 165, 233, 0.12)");
  ctx.fillStyle = rewardGrad;
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(50, 290, 924, 180, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
  ctx.fillText("REWARD POOL", 80, 340);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 72px system-ui, -apple-system, sans-serif";
  ctx.fillText("$500 USDC", 80, 430);

  // Protocol Tag
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.beginPath();
  ctx.roundRect(740, 360, 200, 56, 14);
  ctx.fill();
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("100% Read-Only", 840, 396);
  ctx.textAlign = "left";

  // Footer Row
  ctx.fillStyle = "#10b981";
  ctx.font = "bold 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("✓ Verified Clean Scan", 50, 550);

  ctx.fillStyle = "#64748b";
  ctx.font = "500 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("Deterministic User Checklist", 974, 550);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// Minimalist 3D Mailbox Model
function CalmMailbox() {
  const mailboxRef = useRef<THREE.Group>(null);
  const flagRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mailboxRef.current) {
      // Natural visible breathing motion
      mailboxRef.current.position.y = -0.1 + Math.sin(t * 1.2) * 0.06;
      mailboxRef.current.rotation.y = Math.sin(t * 0.8) * 0.04;
    }
    if (flagRef.current) {
      // Subtle natural flag micro-sway
      flagRef.current.rotation.z = -0.15 + Math.sin(t * 1.1) * 0.04;
    }
  });

  return (
    <group ref={mailboxRef} position={[-1.1, -0.1, 0]}>
      {/* Mailbox Chassis - Rich Slate Titanium */}
      <RoundedBox args={[1.5, 1.25, 2.0]} radius={0.22} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.65}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Front Face / Door - Official Mermail Teal */}
      <RoundedBox args={[1.35, 1.1, 0.08]} radius={0.14} smoothness={3} position={[0, 0, 1.02]}>
        <meshStandardMaterial
          color="#158F93"
          metalness={0.5}
          roughness={0.3}
          emissive="#158F93"
          emissiveIntensity={0.12}
        />
      </RoundedBox>

      {/* Mailbox Slot - Deep Obsidian Frame */}
      <RoundedBox args={[1.05, 0.12, 0.05]} radius={0.04} smoothness={2} position={[0, 0.24, 1.07]}>
        <meshStandardMaterial
          color="#020617"
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Illuminated Cyan Guide Strip */}
      <mesh position={[0, 0.24, 1.1]}>
        <planeGeometry args={[0.9, 0.025]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Mailbox Pull Handle */}
      <mesh position={[0, -0.22, 1.08]}>
        <cylinderGeometry args={[0.045, 0.045, 0.14, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Signal Flag Mast */}
      <mesh position={[0.78, 0.28, 0.1]}>
        <cylinderGeometry args={[0.025, 0.025, 0.55, 12]} />
        <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Signal Flag - Mermail Blue Accent */}
      <mesh ref={flagRef} position={[0.81, 0.55, 0.1]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[0.03, 0.26, 0.42]} />
        <meshStandardMaterial
          color="#0ea5e9"
          roughness={0.3}
          metalness={0.4}
          emissive="#0ea5e9"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Support Pedestal Stand */}
      <mesh position={[0, -1.05, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 0.95, 20]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Base Plinth Ground Ring */}
      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.75, 32]} />
        <meshBasicMaterial color="#158F93" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

// Single Primary Opportunity Card: "Mermail Agent Skill — $500 USDC"
function PrimaryOpportunityCard() {
  const cardRef = useRef<THREE.Group>(null);
  const cardTexture = useMemo(() => createCardTexture(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cardRef.current) {
      // Clearly visible, organic floating animation (natural 6–10px screen motion)
      cardRef.current.position.y = 0.15 + Math.sin(t * 1.6) * 0.12;
      // Gentle natural yaw and roll drift
      cardRef.current.rotation.y = -0.05 + Math.sin(t * 0.8) * 0.05;
      cardRef.current.rotation.x = Math.sin(t * 1.0) * 0.03;
    }
  });

  return (
    <group ref={cardRef} position={[1.15, 0.15, 0.3]}>
      {/* Front Face: High-Resolution Canvas Texture */}
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[2.4, 1.5]} />
        <meshBasicMaterial map={cardTexture} transparent />
      </mesh>

      {/* Card Back Plate - Dark Slate Rounded Box */}
      <RoundedBox args={[2.42, 1.52, 0.04]} radius={0.08} smoothness={3}>
        <meshStandardMaterial
          color="#0b1322"
          metalness={0.4}
          roughness={0.4}
        />
      </RoundedBox>

      {/* Soft Ambient Rim Glow around Card */}
      <RoundedBox args={[2.46, 1.56, 0.02]} radius={0.09} smoothness={3} position={[0, 0, -0.01]}>
        <meshBasicMaterial color="#158F93" transparent opacity={0.35} />
      </RoundedBox>
    </group>
  );
}

// Ambient Quiet Particles (24 motes)
function QuietParticles({ count = 24 }: { count?: number }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      p[i3] = (Math.random() - 0.5) * 7.5;
      p[i3 + 1] = (Math.random() - 0.5) * 4.2;
      p[i3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.position.y = Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#7dd3fc"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// Scene Root with Smooth Mouse Parallax
function SceneContainer({ mousePosRef }: { mousePosRef: React.RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current && mousePosRef.current) {
      // Lerped subtle mouse parallax (max ~4.5 degrees)
      const targetRotY = mousePosRef.current.x * 0.09;
      const targetRotX = -mousePosRef.current.y * 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.06
      );
    }
  });

  return (
    <group ref={groupRef}>
      <CalmMailbox />
      <PrimaryOpportunityCard />
      <QuietParticles />
    </group>
  );
}

export function Hero3D() {
  const mousePosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize pointer coordinates -1 to +1 relative to window
      mousePosRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePosRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[400px] relative select-none">
      <Canvas
        frameloop="always"
        camera={{ position: [0, 0.15, 4.3], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        {/* Soft Studio Lighting */}
        <ambientLight intensity={1.1} color="#cbd5e1" />
        <directionalLight position={[4, 5, 4]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.9} color="#38bdf8" />
        <pointLight position={[0, 1.2, 2]} intensity={1.2} color="#158F93" />

        <Suspense fallback={null}>
          <SceneContainer mousePosRef={mousePosRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
