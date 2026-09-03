'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VIOLET = new THREE.Color('#7c3aed');
const CYAN = new THREE.Color('#06b6d4');

function ParticlesWithLines({ count = 80 }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const linesRef = useRef<THREE.LineSegments>(null!);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const { particles, colors } = useMemo(() => {
    const temp = [];
    const colorArray = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const t = {
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 10
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
        speed: 0.01 + Math.random() * 0.02,
        offset: Math.random() * Math.PI * 2,
        scale: 0.02 + Math.random() * 0.04,
      };
      temp.push(t);
      
      const mixedColor = Math.random() > 0.5 ? VIOLET : CYAN;
      mixedColor.toArray(colorArray, i * 3);
    }
    return { particles: temp, colors: colorArray };
  }, [count]);

  const lineGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const positions = useMemo(() => new Float32Array(count * count * 3), [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    let lineIndex = 0;

    particles.forEach((particle, i) => {
      particle.position.add(particle.velocity);
      
      if (particle.position.x > 7.5) particle.position.x = -7.5;
      if (particle.position.x < -7.5) particle.position.x = 7.5;
      if (particle.position.y > 7.5) particle.position.y = -7.5;
      if (particle.position.y < -7.5) particle.position.y = 7.5;
      if (particle.position.z > 5) particle.position.z = -5;
      if (particle.position.z < -5) particle.position.z = 5;

      const px = particle.position.x + Math.sin(time * particle.speed + particle.offset) * 0.5;
      const py = particle.position.y + Math.cos(time * particle.speed + particle.offset) * 0.5;
      const pz = particle.position.z + Math.sin(time * particle.speed * 0.5 + particle.offset) * 0.3;

      dummy.position.set(px, py, pz);
      dummy.scale.setScalar(particle.scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);

      for (let j = i + 1; j < count; j++) {
        const p2 = particles[j];
        const p2x = p2.position.x + Math.sin(time * p2.speed + p2.offset) * 0.5;
        const p2y = p2.position.y + Math.cos(time * p2.speed + p2.offset) * 0.5;
        const p2z = p2.position.z + Math.sin(time * p2.speed * 0.5 + p2.offset) * 0.3;
        
        const distSq = (px - p2x) ** 2 + (py - p2y) ** 2 + (pz - p2z) ** 2;
        
        if (distSq < 4) {
          positions[lineIndex++] = px;
          positions[lineIndex++] = py;
          positions[lineIndex++] = pz;
          positions[lineIndex++] = p2x;
          positions[lineIndex++] = p2y;
          positions[lineIndex++] = p2z;
        }
      }
    });
    
    mesh.current.instanceMatrix.needsUpdate = true;
    
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(positions.subarray(0, lineIndex), 3));
    lineGeometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial transparent opacity={0.8} />
        <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      </instancedMesh>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#a78bfa" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function GlowOrbs() {
  const group = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (group.current) {
      group.current.children.forEach((child, i) => {
        child.position.y = Math.sin(time * 0.2 + i * 2) * 2;
        child.position.x = Math.cos(time * 0.15 + i * 1.5) * 3;
        child.position.z = Math.sin(time * 0.1 + i) * 1.5 - 3;
      });
    }
  });

  return (
    <group ref={group}>
      <mesh position={[-4, 0, -3]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[4, 2, -5]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, -3, -4]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function ParticleField() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ParticlesWithLines count={80} />
        <GlowOrbs />
      </Canvas>
    </div>
  );
}
