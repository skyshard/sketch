
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { STLLoader } from 'three-stdlib';
import { useMemo, memo } from 'react';

interface ViewportProps {
  mesh: string | null;
}

function Model({ stlString }: { stlString: string }) {
  const geometry = useMemo(() => {
    const loader = new STLLoader();
    const geom = loader.parse(stlString);
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }, [stlString]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color="orange" roughness={0.5} />
    </mesh>
  );
}

// Optimization: Memoize Viewport to prevent re-renders when parent state changes (e.g. chat streaming)
// but the mesh itself hasn't changed. The mesh prop is a string, so shallow comparison is efficient.
function ViewportComponent({ mesh }: ViewportProps) {
  return (
    <div className="w-full h-full bg-gray-900">
      <Canvas shadows camera={{ position: [50, 50, 50], fov: 50 }}>
        <fog attach="fog" args={["#111", 50, 200]} />
        <Stage environment="city" intensity={0.5}>
          {mesh && <Model stlString={mesh} />}
        </Stage>
        <OrbitControls makeDefault />
        <gridHelper args={[200, 20]} position={[0, -0.1, 0]} />
      </Canvas>
    </div>
  );
}

export const Viewport = memo(ViewportComponent);
