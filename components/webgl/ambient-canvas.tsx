"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type PointerState = {
  x: number;
  y: number;
};

type SceneProps = {
  scrollProgress: number;
  pointer: PointerState;
};

export function AmbientCanvas() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );

      setScrollProgress(window.scrollY / maxScroll);
    };

    const updatePointer = (event: MouseEvent) => {
      setPointer({
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("mousemove", updatePointer);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("mousemove", updatePointer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.82,
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 8], fov: 32 }}
      >
        <Scene scrollProgress={scrollProgress} pointer={pointer} />
      </Canvas>
    </div>
  );
}

function Scene({ scrollProgress, pointer }: SceneProps) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!rigRef.current) return;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      pointer.x * 0.08 + scrollProgress * 0.1,
      0.045,
    );

    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      -pointer.y * 0.05,
      0.045,
    );

    rigRef.current.position.x = THREE.MathUtils.lerp(
      rigRef.current.position.x,
      pointer.x * 0.18,
      0.04,
    );

    rigRef.current.position.y = THREE.MathUtils.lerp(
      rigRef.current.position.y,
      -scrollProgress * 1.1 + pointer.y * 0.12,
      0.04,
    );
  });

  return (
    <group ref={rigRef}>
      <ParticleField scrollProgress={scrollProgress} />
      <FloatingFrames scrollProgress={scrollProgress} pointer={pointer} />
    </group>
  );
}

function ParticleField({ scrollProgress }: { scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 1000;
    const array = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const i = index * 3;
      const radius = 2.2 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      array[i] = radius * Math.sin(phi) * Math.cos(theta);
      array[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      array[i + 2] = (Math.random() - 0.5) * 4.5;
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.elapsedTime * 0.06;

    pointsRef.current.rotation.z = time + scrollProgress * 0.85;
    pointsRef.current.rotation.x = Math.sin(time * 0.7) * 0.08;
    pointsRef.current.position.z = THREE.MathUtils.lerp(
      pointsRef.current.position.z,
      -scrollProgress * 0.6,
      0.035,
    );
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
  <bufferAttribute attach="attributes-position" args={[positions, 3]} />
</bufferGeometry>
      <pointsMaterial
        color="#000000"
        size={0.022}
        transparent
        opacity={0.08}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingFrames({
  scrollProgress,
  pointer,
}: {
  scrollProgress: number;
  pointer: PointerState;
}) {
  const groupsRef = useRef<Array<THREE.Group | null>>([]);

  const frames = useMemo(
    () => [
      {
        width: 4.2,
        height: 5.6,
        x: -1.8,
        y: 1.3,
        z: -1.8,
        rotation: -0.16,
        scroll: 1.25,
        tilt: 0.05,
      },
      {
        width: 5.1,
        height: 3.4,
        x: 1.7,
        y: 0.15,
        z: -2.2,
        rotation: 0.08,
        scroll: 0.85,
        tilt: -0.04,
      },
      {
        width: 2.8,
        height: 4.1,
        x: 2.05,
        y: -1.75,
        z: -1.4,
        rotation: 0.12,
        scroll: 1.5,
        tilt: 0.03,
      },
    ],
    [],
  );

  const edgeGeometries = useMemo(
    () =>
      frames.map(
        (frame) =>
          new THREE.EdgesGeometry(new THREE.PlaneGeometry(frame.width, frame.height)),
      ),
    [frames],
  );

  useEffect(() => {
    return () => {
      edgeGeometries.forEach((geometry) => geometry.dispose());
    };
  }, [edgeGeometries]);

  useFrame((state) => {
    const time = state.clock.elapsedTime * 0.18;

    groupsRef.current.forEach((group, index) => {
      if (!group) return;

      const frame = frames[index];
      const drift = time + index * 1.7;

      const targetX =
        frame.x + pointer.x * (index % 2 === 0 ? 0.22 : -0.18);

      const targetY =
        frame.y -
        scrollProgress * frame.scroll +
        Math.sin(drift) * 0.14 +
        pointer.y * 0.08;

      const targetRotation =
        frame.rotation +
        Math.sin(drift * 0.9) * 0.03 +
        scrollProgress * frame.tilt;

      group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 0.04);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 0.04);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotation, 0.04);
    });
  });

  return (
    <>
      {frames.map((frame, index) => (
        <group
          key={`${frame.width}-${frame.height}-${index}`}
          ref={(node) => {
            groupsRef.current[index] = node;
          }}
          position={[frame.x, frame.y, frame.z]}
          rotation={[0, 0, frame.rotation]}
        >
          <mesh>
            <planeGeometry args={[frame.width, frame.height]} />
            <meshBasicMaterial
              color="#000000"
              transparent
              opacity={0.014}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          <lineSegments geometry={edgeGeometries[index]}>
            <lineBasicMaterial
              color="#000000"
              transparent
              opacity={0.085}
              depthWrite={false}
            />
          </lineSegments>
        </group>
      ))}
    </>
  );
}