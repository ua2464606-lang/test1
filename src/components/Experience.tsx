import { Canvas } from '@react-three/fiber';
import { EffectComposer, Noise, Vignette, HueSaturation } from '@react-three/postprocessing';
import { Suspense } from 'react';

export const Experience = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#050200] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#050200']} />
        
        <Suspense fallback={null}>
          <EffectComposer enableNormalPass={false}>
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.1} darkness={1.2} />
            <HueSaturation saturation={0.1} hue={0.02} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
};
