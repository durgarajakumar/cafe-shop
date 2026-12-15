import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useAurelleStore } from '../../store/useAurelleStore';

export function SanctuaryTourScene() {
  const { camera } = useThree();
  const smoothedProgress = useRef(0);
  const lookAtVec = useMemo(() => new THREE.Vector3(), []);

  // Smooth spline across 4 architectural zones:
  // 1. Espresso Bar -> 2. Velvet Salon -> 3. Sunlit Conservatory -> 4. Patisserie Counter
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 1.85, 5.2),
        new THREE.Vector3(-2.6, 1.65, 2.5),
        new THREE.Vector3(0.4, 1.75, 1.6),
        new THREE.Vector3(2.8, 1.8, -0.8),
        new THREE.Vector3(1.6, 1.6, -4.6),
        new THREE.Vector3(-1.8, 1.55, -5.6),
      ]),
    []
  );

  const lookAtCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.6, 1.15, 1.2),
        new THREE.Vector3(-2.2, 1.05, 0.2),
        new THREE.Vector3(0.2, 0.9, -1.2),
        new THREE.Vector3(3.6, 1.25, -2.5),
        new THREE.Vector3(-0.2, 1.05, -5.4),
        new THREE.Vector3(-2.8, 1.0, -5.6),
      ]),
    []
  );

  useFrame((_, delta) => {
    const targetProgress = useAurelleStore.getState().sanctuaryProgress;
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      THREE.MathUtils.clamp(targetProgress, 0, 1),
      4.5,
      delta
    );

    const pos = cameraCurve.getPointAt(smoothedProgress.current);
    const look = lookAtCurve.getPointAt(smoothedProgress.current);

    camera.position.copy(pos);
    lookAtVec.copy(look);
    camera.lookAt(lookAtVec);
  });

  const oakRibs = useMemo(() => {
    const items: number[] = [];
    for (let z = -6.5; z <= 5.5; z += 0.38) items.push(z);
    return items;
  }, []);

  return (
    <>
      <color attach="background" args={['#140F0D']} />
      <fog attach="fog" args={['#140F0D', 6, 19]} />

      <Environment preset="apartment" environmentIntensity={0.42} />

      {/* Warm Interior Ambient + Sunlit Arched Window Beams */}
      <ambientLight intensity={0.35} color="#E7DEC8" />
      <directionalLight
        position={[8, 7, -3]}
        intensity={2.1}
        color="#ffdba8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4.5, 2.8, 1.2]} intensity={8} distance={8} color="#ffc278" />
      <pointLight position={[0.2, 2.8, -0.5]} intensity={7} distance={8} color="#ffb966" />
      <pointLight position={[-2.6, 2.5, -5.5]} intensity={9} distance={8} color="#ffcf8c" />

      {/* Honed Travertine Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial color="#2a211b" roughness={0.45} metalness={0.05} />
      </mesh>

      {/* Ceiling Coffered Walnut Beams */}
      <mesh position={[0, 4.3, -1]}>
        <boxGeometry args={[16, 0.25, 18]} />
        <meshStandardMaterial color="#1b130f" roughness={0.8} />
      </mesh>

      {/* Left Fluted Oak Acoustic Wall & Curated Ceramic Shelves */}
      <group position={[-6.4, 0, 0]}>
        <mesh position={[-0.2, 2.15, -1]}>
          <boxGeometry args={[0.3, 4.3, 16]} />
          <meshStandardMaterial color="#221712" roughness={0.75} />
        </mesh>
        {oakRibs.map((z, i) => (
          <mesh key={i} position={[0, 2.15, z]}>
            <boxGeometry args={[0.08, 4.2, 0.12]} />
            <meshStandardMaterial color="#4a3325" roughness={0.55} />
          </mesh>
        ))}

        {/* Ceramic Gallery Shelves */}
        {[1.6, 2.35].map((y, idx) => (
          <group key={idx} position={[0.28, y, 1.2]}>
            <mesh>
              <boxGeometry args={[0.36, 0.04, 3.2]} />
              <meshStandardMaterial color="#C6A46C" metalness={0.75} roughness={0.3} />
            </mesh>
            {[-1.1, -0.4, 0.35, 1.05].map((vz, vi) => (
              <mesh key={vi} position={[0, 0.18, vz]} castShadow>
                <cylinderGeometry args={[0.09, 0.12, 0.32, 16]} />
                <meshStandardMaterial
                  color={vi % 2 === 0 ? '#E7DEC8' : '#C6A46C'}
                  roughness={0.45}
                  metalness={vi % 2 === 0 ? 0.05 : 0.6}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Right Limestone Arched Windows (The Sunlit Conservatory) */}
      <group position={[5.6, 0, -1]}>
        {[-3.8, -1.0, 1.8].map((zPos, i) => (
          <group key={i} position={[0, 0, zPos]}>
            {/* Limestone Pier */}
            <mesh position={[0, 2.15, -1.25]}>
              <boxGeometry args={[0.6, 4.3, 0.7]} />
              <meshStandardMaterial color="#E7DEC8" roughness={0.78} />
            </mesh>
            {/* Glowing Sunlit Window Plane */}
            <mesh position={[0.1, 2.15, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[1.9, 3.6]} />
              <meshStandardMaterial
                color="#fff1d6"
                emissive="#ffcf87"
                emissiveIntensity={1.25}
                roughness={0.2}
              />
            </mesh>
            {/* Volumetric Light Shaft */}
            <mesh position={[-1.9, 1.45, 0]} rotation={[0, 0, 0.48]}>
              <planeGeometry args={[2.4, 4.8]} />
              <meshBasicMaterial
                color="#ffdba1"
                transparent
                opacity={0.055}
                side={THREE.DoubleSide}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        ))}

        {/* Conservatory Olive Planter */}
        <group position={[-1.4, 0, -2.2]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.34, 0.8, 20]} />
            <meshStandardMaterial color="#E7DEC8" roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.06, 0.9, 8]} />
            <meshStandardMaterial color="#594a3c" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.75, 0]} castShadow>
            <icosahedronGeometry args={[0.48, 1]} />
            <meshStandardMaterial color="#4E5845" roughness={0.85} />
          </mesh>
          <mesh position={[0.25, 1.55, 0.18]} castShadow>
            <icosahedronGeometry args={[0.32, 1]} />
            <meshStandardMaterial color="#5c6852" roughness={0.85} />
          </mesh>
        </group>
      </group>

      {/* VIGNETTE 1: THE ESPRESSO BAR (x: -4.6, z: 1.2) */}
      <group position={[-4.5, 0, 1.2]}>
        {/* Veined Travertine Monolith Counter */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 1.1, 3.6]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.12, 0]}>
          <boxGeometry args={[1.38, 0.06, 3.72]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.22} metalness={0.08} />
        </mesh>
        {/* Brushed Brass Espresso Machine Silhouette */}
        <mesh position={[0, 1.38, -0.3]} castShadow>
          <boxGeometry args={[0.58, 0.48, 1.05]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.24} metalness={0.88} />
        </mesh>
        {/* Group Heads */}
        {[-0.25, 0.25].map((gz, i) => (
          <mesh key={i} position={[0.34, 1.36, -0.3 + gz]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 16]} />
            <meshStandardMaterial color="#1E1714" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
        {/* Brass Pendant Trio */}
        {[-1.0, 0, 1.0].map((pz, i) => (
          <group key={i} position={[0.1, 2.75, pz]}>
            <mesh position={[0, 0.7, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 1.4, 8]} />
              <meshStandardMaterial color="#C6A46C" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.14, 18, 18]} />
              <meshStandardMaterial
                color="#ffe5b4"
                emissive="#ffbb66"
                emissiveIntensity={2.0}
                roughness={0.15}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* VIGNETTE 2: THE VELVET SALON (x: 0.2, z: -1.2) */}
      <group position={[0.2, 0, -1.2]}>
        {/* Curved Bouclé Banquette Arc */}
        <mesh position={[0, 0.36, -0.7]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <torusGeometry args={[1.55, 0.34, 14, 32, Math.PI]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.92} />
        </mesh>
        {/* Veined Travertine Pedestal Table */}
        <mesh position={[0, 0.36, 0.15]} castShadow>
          <cylinderGeometry args={[0.14, 0.24, 0.72, 18]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.35} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0.74, 0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[0.78, 0.78, 0.06, 28]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.24} />
        </mesh>
        {/* Table Candle & Espresso Cup */}
        <mesh position={[0.15, 0.84, 0.12]}>
          <cylinderGeometry args={[0.04, 0.04, 0.14, 12]} />
          <meshStandardMaterial
            color="#fff0d4"
            emissive="#ffaa44"
            emissiveIntensity={1.6}
            roughness={0.3}
          />
        </mesh>
        {/* Sculptural Brass Floor Lamp */}
        <mesh position={[1.7, 1.0, -0.5]}>
          <cylinderGeometry args={[0.02, 0.03, 2.0, 12]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[1.7, 2.02, -0.5]}>
          <sphereGeometry args={[0.18, 18, 18]} />
          <meshStandardMaterial
            color="#ffe5b4"
            emissive="#ffbb66"
            emissiveIntensity={2.0}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* VIGNETTE 4: THE PATISSERIE COUNTER (x: -2.8, z: -5.6) */}
      <group position={[-2.8, 0, -5.6]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 1.0, 1.1]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.03, 0]}>
          <boxGeometry args={[3.3, 0.06, 1.18]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.18} />
        </mesh>

        {/* Glass Cloches & Patisserie Entremets */}
        {[-0.95, 0, 0.95].map((cx, i) => (
          <group key={i} position={[cx, 1.06, 0]}>
            {/* Brass Cake Stand */}
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.24, 0.16, 0.08, 20]} />
              <meshStandardMaterial color="#C6A46C" metalness={0.88} roughness={0.25} />
            </mesh>
            {/* Entremet Pastry */}
            <mesh position={[0, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.14, 0.12, 20]} />
              <meshStandardMaterial
                color={i === 0 ? '#5c331c' : i === 1 ? '#b8763e' : '#a83642'}
                roughness={0.25}
              />
            </mesh>
            {/* Glass Cloche */}
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.21, 0.23, 0.34, 24]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.9}
                transparent
                roughness={0.05}
                ior={1.48}
                thickness={0.05}
              />
            </mesh>
          </group>
        ))}
      </group>

      <ContactShadows position={[0, 0.01, -1]} opacity={0.4} scale={20} blur={2.2} far={4} />
    </>
  );
}
