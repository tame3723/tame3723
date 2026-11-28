import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
}

const Particles: React.FC<ParticlesProps> = ({ count = 60 }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Generate initial particle positions and random velocity vectors
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = [];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 35;
      pos[i3 + 1] = (Math.random() - 0.5) * 28;
      pos[i3 + 2] = (Math.random() - 0.5) * 20;

      vel.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    return [pos, vel];
  }, [count]);

  const maxConnections = count * 3;
  const [linePositions, lineColors] = useMemo(() => {
    return [
      new Float32Array(maxConnections * 6),
      new Float32Array(maxConnections * 6),
    ];
  }, [maxConnections]);

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    return geom;
  }, [linePositions, lineColors]);

  useFrame((state) => {
    if (!pointsRef.current || document.hidden) return;

    // Subtle camera parallax based on mouse
    const targetX = state.mouse.x * 2.2;
    const targetY = state.mouse.y * 2.2;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.03;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.03;

    // React to scroll depth
    const scrollY = window.scrollY || 0;
    state.camera.position.z = 18 - Math.min(scrollY * 0.003, 5);

    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    let lineIdx = 0;
    let colorIdx = 0;
    const maxDistSq = 4.8 * 4.8; // 23.04

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      pos[i3] += velocities[i].x;
      pos[i3 + 1] += velocities[i].y;
      pos[i3 + 2] += velocities[i].z;

      // Bounce within bounds
      if (Math.abs(pos[i3]) > 18) velocities[i].x *= -1;
      if (Math.abs(pos[i3 + 1]) > 14) velocities[i].y *= -1;
      if (Math.abs(pos[i3 + 2]) > 10) velocities[i].z *= -1;

      // Connect nearby particles using fast distance-squared check
      for (let j = i + 1; j < count; j++) {
        const j3 = j * 3;
        const dx = pos[i3] - pos[j3];
        const dy = pos[i3 + 1] - pos[j3 + 1];
        const dz = pos[i3 + 2] - pos[j3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq && lineIdx < maxConnections * 6 - 6) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / 4.8) * 0.35;

          linePositions[lineIdx++] = pos[i3];
          linePositions[lineIdx++] = pos[i3 + 1];
          linePositions[lineIdx++] = pos[i3 + 2];

          linePositions[lineIdx++] = pos[j3];
          linePositions[lineIdx++] = pos[j3 + 1];
          linePositions[lineIdx++] = pos[j3 + 2];

          // Cyan / Teal connection colors
          lineColors[colorIdx++] = 0.02 * alpha;
          lineColors[colorIdx++] = 0.71 * alpha;
          lineColors[colorIdx++] = 0.83 * alpha;

          lineColors[colorIdx++] = 0.02 * alpha;
          lineColors[colorIdx++] = 0.71 * alpha;
          lineColors[colorIdx++] = 0.83 * alpha;
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    if (linesRef.current) {
      lineGeometry.setDrawRange(0, lineIdx / 3);
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#06B6D4"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <gridHelper
        args={[50, 24, '#1E1E24', '#111114']}
        position={[0, -10, 0]}
        rotation={[0.1, 0, 0]}
      />
    </>
  );
};

export const ParticleField: React.FC = () => {
  const [particleCount, setParticleCount] = useState(60);

  useEffect(() => {
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
    setParticleCount(isMobile ? 28 : 65);
  }, []);

  return (
    <div
      className="three-canvas-container fixed inset-0 pointer-events-none -z-10 opacity-70"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 18], fov: 55 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <Particles count={particleCount} />
      </Canvas>
    </div>
  );
};
