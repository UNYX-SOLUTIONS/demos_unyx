'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function AirflowParticles({ count = 80, speed = 0.3, color = '#0EA5E9', size = 0.15 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4;
      
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    
    return { positions: arr, velocities };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    
    const positionsArray = pointsRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      positionsArray[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.002 * speed;
      positionsArray[i * 3 + 1] += Math.cos(Date.now() * 0.001 + i * 1.5) * 0.002 * speed;
      positionsArray[i * 3 + 2] += Math.sin(Date.now() * 0.001 + i * 2) * 0.001 * speed;
      
      if (positionsArray[i * 3] > 4) positionsArray[i * 3] = -4;
      if (positionsArray[i * 3] < -4) positionsArray[i * 3] = 4;
      if (positionsArray[i * 3 + 1] > 3) positionsArray[i * 3 + 1] = -3;
      if (positionsArray[i * 3 + 1] < -3) positionsArray[i * 3 + 1] = 3;
      if (positionsArray[i * 3 + 2] > 2) positionsArray[i * 3 + 2] = -2;
      if (positionsArray[i * 3 + 2] < -2) positionsArray[i * 3 + 2] = 2;
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y += 0.0001 * speed;
    pointsRef.current.rotation.x += 0.00005 * speed;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} itemSize={3} array={positions.positions} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FlowLines({ count = 12, color = '#075985' }) {
  const linesRef = useRef<THREE.Group>(null);
  const curves = useMemo(() => {
    const curves: THREE.CatmullRomCurve3[] = [];
    
    for (let i = 0; i < count; i++) {
      const points = [];
      const segments = 20;
      const startX = (Math.random() - 0.5) * 6;
      const startY = (Math.random() - 0.5) * 4;
      const startZ = (Math.random() - 0.5) * 3;
      
      for (let j = 0; j <= segments; j++) {
        const t = j / segments;
        const x = startX + Math.sin(t * Math.PI * 4 + i) * 1.5;
        const y = startY + Math.cos(t * Math.PI * 3 + i * 1.3) * 1;
        const z = startZ + Math.sin(t * Math.PI * 2 + i * 0.7) * 0.5;
        points.push(new THREE.Vector3(x, y, z));
      }
      
      curves.push(new THREE.CatmullRomCurve3(points));
    }
    
    return curves;
  }, [count]);

  useFrame((_, delta) => {
    if (!linesRef.current) return;
    linesRef.current.rotation.y += 0.0002;
    linesRef.current.rotation.x += 0.0001;
  });

  return (
    <group ref={linesRef}>
      {curves.map((curve, i) => (
        <LineCurve key={i} curve={curve} color={color} />
      ))}
    </group>
  );
}

function LineCurve({ curve, color }: { curve: THREE.CatmullRomCurve3; color: string }) {
  const lineRef = useRef<THREE.Line>(null);
  const points = useMemo(() => curve.getPoints(50), [curve]);
  
  useFrame(() => {
    if (!lineRef.current) return;
    const positions = lineRef.current.geometry.attributes.position.array;
    const newPoints = curve.getPoints(50);
    
    for (let i = 0; i < newPoints.length; i++) {
      const offset = Math.sin(Date.now() * 0.002 + i * 0.2) * 0.02;
      positions[i * 3] = newPoints[i].x + offset;
      positions[i * 3 + 1] = newPoints[i].y + offset;
      positions[i * 3 + 2] = newPoints[i].z;
    }
    
    lineRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <line ref={lineRef as any}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          itemSize={3}
          array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.3}
        linewidth={1}
      />
    </line>
  );
}

export function AirflowCanvas({ className = '', style = {} }) {
  return (
    <Canvas
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: false }}
      shadows={false}
    >
      <color attach="background" args={['#FFFFFF']} />
      <fog attach="fog" args={['#F1F8FC', 5, 15]} />
      
      <ambientLight color="#FFFFFF" intensity={0.6} />
      <directionalLight position={[5, 5, 5]} color="#BAE6FD" intensity={0.4} />
      <directionalLight position={[-5, -5, -5]} color="#0EA5E9" intensity={0.2} />
      
      <AirflowParticles count={100} speed={0.4} color="#0EA5E9" size={0.12} />
      <AirflowParticles count={60} speed={0.6} color="#075985" size={0.08} />
      <FlowLines count={8} color="#075985" />
    </Canvas>
  );
}

export function HeroAnimation({ className = '', style = {} }) {
  return (
    <Canvas
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      camera={{ position: [0, 0, 10], fov: 40 }}
      gl={{ alpha: true, antialias: true }}
      shadows={false}
    >
      <color attach="background" args={['#FFFFFF']} />
      
      <ambientLight color="#FFFFFF" intensity={0.8} />
      <directionalLight position={[5, 10, 5]} color="#BAE6FD" intensity={0.5} />
      <directionalLight position={[-5, 5, -5]} color="#0EA5E9" intensity={0.3} />
      
      <HVACUnit position={[-2.5, -1, 0]} scale={1.2} />
      <HVACUnit position={[2.5, 1, -1]} scale={0.9} rotation={[0, 0.5, 0]} />
      
      <AirflowParticles count={120} speed={0.3} color="#0EA5E9" size={0.15} />
      <FlowLines count={10} color="#075985" />
    </Canvas>
  );
}

function HVACUnit({ position = [0, 0, 0] as [number, number, number], scale = 1, rotation = [0, 0, 0] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const fanRef = useRef<THREE.Mesh>(null);
  
  useFrame((_, delta) => {
    if (fanRef.current) {
      fanRef.current.rotation.z += delta * 3;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 1.5, 1.5]} />
        <meshStandardMaterial 
          color="#F1F8FC" 
          roughness={0.7} 
          metalness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>
      
      <mesh position={[0, 0, 0.76]} ref={fanRef} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
        <meshStandardMaterial 
          color="#075985" 
          roughness={0.3} 
          metalness={0.5}
        />
      </mesh>
      
      <mesh position={[0, 0, -0.76]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.05, 12]} />
        <meshStandardMaterial 
          color="#BAE6FD" 
          roughness={0.5} 
          metalness={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      <mesh position={[0, 0.7, 0]} scale={[0.8, 0.1, 0.8]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#082F49" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function DashboardChartAnimation({ className = '', style = {} }) {
  return (
    <Canvas
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      camera={{ position: [0, 0, 12], fov: 30 }}
      gl={{ alpha: true, antialias: true }}
      shadows={false}
    >
      <color attach="background" args={['#FFFFFF']} />
      
      <ambientLight color="#FFFFFF" intensity={0.7} />
      <directionalLight position={[5, 10, 5]} color="#BAE6FD" intensity={0.4} />
      
      <ChartBars />
      
      <FloatingDataPoints />
    </Canvas>
  );
}

function ChartBars() {
  const barsRef = useRef<THREE.Group>(null);
  const barData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      height: 0.5 + Math.random() * 2.5,
      targetHeight: 0.5 + Math.random() * 2.5,
      x: (i - 5.5) * 0.7,
      delay: i * 100,
    }));
  }, []);

  useFrame((_, delta) => {
    if (!barsRef.current) return;
    
    barsRef.current.children.forEach((bar, i) => {
      const data = barData[i];
      if (bar instanceof THREE.Mesh && bar.scale) {
        bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, data.targetHeight, delta * 2);
        
        if (Math.abs(bar.scale.y - data.targetHeight) < 0.02) {
          data.targetHeight = 0.5 + Math.random() * 2.5;
        }
      }
    });
    
    barsRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={barsRef}>
      {barData.map((data, i) => (
        <mesh key={i} position={[data.x, 0, 0]}>
          <boxGeometry args={[0.5, 1, 0.5]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#075985' : i % 3 === 1 ? '#0EA5E9' : '#BAE6FD'}
            roughness={0.4}
            metalness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}




function FloatingDataPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame(() => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3 + 1] += Math.sin(Date.now() * 0.001 + i) * 0.001;
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y += 0.0002;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={50}
          itemSize={3}
          array={new Float32Array(
            Array.from({ length: 50 }, () => [
              (Math.random() - 0.5) * 7,
              (Math.random() - 0.5) * 3,
              (Math.random() - 0.5) * 2,
            ]).flat()
          )}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#0EA5E9"
        size={0.05}
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}


