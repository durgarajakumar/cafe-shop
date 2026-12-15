import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useAurelleStore } from '../../store/useAurelleStore';

function GoldenDustMotes({ count = 130, night = false }: { count?: number; night?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = Math.random() * 6 + 0.2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 + 1;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = Math.sin(t * 0.05) * 0.08;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={night ? 0.045 : 0.038}
        color={night ? '#f3cf8a' : '#d8b67b'}
        transparent
        opacity={night ? 0.65 : 0.52}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OlivePlanter({ position }: { position: [number, number, number] }) {
  const leafClusters = useMemo(
    () => [
      [0, 1.85, 0, 0.42],
      [-0.25, 1.65, 0.15, 0.32],
      [0.26, 1.72, -0.1, 0.34],
      [0.08, 2.08, 0.12, 0.28],
      [-0.14, 1.98, -0.18, 0.26],
    ] as [number, number, number, number][],
    []
  );

  return (
    <group position={position}>
      {/* Fluted Travertine Planter */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.36, 0.9, 24]} />
        <meshStandardMaterial color="#E7DEC8" roughness={0.78} metalness={0.05} />
      </mesh>
      {/* Brass Rim */}
      <mesh position={[0, 0.9, 0]}>
        <torusGeometry args={[0.45, 0.018, 12, 32]} />
        <meshStandardMaterial color="#C6A46C" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.87, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.43, 24]} />
        <meshStandardMaterial color="#2a211b" roughness={0.95} />
      </mesh>
      {/* Gnarled Olive Trunk */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 0.95, 10]} />
        <meshStandardMaterial color="#594a3c" roughness={0.9} />
      </mesh>
      <mesh position={[0.1, 1.6, 0.05]} rotation={[0.1, 0, -0.45]} castShadow>
        <cylinderGeometry args={[0.025, 0.04, 0.45, 8]} />
        <meshStandardMaterial color="#594a3c" roughness={0.9} />
      </mesh>
      <mesh position={[-0.12, 1.55, -0.04]} rotation={[-0.15, 0, 0.48]} castShadow>
        <cylinderGeometry args={[0.025, 0.04, 0.42, 8]} />
        <meshStandardMaterial color="#594a3c" roughness={0.9} />
      </mesh>

      {/* Tuscan Olive Canopy */}
      <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.04}>
        <group>
          {leafClusters.map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]} castShadow>
              <icosahedronGeometry args={[r, 1]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#4E5845' : '#5f6a54'}
                roughness={0.82}
                metalness={0.02}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

export function ArchitecturalFacade({ mode = 'golden' }: { mode?: 'golden' | 'night' }) {
  const isEntering = useAurelleStore((s) => s.isEntering);
  const hasEntered = useAurelleStore((s) => s.hasEntered);
  const finishEntrance = useAurelleStore((s) => s.finishEntrance);

  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const enterProgress = useRef(0);
  const completedRef = useRef(false);
  const { camera, pointer } = useThree();

  const isNight = mode === 'night';

  // Fluted walnut vertical slats on facade
  const walnutSlats = useMemo(() => {
    const offsets: number[] = [];
    for (let x = -4.8; x <= -2.0; x += 0.18) offsets.push(x);
    for (let x = 2.0; x <= 4.8; x += 0.18) offsets.push(x);
    return offsets;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (mode === 'golden') {
      if (isEntering) {
        enterProgress.current = Math.min(1, enterProgress.current + delta * 0.48);
        const eased = 1 - Math.pow(1 - enterProgress.current, 3);

        // Part glass entrance doors smoothly
        if (leftDoorRef.current && rightDoorRef.current) {
          leftDoorRef.current.rotation.y = -eased * 1.38;
          rightDoorRef.current.rotation.y = eased * 1.38;
        }

        // Dolly camera smoothly across the threshold into glowing interior
        camera.position.z = THREE.MathUtils.lerp(8.6, -1.6, eased);
        camera.position.y = THREE.MathUtils.lerp(1.85, 1.55, eased);
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.08);
        camera.lookAt(0, 1.45, -4);

        if (enterProgress.current >= 0.99 && !completedRef.current) {
          completedRef.current = true;
          finishEntrance();
        }
      } else if (!hasEntered) {
        // Gentle golden-hour breathing & subtle mouse parallax
        const targetX = pointer.x * 0.35;
        const targetY = 1.85 + pointer.y * 0.16;
        const targetZ = 8.4 - Math.sin(t * 0.3) * 0.28;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
        camera.lookAt(0, 1.65, 0);
      }
    } else {
      // Nocturne Finale gentle ambient sway
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.4, 0.03);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.9 + pointer.y * 0.15, 0.03);
      camera.lookAt(0, 1.75, 0);
    }
  });

  return (
    <>
      <color attach="background" args={[isNight ? '#0B0807' : '#18120E']} />
      <fog attach="fog" args={[isNight ? '#0B0807' : '#1D1510', 9, 26]} />

      <Environment preset={isNight ? 'night' : 'sunset'} environmentIntensity={isNight ? 0.25 : 0.55} />

      {/* Golden Hour Key Light or Cool Moonlit Rim */}
      <directionalLight
        position={isNight ? [-5, 7, 6] : [7, 6.5, 7]}
        intensity={isNight ? 0.45 : 2.3}
        color={isNight ? '#6e7c96' : '#f7c88a'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <ambientLight intensity={isNight ? 0.18 : 0.36} color="#E7DEC8" />

      {/* Warm Glowing Interior Spill Lights */}
      <pointLight position={[0, 2.7, -2.5]} intensity={isNight ? 18 : 14} distance={12} color="#ffb969" />
      <pointLight position={[-1.8, 2.2, -1.8]} intensity={isNight ? 10 : 7} distance={9} color="#f2a95c" />
      <pointLight position={[1.8, 2.2, -1.8]} intensity={isNight ? 10 : 7} distance={9} color="#f2a95c" />

      {/* Architectural Uplights on Exterior Facade */}
      <spotLight
        position={[-2.6, 0.2, 1.2]}
        angle={0.55}
        penumbra={0.8}
        intensity={isNight ? 12 : 6}
        distance={8}
        color="#f5c078"
      />
      <spotLight
        position={[2.6, 0.2, 1.2]}
        angle={0.55}
        penumbra={0.8}
        intensity={isNight ? 12 : 6}
        distance={8}
        color="#f5c078"
      />

      {/* Exterior Travertine Forecourt Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 36]} />
        <meshStandardMaterial
          color={isNight ? '#1b1512' : '#d5c7b2'}
          roughness={isNight ? 0.65 : 0.72}
          metalness={0.05}
        />
      </mesh>

      {/* Stepped Limestone Threshold */}
      <mesh position={[0, 0.06, 0.4]} receiveShadow>
        <boxGeometry args={[5.4, 0.12, 2.2]} />
        <meshStandardMaterial color="#E7DEC8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.14, -0.3]} receiveShadow>
        <boxGeometry args={[4.4, 0.1, 1.6]} />
        <meshStandardMaterial color="#EFE7D8" roughness={0.65} />
      </mesh>

      {/* Main Limestone Facade Wall (Left & Right Piers + Upper Architrave) */}
      <group>
        {/* Left & Right Limestone Piers */}
        <mesh position={[-3.45, 2.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 5.2, 0.7]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.78} />
        </mesh>
        <mesh position={[3.45, 2.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 5.2, 0.7]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.78} />
        </mesh>

        {/* Upper Limestone Entablature */}
        <mesh position={[0, 4.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[10.8, 1.7, 0.75]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.75} />
        </mesh>

        {/* Brushed Brass Cornice Band */}
        <mesh position={[0, 5.22, 0.06]}>
          <boxGeometry args={[11.1, 0.12, 0.85]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.25} metalness={0.88} />
        </mesh>
        <mesh position={[0, 3.5, 0.06]}>
          <boxGeometry args={[10.85, 0.08, 0.82]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.28} metalness={0.86} />
        </mesh>

        {/* Fluted Walnut Paneling Ribs */}
        {walnutSlats.map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 1.75, 0.37]} castShadow>
            <boxGeometry args={[0.075, 3.4, 0.08]} />
            <meshStandardMaterial color="#36241B" roughness={0.55} metalness={0.08} />
          </mesh>
        ))}

        {/* Portal Brushed Brass Frame */}
        <mesh position={[-1.53, 1.75, 0.05]}>
          <boxGeometry args={[0.09, 3.5, 0.84]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[1.53, 1.75, 0.05]}>
          <boxGeometry args={[0.09, 3.5, 0.84]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[0, 3.46, 0.05]}>
          <boxGeometry args={[3.15, 0.09, 0.84]} />
          <meshStandardMaterial color="#C6A46C" roughness={0.22} metalness={0.9} />
        </mesh>

        {/* Illuminated Brass Plaque Above Door */}
        <mesh position={[0, 3.92, 0.4]}>
          <boxGeometry args={[1.9, 0.34, 0.04]} />
          <meshStandardMaterial color="#1E1714" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0, 3.92, 0.425]}>
          <boxGeometry args={[1.82, 0.28, 0.01]} />
          <meshStandardMaterial
            color="#C6A46C"
            emissive="#C6A46C"
            emissiveIntensity={isNight ? 0.55 : 0.22}
            roughness={0.25}
            metalness={0.88}
          />
        </mesh>

        {/* Left & Right Physical Glass Entrance Doors */}
        <group ref={leftDoorRef} position={[-1.46, 0.18, 0.1]}>
          <mesh position={[0.72, 1.62, 0]}>
            <boxGeometry args={[1.42, 3.24, 0.04]} />
            <meshPhysicalMaterial
              color="#fff6e8"
              transmission={0.86}
              opacity={1}
              transparent
              roughness={0.07}
              ior={1.5}
              thickness={0.14}
              reflectivity={0.9}
            />
          </mesh>
          {/* Brass Stile & Handle */}
          <mesh position={[1.38, 1.62, 0]}>
            <boxGeometry args={[0.05, 3.24, 0.06]} />
            <meshStandardMaterial color="#C6A46C" roughness={0.22} metalness={0.9} />
          </mesh>
          <mesh position={[1.28, 1.35, 0.06]}>
            <cylinderGeometry args={[0.018, 0.018, 0.72, 12]} />
            <meshStandardMaterial color="#C6A46C" roughness={0.2} metalness={0.95} />
          </mesh>
        </group>

        <group ref={rightDoorRef} position={[1.46, 0.18, 0.1]}>
          <mesh position={[-0.72, 1.62, 0]}>
            <boxGeometry args={[1.42, 3.24, 0.04]} />
            <meshPhysicalMaterial
              color="#fff6e8"
              transmission={0.86}
              opacity={1}
              transparent
              roughness={0.07}
              ior={1.5}
              thickness={0.14}
              reflectivity={0.9}
            />
          </mesh>
          <mesh position={[-1.38, 1.62, 0]}>
            <boxGeometry args={[0.05, 3.24, 0.06]} />
            <meshStandardMaterial color="#C6A46C" roughness={0.22} metalness={0.9} />
          </mesh>
          <mesh position={[-1.28, 1.35, 0.06]}>
            <cylinderGeometry args={[0.018, 0.018, 0.72, 12]} />
            <meshStandardMaterial color="#C6A46C" roughness={0.2} metalness={0.95} />
          </mesh>
        </group>
      </group>

      {/* Warm Glowing Interior Glimpsed Through the Glass */}
      <group position={[0, 0, -3.5]}>
        {/* Interior Travertine Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <planeGeometry args={[12, 9]} />
          <meshStandardMaterial color="#3c2a1f" roughness={0.4} />
        </mesh>
        {/* Warm Illuminated Back Wall */}
        <mesh position={[0, 2.5, -3.2]}>
          <planeGeometry args={[12, 5.2]} />
          <meshStandardMaterial
            color="#2b1e16"
            emissive="#694220"
            emissiveIntensity={isNight ? 0.65 : 0.45}
            roughness={0.8}
          />
        </mesh>
        {/* Espresso Counter Silhouette */}
        <mesh position={[0, 0.55, -1.6]}>
          <boxGeometry args={[3.4, 1.1, 0.9]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.6} />
        </mesh>
        {/* Glowing Brass Pendant Globes Inside */}
        {[-1.1, 0, 1.1].map((px, i) => (
          <group key={i} position={[px, 2.55, -1.5]}>
            <mesh position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 1.2, 8]} />
              <meshStandardMaterial color="#C6A46C" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.16, 20, 20]} />
              <meshStandardMaterial
                color="#ffdfa8"
                emissive="#ffb85c"
                emissiveIntensity={2.2}
                roughness={0.15}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Sculpted Tuscan Olive Trees in Travertine Planters */}
      <OlivePlanter position={[-2.25, 0, 1.15]} />
      <OlivePlanter position={[2.25, 0, 1.15]} />

      {/* Warm Architectural Brass Wall Sconces */}
      {[-1.95, 1.95].map((sx, idx) => (
        <group key={idx} position={[sx, 2.25, 0.42]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.05, 0.34, 16]} />
            <meshStandardMaterial
              color="#C6A46C"
              emissive="#f6b968"
              emissiveIntensity={isNight ? 1.8 : 0.9}
              roughness={0.25}
              metalness={0.85}
            />
          </mesh>
        </group>
      ))}

      <GoldenDustMotes night={isNight} />
      <ContactShadows position={[0, 0.02, 0.8]} opacity={0.45} scale={14} blur={2.4} far={5} />
    </>
  );
}
