import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface LuxuryCanvasProps {
  children: React.ReactNode;
  camera?: { position?: [number, number, number]; fov?: number };
  className?: string;
  enablePostprocessing?: boolean;
  bloomIntensity?: number;
  alwaysActive?: boolean;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function LuxuryCanvas({
  children,
  camera = { position: [0, 1.8, 8], fov: 42 },
  className = 'h-full w-full',
  enablePostprocessing = true,
  bloomIntensity = 0.4,
  alwaysActive = false,
  fallbackTitle = 'AURELLE Architectural Sanctuary',
  fallbackSubtitle = 'Interactive 3D view requires WebGL acceleration.',
}: LuxuryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(alwaysActive);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    setHasWebGL(detectWebGL());
  }, []);

  useEffect(() => {
    if (alwaysActive) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysActive]);

  if (!hasWebGL) {
    return (
      <div
        ref={containerRef}
        className={`${className} flex flex-col items-center justify-center bg-gradient-to-b from-[#1E1714] to-[#120E0C] p-8 text-center`}
      >
        <div className="max-w-md rounded-2xl border border-[#C6A46C]/25 bg-[#120E0C]/80 p-8 backdrop-blur-md">
          <p className="micro-label text-[#C6A46C]">Architectural Preview</p>
          <h3 className="mt-2 font-editorial text-2xl text-[#F6F1E9]">{fallbackTitle}</h3>
          <p className="mt-2 text-xs leading-relaxed text-[#E7DEC8]/70">{fallbackSubtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{
          position: camera.position ?? [0, 1.8, 8],
          fov: camera.fov ?? 42,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Suspense fallback={null}>
          {children}
          {enablePostprocessing && (
            <EffectComposer multisampling={0}>
              <Bloom
                luminanceThreshold={0.82}
                mipmapBlur
                intensity={bloomIntensity}
                radius={0.65}
              />
              <Vignette eskil={false} offset={0.22} darkness={0.48} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
