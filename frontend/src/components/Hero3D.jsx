/**
 * Hero3D — React Three Fiber scene for the hero section.
 * Features: Floating geometric meshes, particle field, orbital rings.
 * Designed to be visually stunning but performant (mobile-friendly).
 */
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Stars } from "@react-three/drei";
import * as THREE from "three";

// Floating icosahedron — main hero shape
function FloatingCore() {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[1.2, 2]} />
        <MeshDistortMaterial
          color="#00D9FF"
          roughness={0.1}
          metalness={0.8}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.85}
          wireframe={false}
        />
      </mesh>
      {/* Wireframe overlay for depth */}
      <mesh>
        <icosahedronGeometry args={[1.25, 2]} />
        <meshBasicMaterial color="#00D9FF" wireframe transparent opacity={0.15} />
      </mesh>
    </Float>
  );
}

// Orbital torus rings
function OrbitalRing({ radius, tubeRadius, rotation, speed }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x += speed * 0.5;
    ref.current.rotation.z += speed * 0.3;
  });
  return (
    <Torus
      ref={ref}
      args={[radius, tubeRadius, 16, 80]}
      rotation={rotation}
    >
      <meshBasicMaterial color="#00D9FF" transparent opacity={0.2} wireframe />
    </Torus>
  );
}

// Floating particle field
function ParticleField() {
  const points = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00D9FF" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

// Ambient energy sphere (background glow)
function EnergyField() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
      ref.current.rotation.x = state.clock.elapsedTime * 0.07;
    }
  });
  return (
    <Sphere ref={ref} args={[3, 32, 32]}>
      <meshBasicMaterial color="#FF6B35" wireframe transparent opacity={0.04} />
    </Sphere>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}         // Limit pixel ratio for mobile perf
        performance={{ min: 0.5 }} // Auto-degrade on slow devices
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#00D9FF" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#FF6B35" />
        <spotLight position={[0, 8, 0]} intensity={0.5} color="#00A8C8" />

        {/* Scene Objects */}
        <Stars radius={30} depth={15} count={800} factor={2} saturation={0.5} fade speed={0.5} />
        <FloatingCore />
        <OrbitalRing radius={2.2} tubeRadius={0.008} rotation={[Math.PI / 3, 0, 0]} speed={0.003} />
        <OrbitalRing radius={2.6} tubeRadius={0.006} rotation={[-Math.PI / 4, Math.PI / 6, 0]} speed={0.002} />
        <OrbitalRing radius={3.0} tubeRadius={0.005} rotation={[0, Math.PI / 5, Math.PI / 8]} speed={0.001} />
        <ParticleField />
        <EnergyField />
      </Canvas>
    </div>
  );
}
