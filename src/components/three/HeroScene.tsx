import { useCallback, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function OrbitingForm() {
  const formRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!formRef.current) return;
    formRef.current.rotation.y += delta * 0.12;
    formRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.055;
  });

  return (
    <group ref={formRef}>
      <mesh>
        <icosahedronGeometry args={[1.16, 1]} />
        <meshPhysicalMaterial color="#315c72" metalness={0.42} roughness={0.24} clearcoat={0.55} />
      </mesh>
      <mesh scale={1.006}>
        <icosahedronGeometry args={[1.16, 1]} />
        <meshBasicMaterial color="#73ead4" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2.8, 0.15, 0]}>
        <torusGeometry args={[1.72, 0.008, 8, 180]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[0.3, Math.PI / 2.2, 0.82]}>
        <torusGeometry args={[1.92, 0.007, 8, 180]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.38} />
      </mesh>
      <mesh position={[1.62, 0.48, 0.1]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial color="#8df4df" emissive="#155c5a" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-1.45, -0.62, 0.2]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#c4a4ff" emissive="#37245f" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

export function HeroScene({ onFailure, isVisible }: { onFailure: () => void; isVisible: boolean }) {
  const handleCreated = useCallback(({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
    const canvas = gl.domElement;
    const onLost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener("webglcontextlost", onLost, { once: true });
  }, [onFailure]);

  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 38 }}
      dpr={[1, 1.25]}
      frameloop={isVisible ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={handleCreated}
      aria-hidden="true"
    >
      <ambientLight intensity={0.72} />
      <pointLight position={[4, 5, 5]} color="#8df4df" intensity={22} />
      <pointLight position={[-4, -3, -2]} color="#a78bfa" intensity={12} />
      <OrbitingForm />
    </Canvas>
  );
}
