import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { COUNTRIES, type Country } from '../data';

const RADIUS = 1.7;

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

/** Esfera con textura terrestre (estático; la rotación la aporta OrbitControls autoRotate). */
function Earth() {
  const texture = useTexture('/textures/earth-day.jpg');
  return (
    <mesh>
      <sphereGeometry args={[RADIUS, 64, 64]} />
      <meshStandardMaterial map={texture} roughness={0.85} metalness={0.05} />
    </mesh>
  );
}

function Atmosphere() {
  return (
    <mesh>
      <sphereGeometry args={[RADIUS * 1.08, 64, 64]} />
      <meshBasicMaterial
        color="#2563eb"
        transparent
        opacity={0.14}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/** Nodo luminoso de país: pulsa y es clicable (abre la ficha técnica). */
function CountryMarker({
  country,
  onSelect,
}: {
  country: Country;
  onSelect: (c: Country) => void;
}) {
  const position = useMemo(() => latLonToVector3(country.lat, country.lon, RADIUS * 1.01), [country]);
  const haloRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (haloRef.current) {
      const t = clock.getElapsedTime();
      const s = 1 + Math.sin(t * 2.6 + country.lat) * 0.3;
      haloRef.current.scale.setScalar(s);
    }
  });

  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(country);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive={hovered ? '#60a5fa' : '#2563eb'}
          emissiveIntensity={hovered ? 1.6 : 0.9}
        />
      </mesh>
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.35} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function Globe3D({
  className,
  onSelect,
}: {
  className?: string;
  onSelect: (c: Country) => void;
}) {
  return (
    <div className={className}>
      <Canvas
        className="absolute inset-0 w-full h-full block"
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.25} />
        <directionalLight position={[5, 3, 5]} intensity={1.4} />
        <pointLight position={[-5, -3, 4]} intensity={0.6} color="#93c5fd" />

        <Suspense fallback={null}>
          <Earth />
        </Suspense>
        <Atmosphere />

        {COUNTRIES.map((country) => (
          <CountryMarker key={country.id} country={country} onSelect={onSelect} />
        ))}

        <OrbitControls
          enableDamping
          dampingFactor={0.06}
          autoRotate
          autoRotateSpeed={0.9}
          enablePan={false}
          minDistance={3.4}
          maxDistance={9}
        />
      </Canvas>
    </div>
  );
}
