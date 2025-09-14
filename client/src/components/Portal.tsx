import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Text } from '@react-three/drei';
import * as THREE from 'three';

interface PortalProps {
  position: [number, number, number];
  subject: string;
  color: string;
  label: string;
}

export function Portal({ position, subject, color, label }: PortalProps) {
  const portalRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (portalRef.current) {
      portalRef.current.rotation.y += 0.02;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= 0.05;
    }
  });

  return (
    <group position={position}>
      {/* Portal Base */}
      <Cylinder args={[3, 3, 0.2]} position={[0, 0, 0]}>
        <meshLambertMaterial color="#333" />
      </Cylinder>

      {/* Portal Ring */}
      <group ref={portalRef}>
        <Cylinder args={[2.5, 2.5, 0.1, 32, 1, true]} position={[0, 0.5, 0]}>
          <meshLambertMaterial color={color} transparent opacity={0.7} />
        </Cylinder>
        
        {/* Inner swirling effect */}
        <Cylinder 
          ref={innerRingRef}
          args={[2, 2, 0.05, 16, 1, true]} 
          position={[0, 0.5, 0]}
        >
          <meshLambertMaterial 
            color={color} 
            transparent 
            opacity={0.9}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </Cylinder>

        {/* Particle effect simulation */}
        {Array.from({ length: 8 }, (_, i) => (
          <Cylinder 
            key={i}
            args={[0.1, 0.1, 0.1]} 
            position={[
              Math.cos((i / 8) * Math.PI * 2) * 1.8,
              0.5 + Math.sin((i / 8) * Math.PI * 4) * 0.2,
              Math.sin((i / 8) * Math.PI * 2) * 1.8
            ]}
          >
            <meshLambertMaterial 
              color={color} 
              emissive={color}
              emissiveIntensity={0.5}
            />
          </Cylinder>
        ))}
      </group>

      {/* Portal Label */}
      <Text
        position={[0, 4, 0]}
        fontSize={0.8}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {/* Glow effect */}
      <pointLight position={[0, 2, 0]} color={color} intensity={1.5} distance={10} />
    </group>
  );
}
