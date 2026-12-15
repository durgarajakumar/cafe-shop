import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { SEATING_ZONES } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';

export function SeatingSalonScene() {
  const activeSeatingId = useAurelleStore((s) => s.activeSeatingId);
  const { camera } = useThree();

  const currentZone = useMemo(
    () => SEATING_ZONES.find((z) => z.id === activeSeatingId) ?? SEATING_ZONES[0],
    [activeSeatingId]
  );

  const smoothPos = useRef(new THREE.Vector3(...currentZone.cameraPos));
  const smoothTarget = useRef(new THREE.Vector3(...currentZone.cameraTarget));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    desiredPos.set(...currentZone.cameraPos);
    desiredTarget.set(...currentZone.cameraTarget);

    smoothPos.current.lerp(desiredPos, 1 - Math.exp(-3.4 * delta));
    smoothTarget.current.lerp(desiredTarget, 1 - Math.exp(-3.4 * delta));

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothTarget.current);
  });

  return (
    <>
      <color attach="background" args={['#140F0D']} />
      <fog attach="fog" args={['#140F0D', 8, 22]} />
      <Environment preset="apartment" environmentIntensity={0.42} />

      <ambientLight intensity={0.38} color="#E7DEC8" />
      <directionalLight position={[5, 8, 4]} intensity={1.8} color="#ffdfb3" castShadow />

      {/* Active Seating Vignette Spotlight Pool */}
      <spotLight
        position={[
          currentZone.cameraTarget[0],
          3.8,
          currentZone.cameraTarget[2] + 0.5,
        ]}
        angle={0.55}
        penumbra={0.85}
        intensity={18}
        distance={9}
        color="#ffd496"
      />

      {/* Honed Travertine Architectural Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#271e18" roughness={0.5} />
      </mesh>

      {/* Back Limestone Arch Gallery Wall */}
      <group position={[0, 0, -4.4]}>
        <mesh position={[0, 2.2, 0]} receiveShadow>
          <boxGeometry args={[14, 4.4, 0.4]} />
          <meshStandardMaterial color="#1f1713" roughness={0.8} />
        </mesh>
        {[-3.2, 0, 3.2].map((x, i) => (
          <mesh key={i} position={[x, 2.1, 0.25]}>
            <planeGeometry args={[1.8, 3.2]} />
            <meshStandardMaterial
              color="#ffe9c7"
              emissive="#ffca7a"
              emissiveIntensity={0.95}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* 1. THE CURVED VELVET BANQUETTE (left) */}
      <group position={[-2.4, 0, 0.6]}>
        {/* Curved Italian Bouclé Sofa */}
        <mesh position={[0, 0.36, -0.45]} rotation={[0, Math.PI, 0]} castShadow>
          <torusGeometry args={[1.25, 0.3, 14, 32, Math.PI]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.72, -1.65]} castShadow>
          <boxGeometry args={[1.6, 0.65, 0.22]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.85} />
        </mesh>
        {/* Honed Travertine Table */}
        <mesh position={[0, 0.35, 0.25]} castShadow>
          <cylinderGeometry args={[0.12, 0.2, 0.7, 18]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.72, 0.25]} castShadow>
          <cylinderGeometry args={[0.65, 0.65, 0.05, 28]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.3} />
        </mesh>
      </group>

      {/* 2. INTIMATE COUPLE ALCOVE (right) */}
      <group position={[2.5, 0, 0.8]}>
        {/* Walnut Fin Screen */}
        {[-0.65, -0.35, -0.05, 0.25, 0.55].map((z, i) => (
          <mesh key={i} position={[0.95, 1.4, z]} castShadow>
            <boxGeometry args={[0.08, 2.8, 0.08]} />
            <meshStandardMaterial color="#3c261b" roughness={0.55} />
          </mesh>
        ))}
        {/* Espresso Saddle Leather Armchairs */}
        {[-0.55, 0.55].map((z, i) => (
          <group key={i} position={[0, 0, z]}>
            <mesh position={[0, 0.32, 0]} castShadow>
              <boxGeometry args={[0.58, 0.36, 0.58]} />
              <meshStandardMaterial color="#422a1e" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.62, z > 0 ? 0.22 : -0.22]} castShadow>
              <boxGeometry args={[0.58, 0.48, 0.14]} />
              <meshStandardMaterial color="#422a1e" roughness={0.65} />
            </mesh>
          </group>
        ))}
        {/* Bistro Marble Table + Glowing Candle */}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.06, 0.16, 0.72, 16]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.74, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.04, 24]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.84, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.14, 12]} />
          <meshStandardMaterial
            color="#fff1d1"
            emissive="#ffaa42"
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>

      {/* 3. SUNLIT WINDOW GALLERY (back center) */}
      <group position={[0, 0, -2.5]}>
        {[-1.5, 1.5].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 0.35, 0]} castShadow>
              <boxGeometry args={[0.72, 0.34, 0.72]} />
              <meshStandardMaterial color="#E7DEC8" roughness={0.78} />
            </mesh>
            <mesh position={[0, 0.7, -0.28]} castShadow>
              <boxGeometry args={[0.72, 0.62, 0.14]} />
              <meshStandardMaterial color="#E7DEC8" roughness={0.78} />
            </mesh>
          </group>
        ))}
        {/* Olive Planter */}
        <mesh position={[0, 0.4, -0.4]}>
          <cylinderGeometry args={[0.36, 0.28, 0.8, 18]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.35, -0.4]}>
          <icosahedronGeometry args={[0.45, 1]} />
          <meshStandardMaterial color="#4E5845" roughness={0.85} />
        </mesh>
      </group>

      {/* 4. SCULPTED LOUNGE ARMCHAIRS (back right) */}
      <group position={[1.6, 0, -1.2]}>
        {[-0.6, 0.6].map((x, i) => (
          <group key={i} position={[x, 0, 0]} rotation={[0, i === 0 ? 0.3 : -0.3, 0]}>
            <mesh position={[0, 0.28, 0]} castShadow>
              <cylinderGeometry args={[0.38, 0.35, 0.32, 24]} />
              <meshStandardMaterial color="#6e5749" roughness={0.88} />
            </mesh>
            <mesh position={[0, 0.56, -0.18]} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.38, 24, 1, false, 0, Math.PI]} />
              <meshStandardMaterial color="#6e5749" roughness={0.88} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.22, 0.65]} castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.06, 24]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.35} />
        </mesh>
      </group>

      {/* 5. PRIVATE FAMILY TABLE (center) */}
      <group position={[0, 0, 0.4]}>
        <mesh position={[0, 0.36, -0.6]} castShadow>
          <cylinderGeometry args={[0.2, 0.26, 0.72, 18]} />
          <meshStandardMaterial color="#38251a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.36, 0.6]} castShadow>
          <cylinderGeometry args={[0.2, 0.26, 0.72, 18]} />
          <meshStandardMaterial color="#38251a" roughness={0.5} />
        </mesh>
        {/* Monolithic Breccia Marble Slab */}
        <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.07, 2.3]} />
          <meshStandardMaterial color="#F6F1E9" roughness={0.22} />
        </mesh>
        {/* Linear Champagne Chandelier Above */}
        <mesh position={[0, 2.75, 0]}>
          <boxGeometry args={[0.08, 0.06, 1.9]} />
          <meshStandardMaterial
            color="#C6A46C"
            emissive="#ffca7a"
            emissiveIntensity={1.6}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.42} scale={16} blur={2.4} far={3.5} />
    </>
  );
}
