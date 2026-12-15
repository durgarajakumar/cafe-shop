import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { ATELIER_CREATIONS } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';

/**
 * Custom GLSL shader steam wisps rising organically from hot beverages.
 */
function OrganicSteam({ visible }: { visible: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const shaderArgs = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: visible ? 0.42 : 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float sway = sin(pos.y * 4.5 - uTime * 1.9 + pos.x * 2.0) * 0.08 * uv.y;
          float swayZ = cos(pos.y * 3.8 - uTime * 1.5) * 0.06 * uv.y;
          pos.x += sway;
          pos.z += swayZ;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uOpacity;
        void main() {
          float wave = sin(vUv.y * 10.0 - uTime * 2.5 + sin(vUv.x * 6.0)) * 0.5 + 0.5;
          float horizontalFade = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);
          float verticalFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
          float alpha = horizontalFade * verticalFade * (0.4 + 0.6 * wave) * uOpacity;
          gl_FragColor = vec4(0.96, 0.92, 0.86, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    [visible]
  );

  useFrame(({ clock }, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    const target = visible ? 0.36 : 0;
    matRef.current.uniforms.uOpacity.value = THREE.MathUtils.damp(
      matRef.current.uniforms.uOpacity.value,
      target,
      4,
      delta
    );
  });

  return (
    <group position={[0, 0.95, 0]}>
      {[0, 0.75, -0.75].map((rot, i) => (
        <mesh key={i} position={[0, 0.38, 0]} rotation={[0, rot, 0]}>
          <planeGeometry args={[0.42, 0.9, 12, 24]} />
          <shaderMaterial ref={i === 0 ? matRef : undefined} args={[shaderArgs]} />
        </mesh>
      ))}
    </group>
  );
}

function CappuccinoModel({ shimmer }: { shimmer: number }) {
  const cupPoints = useMemo(
    () => [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.42, 0.42),
      new THREE.Vector2(0.44, 0.56),
      new THREE.Vector2(0.4, 0.56),
      new THREE.Vector2(0.37, 0.42),
      new THREE.Vector2(0.26, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ],
    []
  );

  return (
    <group position={[0, 0.16, 0]}>
      {/* Porcelain Saucer */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.44, 0.06, 36]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.18} metalness={0.05} />
      </mesh>
      {/* Gold Saucer Rim */}
      <mesh position={[0, 0.052, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.71, 0.012, 12, 48]} />
        <meshStandardMaterial color="#C6A46C" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Ceramic Cup */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <latheGeometry args={[cupPoints, 40]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.16} metalness={0.06} />
      </mesh>
      {/* Cup Handle */}
      <mesh position={[0.45, 0.36, 0]} rotation={[0, 0, -0.1]}>
        <torusGeometry args={[0.14, 0.032, 14, 28, Math.PI * 1.15]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.18} />
      </mesh>
      {/* Espresso Crema */}
      <mesh position={[0, 0.54, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 36]} />
        <meshStandardMaterial
          color="#a6683a"
          emissive="#c6a46c"
          emissiveIntensity={0.08 + shimmer * 0.65}
          roughness={0.25}
        />
      </mesh>
      {/* Velvet Micro-Foam Rosette & 24k Gold Dust Ring */}
      <mesh position={[0, 0.545, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.22, 32]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.24, 0.29, 32]} />
        <meshStandardMaterial
          color="#C6A46C"
          metalness={0.95}
          roughness={0.18}
          emissive="#C6A46C"
          emissiveIntensity={0.25 + shimmer * 0.9}
        />
      </mesh>
    </group>
  );
}

function IcedLatteModel({ shimmer }: { shimmer: number }) {
  return (
    <group position={[0, 0.14, 0]}>
      {/* Crystal Coaster */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.56, 0.56, 0.04, 32]} />
        <meshStandardMaterial color="#C6A46C" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Fluted Tall Glass */}
      <mesh position={[0, 0.68, 0]} castShadow>
        <cylinderGeometry args={[0.36, 0.29, 1.25, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.88}
          transparent
          roughness={0.06}
          ior={1.5}
          thickness={0.15}
        />
      </mesh>
      {/* Caramel Base Layer */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.28, 0.26, 0.3, 24]} />
        <meshStandardMaterial color="#9e5a24" roughness={0.2} />
      </mesh>
      {/* Oat Cream Silk Layer */}
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.31, 0.28, 0.42, 24]} />
        <meshStandardMaterial color="#eadbc6" roughness={0.35} />
      </mesh>
      {/* Kyoto Cold Brew Crest */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.32, 0.31, 0.28, 24]} />
        <meshStandardMaterial
          color="#2c1910"
          emissive="#c6a46c"
          emissiveIntensity={shimmer * 0.45}
          roughness={0.18}
        />
      </mesh>
      {/* Ice Cubes */}
      {[
        [0.08, 1.05, 0.05],
        [-0.1, 1.02, -0.06],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.4 * i, 0.5, 0.2]}>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
          <meshPhysicalMaterial color="#eef6ff" transmission={0.85} roughness={0.1} ior={1.31} />
        </mesh>
      ))}
      {/* Brushed Gold Straw */}
      <mesh position={[0.14, 0.92, 0]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.015, 0.015, 1.45, 12]} />
        <meshStandardMaterial color="#C6A46C" metalness={0.95} roughness={0.15} />
      </mesh>
    </group>
  );
}

function CroissantModel() {
  return (
    <group position={[0, 0.2, 0]}>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.78, 0.62, 0.05, 36]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.2} />
      </mesh>
      {/* Layered Flaky Pastry Body */}
      <group position={[0, 0.22, 0]} rotation={[0.08, 0.25, 0]}>
        <mesh castShadow scale={[1.15, 0.72, 0.85]}>
          <boxGeometry args={[0.88, 0.42, 0.62]} />
          <meshStandardMaterial color="#c47f3b" roughness={0.45} />
        </mesh>
        {/* Golden Glaze Ribs */}
        {[-0.25, 0, 0.25].map((x, i) => (
          <mesh key={i} position={[x, 0.05, 0]} castShadow>
            <torusGeometry args={[0.23, 0.05, 12, 24]} />
            <meshStandardMaterial color="#a86324" roughness={0.35} />
          </mesh>
        ))}
        {/* Valrhona Dark Chocolate Batons peeking out */}
        {[-0.14, 0.14].map((z, i) => (
          <mesh key={i} position={[0, -0.02, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 0.98, 14]} />
            <meshStandardMaterial color="#2b1710" roughness={0.22} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CheesecakeModel() {
  return (
    <group position={[0, 0.2, 0]}>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.78, 0.62, 0.05, 36]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.18} />
      </mesh>
      {/* Almond Sablé Crust */}
      <mesh position={[0, 0.09, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.46, 0.09, 32]} />
        <meshStandardMaterial color="#b98a55" roughness={0.8} />
      </mesh>
      {/* Whipped Normandy Mascarpone Body */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.44, 0.45, 0.3, 32]} />
        <meshStandardMaterial color="#faf3e8" roughness={0.32} />
      </mesh>
      {/* Macerated Strawberry Coulis Crown */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.42, 0.43, 0.05, 32]} />
        <meshStandardMaterial color="#9e1b2c" roughness={0.12} metalness={0.05} />
      </mesh>
      {/* Fresh Berry Halves */}
      {[
        [0, 0.54, 0],
        [0.18, 0.52, 0.12],
        [-0.16, 0.52, -0.1],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <coneGeometry args={[0.09, 0.16, 16]} />
          <meshStandardMaterial color="#b81d33" roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function PastaModel() {
  return (
    <group position={[0, 0.18, 0]}>
      {/* Deep Porcelain Bowl */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.42, 0.34, 36]} />
        <meshStandardMaterial color="#F6F1E9" roughness={0.2} />
      </mesh>
      {/* Coiled Golden Tagliatelle Nest */}
      <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusKnotGeometry args={[0.25, 0.065, 96, 14, 2, 3]} />
        <meshStandardMaterial color="#e0b565" roughness={0.35} />
      </mesh>
      {/* Shaved Black Périgord Truffle Discs */}
      {[
        [0.08, 0.45, 0.05],
        [-0.12, 0.44, -0.06],
        [0.02, 0.47, -0.14],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.4 * i, i, 0.3]}>
          <cylinderGeometry args={[0.09, 0.09, 0.012, 16]} />
          <meshStandardMaterial color="#1a1614" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function PizzaModel() {
  return (
    <group position={[0, 0.2, 0]}>
      {/* Olive Wood Paddle / Stone */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[0.88, 0.88, 0.06, 36]} />
        <meshStandardMaterial color="#3d281c" roughness={0.65} />
      </mesh>
      {/* Sourdough Blistered Crust Ring */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.65, 0.09, 16, 40]} />
        <meshStandardMaterial color="#c98d4b" roughness={0.75} />
      </mesh>
      {/* San Marzano Base */}
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.62, 32]} />
        <meshStandardMaterial color="#a82c20" roughness={0.35} />
      </mesh>
      {/* Creamy Pugliese Burrata Center */}
      <mesh position={[0, 0.18, 0]} scale={[1.15, 0.75, 1.15]} castShadow>
        <sphereGeometry args={[0.24, 28, 24]} />
        <meshStandardMaterial color="#faf6ed" roughness={0.28} />
      </mesh>
      {/* Basil Leaves */}
      {[0, 2.1, 4.2].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.35, 0.12, Math.sin(ang) * 0.35]}
          rotation={[0.2, ang, 0.1]}
          scale={[1.4, 0.2, 0.8]}
        >
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#3f5936" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function ChocolateSphereModel({ shimmer }: { shimmer: number }) {
  return (
    <group position={[0, 0.2, 0]}>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.78, 0.64, 0.05, 36]} />
        <meshStandardMaterial color="#1E1714" roughness={0.25} />
      </mesh>
      {/* 70% Dark Chocolate Tempered Sphere */}
      <mesh position={[0, 0.44, 0]} castShadow>
        <sphereGeometry args={[0.42, 40, 40]} />
        <meshPhysicalMaterial
          color="#23120b"
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {/* Warm Caramel Ribbon Melt Ring */}
      <mesh position={[0, 0.46, 0]} rotation={[0.45, 0.3, 0]}>
        <torusGeometry args={[0.44, 0.022, 16, 48]} />
        <meshStandardMaterial
          color="#C6A46C"
          metalness={0.85}
          roughness={0.18}
          emissive="#C6A46C"
          emissiveIntensity={0.2 + shimmer * 0.7}
        />
      </mesh>
    </group>
  );
}

function OrbitalGarnishes({ isHot }: { isHot?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.22 + pointer.x * 0.35;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.05 + pointer.y * 0.12;
  });

  return (
    <group ref={groupRef}>
      {[0, 1.25, 2.5, 3.75, 5.0].map((angle, i) => (
        <Float key={i} speed={1.5 + i * 0.2} floatIntensity={0.18}>
          <mesh
            position={[Math.cos(angle) * 1.35, 0.55 + (i % 3) * 0.22, Math.sin(angle) * 1.35]}
            rotation={[i * 0.6, i * 0.9, 0]}
          >
            {i % 2 === 0 ? (
              <sphereGeometry args={[0.045, 14, 14]} />
            ) : (
              <octahedronGeometry args={[0.045, 0]} />
            )}
            <meshStandardMaterial
              color={i % 2 === 0 ? '#C6A46C' : isHot ? '#3d2214' : '#4E5845'}
              metalness={i % 2 === 0 ? 0.9 : 0.1}
              roughness={i % 2 === 0 ? 0.2 : 0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function CulinaryAtelierScene() {
  const activeIndex = useAurelleStore((s) => s.activeAtelierIndex);
  const currentItem = ATELIER_CREATIONS[activeIndex] ?? ATELIER_CREATIONS[0];

  const heroGroupRef = useRef<THREE.Group>(null);
  const [shimmer, setShimmer] = useState(1);

  useEffect(() => {
    setShimmer(1);
    const id = setTimeout(() => setShimmer(0), 650);
    return () => clearTimeout(id);
  }, [activeIndex]);

  useFrame((_, delta) => {
    if (!heroGroupRef.current) return;
    heroGroupRef.current.rotation.y += delta * 0.18;
    const targetScale = 1 + shimmer * 0.04;
    heroGroupRef.current.scale.setScalar(
      THREE.MathUtils.damp(heroGroupRef.current.scale.x, targetScale, 6, delta)
    );
  });

  return (
    <>
      <color attach="background" args={['#140F0D']} />
      <Environment preset="studio" environmentIntensity={0.62} />

      <ambientLight intensity={0.35} color="#F6F1E9" />
      <directionalLight position={[4, 6, 4]} intensity={2.2} color="#ffdfb3" castShadow />
      <spotLight position={[-4, 5, -3]} angle={0.5} penumbra={1} intensity={14} color="#C6A46C" />
      <pointLight position={[0, 2.5, 2.5]} intensity={5} color="#ffe7c2" />

      {/* Architectural Travertine & Brushed Brass Hero Pedestal */}
      <group position={[0, -0.65, 0]}>
        <mesh position={[0, 0, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.18, 1.24, 0.32, 48]} />
          <meshStandardMaterial color="#E7DEC8" roughness={0.45} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.165, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.17, 0.02, 12, 64]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* Active Procedural 3D Dish */}
      <group ref={heroGroupRef} position={[0, -0.5, 0]}>
        {currentItem.atelierModelType === 'cappuccino' && <CappuccinoModel shimmer={shimmer} />}
        {currentItem.atelierModelType === 'iced-latte' && <IcedLatteModel shimmer={shimmer} />}
        {currentItem.atelierModelType === 'croissant' && <CroissantModel />}
        {currentItem.atelierModelType === 'cheesecake' && <CheesecakeModel />}
        {currentItem.atelierModelType === 'pasta' && <PastaModel />}
        {currentItem.atelierModelType === 'pizza' && <PizzaModel />}
        {currentItem.atelierModelType === 'sphere' && <ChocolateSphereModel shimmer={shimmer} />}
      </group>

      {/* Rising Organic Steam for Hot Creations */}
      <OrganicSteam visible={Boolean(currentItem.isHot)} />

      {/* Orbital Garnish Particles */}
      <OrbitalGarnishes isHot={currentItem.isHot} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.1}
        dampingFactor={0.06}
      />

      <ContactShadows position={[0, -0.49, 0]} opacity={0.45} scale={6} blur={2} far={2.5} />
    </>
  );
}
