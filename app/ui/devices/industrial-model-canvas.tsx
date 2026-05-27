'use client';

import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bounds, OrbitControls, useFBX } from '@react-three/drei';
import * as THREE from 'three';

const modelPath = '/models/industrial-screw-tower/tripo_convert_8ab08b84-2479-48f5-bab6-f64d99c985b0.fbx';

function FbxModel() {
  const sourceModel = useFBX(modelPath);
  const sharedMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f3f4f6',
        roughness: 0.9,
        metalness: 0.02,
      }),
    [],
  );

  const model = useMemo(() => {
    const clone = sourceModel.clone(true);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material = sharedMaterial;
      }
    });

    return clone;
  }, [sharedMaterial, sourceModel]);

  return <primitive object={model} rotation={[0, -0.24, 0]} position={[0, -0.1, 0]} />;
}

export default function IndustrialModelCanvas({
  deviceId,
  renderPhase,
}: {
  deviceId: string;
  renderPhase: 'scanning' | 'composing' | 'ready';
}) {
  return (
    <div className="relative h-full min-h-[32rem] overflow-hidden rounded-[1.35rem] bg-[linear-gradient(180deg,rgba(4,12,24,0.82)_0%,rgba(6,16,30,0.94)_100%)]">
      <Canvas
        key={deviceId}
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 6.2], fov: 18 }}
        className={`h-full min-h-[32rem] w-full ${renderPhase === 'ready' ? 'opacity-100' : 'opacity-100'}`}
      >
        <color attach="background" args={['#07101d']} />
        <ambientLight intensity={0.9} />
        <hemisphereLight intensity={0.72} color="#ffffff" groundColor="#0f172a" />
        <directionalLight position={[5, 8, 6]} intensity={1.9} color="#ffffff" />
        <directionalLight position={[-4, 5, -3]} intensity={0.7} color="#f8fafc" />

        <Suspense fallback={null}>
          <Bounds fit clip margin={0.62}>
            <FbxModel />
          </Bounds>
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom
          zoomSpeed={0.72}
          autoRotate
          autoRotateSpeed={1.35}
          enableDamping
          dampingFactor={0.06}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 3}
          minDistance={3.1}
          maxDistance={8.6}
        />
      </Canvas>
    </div>
  );
}
