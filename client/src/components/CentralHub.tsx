import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Text, Cylinder, Box } from '@react-three/drei';
import * as THREE from 'three';
import { Portal } from './Portal';
import { Leaderboard } from './Leaderboard';

export function CentralHub() {
  console.log('CentralHub component rendering');
  
  const grassTexture = useTexture('/textures/grass.png');
  const woodTexture = useTexture('/textures/wood.jpg');
  
  console.log('Textures loaded:', { grassTexture, woodTexture });
  
  // Configure textures
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(4, 4);
  
  // Generate random positions for decorative elements
  const treePositions = useMemo(() => [
    { x: -8, z: -8, scale: 1.2 },
    { x: 8, z: -6, scale: 0.9 },
    { x: -6, z: 8, scale: 1.1 },
    { x: 10, z: 10, scale: 0.8 },
    { x: -10, z: 5, scale: 1.3 },
    { x: 7, z: -10, scale: 1.0 }
  ], []);

  const flowerPositions = useMemo(() => [
    { x: -3, z: -4, color: '#ff69b4' },
    { x: 5, z: -3, color: '#ffff00' },
    { x: -2, z: 6, color: '#ff0000' },
    { x: 4, z: 7, color: '#9370db' },
    { x: -7, z: 2, color: '#ffa500' },
    { x: 6, z: 4, color: '#00ff00' }
  ], []);

  return (
    <group>
      {/* Main Island Platform */}
      <Cylinder 
        args={[18, 20, 3, 32]} 
        position={[0, -1.5, 0]}
        receiveShadow
      >
        <meshLambertMaterial map={grassTexture} />
      </Cylinder>
      
      {/* Rock base underneath */}
      <Cylinder 
        args={[16, 18, 8, 16]} 
        position={[0, -6, 0]}
      >
        <meshLambertMaterial color="#8B4513" />
      </Cylinder>

      {/* Central Fountain */}
      <group position={[0, 0, 0]}>
        {/* Fountain base */}
        <Cylinder args={[3, 3, 0.5, 16]} position={[0, 0, 0]}>
          <meshLambertMaterial color="#E6E6FA" />
        </Cylinder>
        
        {/* Fountain pillar */}
        <Cylinder args={[0.5, 0.8, 4, 16]} position={[0, 2, 0]}>
          <meshLambertMaterial color="#E6E6FA" />
        </Cylinder>

        {/* Water effect */}
        <Cylinder args={[2.8, 2.8, 0.1, 16]} position={[0, 0.3, 0]}>
          <meshLambertMaterial color="#00BFFF" transparent opacity={0.7} />
        </Cylinder>

        {/* Holographic Leaderboard */}
        <Leaderboard position={[0, 6, 0]} />
      </group>

      {/* Trees */}
      {treePositions.map((tree, index) => (
        <group key={`tree-${index}`} position={[tree.x, 0, tree.z]} scale={tree.scale}>
          {/* Tree trunk */}
          <Cylinder args={[0.3, 0.5, 3]} position={[0, 1.5, 0]}>
            <meshLambertMaterial map={woodTexture} />
          </Cylinder>
          {/* Tree leaves */}
          <Cylinder args={[2, 0.1, 3]} position={[0, 4, 0]}>
            <meshLambertMaterial color="#228B22" />
          </Cylinder>
          <Cylinder args={[1.5, 0.1, 2]} position={[0, 5.5, 0]}>
            <meshLambertMaterial color="#32CD32" />
          </Cylinder>
        </group>
      ))}

      {/* Flowers */}
      {flowerPositions.map((flower, index) => (
        <group key={`flower-${index}`} position={[flower.x, 0.2, flower.z]}>
          {/* Stem */}
          <Cylinder args={[0.02, 0.02, 0.8]} position={[0, 0.4, 0]}>
            <meshLambertMaterial color="#228B22" />
          </Cylinder>
          {/* Flower head */}
          <Cylinder args={[0.15, 0.1, 0.1]} position={[0, 0.8, 0]}>
            <meshLambertMaterial color={flower.color} />
          </Cylinder>
        </group>
      ))}

      {/* Welcome Text */}
      <Text
        position={[0, 8, 0]}
        fontSize={2}
        color="#4f46e5"
        anchorX="center"
        anchorY="middle"
      >
        Welcome to EduVerse
      </Text>

      {/* Portals */}
      <Portal 
        position={[12, 1, 0]} 
        subject="math" 
        color="#ff6b6b"
        label="Mathematics"
      />
      <Portal 
        position={[-6, 1, 10]} 
        subject="science" 
        color="#4ecdc4"
        label="Science"
      />
      <Portal 
        position={[-6, 1, -10]} 
        subject="history" 
        color="#ffe66d"
        label="History"
      />

      {/* Paths to portals */}
      <Box args={[2, 0.1, 12]} position={[6, 0.05, 0]}>
        <meshLambertMaterial color="#8B4513" />
      </Box>
      <Box args={[8, 0.1, 2]} position={[-2, 0.05, 6]}>
        <meshLambertMaterial color="#8B4513" />
      </Box>
      <Box args={[8, 0.1, 2]} position={[-2, 0.05, -6]}>
        <meshLambertMaterial color="#8B4513" />
      </Box>
    </group>
  );
}
