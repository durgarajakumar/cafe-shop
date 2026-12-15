import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useAurelleStore } from '../../store/useAurelleStore';

function CandleCluster({ position, intensity = 1 }: { position: [number, number, number]; intensity?: number }) {
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!flameRef.current) return;
    const t = clock.getElapsedTime();
    flameRef.current.scale.y = 1 + Math.sin(t * 7.5 + position[0]) * 0.12;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.032, 0.035, 0.16, 14]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.35} />
      </mesh>
      <mesh ref={flameRef} position={[0, 0.19, 0]}>
        <coneGeometry args={[0.016, 0.05, 10]} />
        <meshStandardMaterial
          color="#ffe09e"
          emissive="#ff9d2e"
          emissiveIntensity={2.8 * intensity}
        />
      </mesh>
    </group>
  );
}

function RomanticSuiteRoom({ candlelit }: { candlelit: boolean }) {
  const draperyPanels = useMemo(() => [-2.2, -1.3, 1.3, 2.2], []);

  return (
    <group>
      {/* Intimate Round Travertine Table for 2 */}
      <mesh position={[0, 0.37, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.22, 0.74, 20]} />
        <meshStandardMaterial color="#C6A46C" metalness={0.88} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.055, 36]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.2} />
      </mesh>

      {/* Fresh Floral Centerpiece & Candles */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.08, 0.18, 16]} />
        <meshStandardMaterial color="#E7DEC8" roughness={0.5} />
      </mesh>
      {[
        [0, 1.03, 0],
        [0.08, 0.99, 0.06],
        [-0.08, 1.0, -0.05],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color={i === 0 ? '#f7f1e8' : '#d6b69d'} roughness={0.7} />
        </mesh>
      ))}
      <CandleCluster position={[-0.24, 0.79, 0.18]} intensity={candlelit ? 1.5 : 0.9} />
      <CandleCluster position={[0.24, 0.79, -0.15]} intensity={candlelit ? 1.5 : 0.9} />

      {/* Plush Velvet Armchairs */}
      {[-1.05, 1.05].map((x, i) => (
        <group key={i} position={[x, 0, 0]} rotation={[0, i === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.35, 0.38, 24]} />
            <meshStandardMaterial color="#593b2f" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.65, -0.18]} castShadow>
            <cylinderGeometry args={[0.39, 0.39, 0.48, 24, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#593b2f" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Sheer Linen Drapery Columns */}
      {draperyPanels.map((x, i) => (
        <mesh key={i} position={[x, 1.9, -2.4]}>
          <cylinderGeometry args={[0.24, 0.28, 3.8, 14]} />
          <meshStandardMaterial
            color="#E7DEC8"
            transparent
            opacity={0.55}
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* Warm Brass Pendant */}
      <mesh position={[0, 2.45, 0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color="#ffe2b0"
          emissive="#ffae4a"
          emissiveIntensity={candlelit ? 2.1 : 1.1}
        />
      </mesh>
    </group>
  );
}

function FriendsLoungeRoom({ candlelit }: { candlelit: boolean }) {
  return (
    <group>
      {/* Deep Modular Espresso Velvet U-Sofa */}
      <mesh position={[0, 0.3, -1.35]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.45, 0.95]} />
        <meshStandardMaterial color="#38251e" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.68, -1.72]} castShadow>
        <boxGeometry args={[3.4, 0.45, 0.22]} />
        <meshStandardMaterial color="#38251e" roughness={0.88} />
      </mesh>
      {[-1.35, 1.35].map((x, i) => (
        <mesh key={i} position={[x, 0.3, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.45, 2.0]} />
          <meshStandardMaterial color="#38251e" roughness={0.88} />
        </mesh>
      ))}

      {/* Honed Travertine Low Coffee Tables */}
      <mesh position={[0, 0.22, -0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.68, 0.36, 28]} />
        <meshStandardMaterial color="#E7DEC8" roughness={0.45} />
      </mesh>
      <CandleCluster position={[0.1, 0.4, 0.05]} intensity={candlelit ? 1.5 : 0.9} />

      {/* Vinyl Turntable Console on Walnut Credenza */}
      <group position={[0, 0, -2.55]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[2.6, 0.84, 0.6]} />
          <meshStandardMaterial color="#2b1b13" roughness={0.55} />
        </mesh>
        {/* Turntable Plinth & Vinyl Record */}
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[0.62, 0.06, 0.46]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.06, 0.92, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.01, 24]} />
          <meshStandardMaterial color="#120E0C" roughness={0.2} metalness={0.3} />
        </mesh>
      </group>

      {/* Warm Brass Wall Sconces */}
      {[-1.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 2.0, -2.75]}>
          <cylinderGeometry args={[0.06, 0.06, 0.42, 14]} />
          <meshStandardMaterial
            color="#C6A46C"
            emissive="#ffb65c"
            emissiveIntensity={candlelit ? 2.2 : 1.0}
          />
        </mesh>
      ))}
    </group>
  );
}

function SignatureSalonRoom({ candlelit }: { candlelit: boolean }) {
  const chairPositions = useMemo(
    () => [
      [-1.1, -0.75, 0],
      [0, -0.75, 0],
      [1.1, -0.75, 0],
      [-1.1, 0.75, Math.PI],
      [0, 0.75, Math.PI],
      [1.1, 0.75, Math.PI],
      [-2.15, 0, Math.PI / 2],
      [2.15, 0, -Math.PI / 2],
    ],
    []
  );

  return (
    <group>
      {/* Monolithic Calacatta Viola Marble Dining Table */}
      {[-1.05, 1.05].map((x, i) => (
        <mesh key={i} position={[x, 0.37, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.34, 0.74, 24]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.08, 1.25]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.18} />
      </mesh>

      {/* Tableware & Candlelight */}
      {[-1.0, 0, 1.0].map((x, i) => (
        <CandleCluster key={i} position={[x, 0.8, 0]} intensity={candlelit ? 1.6 : 0.9} />
      ))}

      {/* Sculpted Dining Chairs */}
      {chairPositions.map(([x, z, rot], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.18, 0.45, 16]} />
            <meshStandardMaterial color="#E7DEC8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.58, -0.18]} castShadow>
            <boxGeometry args={[0.42, 0.42, 0.1]} />
            <meshStandardMaterial color="#E7DEC8" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Sculptural Tiered Champagne-Gold Chandelier */}
      <group position={[0, 2.45, 0]}>
        {[0.9, 0.55].map((r, i) => (
          <mesh key={i} position={[0, i * 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.025, 14, 48]} />
            <meshStandardMaterial
              color="#C6A46C"
              emissive="#ffca78"
              emissiveIntensity={candlelit ? 2.2 : 1.15}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function PrivateSuiteScene() {
  const activeSuiteId = useAurelleStore((s) => s.activeSuiteId);
  const suiteMood = useAurelleStore((s) => s.suiteMood);
  const candlelit = suiteMood === 'candlelit';

  return (
    <>
      <color attach="background" args={[candlelit ? '#100B09' : '#1b1410']} />
      <fog attach="fog" args={[candlelit ? '#100B09' : '#1b1410', 7, 19]} />
      <Environment preset={candlelit ? 'night' : 'sunset'} environmentIntensity={candlelit ? 0.24 : 0.52} />

      <ambientLight intensity={candlelit ? 0.22 : 0.48} color="#E7DEC8" />
      <directionalLight
        position={[5, 6, 4]}
        intensity={candlelit ? 0.4 : 2.0}
        color={candlelit ? '#ff9d42' : '#ffdfa8'}
        castShadow
      />
      <pointLight
        position={[0, 2.4, 0]}
        intensity={candlelit ? 14 : 9}
        distance={10}
        color={candlelit ? '#ffaa4f' : '#ffe0ad'}
      />

      {/* Architectural Room Floor & Curved Back Wall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color="#211813" roughness={0.48} />
      </mesh>
      <mesh position={[0, 2.0, -3.0]} receiveShadow>
        <boxGeometry args={[10, 4.0, 0.25]} />
        <meshStandardMaterial color="#2a1e18" roughness={0.75} />
      </mesh>

      {activeSuiteId === 'romantic' && <RomanticSuiteRoom candlelit={candlelit} />}
      {activeSuiteId === 'friends' && <FriendsLoungeRoom candlelit={candlelit} />}
      {activeSuiteId === 'signature' && <SignatureSalonRoom candlelit={candlelit} />}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.25}
        minAzimuthAngle={-Math.PI / 2.6}
        maxAzimuthAngle={Math.PI / 2.6}
        dampingFactor={0.05}
      />

      <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={12} blur={2.4} far={3.5} />
    </>
  );
}
