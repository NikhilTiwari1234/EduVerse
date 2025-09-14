import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Plane } from '@react-three/drei';
import * as THREE from 'three';
import { usePlayer } from '../lib/stores/usePlayer';

interface LeaderboardProps {
  position: [number, number, number];
}

export function Leaderboard({ position }: LeaderboardProps) {
  const boardRef = useRef<THREE.Group>(null);
  const { playerName, xp, getLeaderboard } = usePlayer();

  const leaderboard = getLeaderboard();

  useFrame(({ clock }) => {
    if (boardRef.current) {
      boardRef.current.rotation.y += 0.01;
      boardRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <group ref={boardRef} position={position}>
      {/* Holographic background */}
      <Plane args={[6, 8]} position={[0, 0, 0]}>
        <meshLambertMaterial 
          color="#4f46e5" 
          transparent 
          opacity={0.3} 
          side={THREE.DoubleSide}
        />
      </Plane>

      {/* Title */}
      <Text
        position={[0, 3, 0.1]}
        fontSize={0.8}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        🏆 LEADERBOARD 🏆
      </Text>

      {/* Leaderboard entries */}
      {leaderboard.slice(0, 5).map((entry, index) => (
        <group key={index}>
          <Text
            position={[-2, 2 - index * 0.6, 0.1]}
            fontSize={0.4}
            color={entry.name === playerName ? "#ffff00" : "#ffffff"}
            anchorX="left"
            anchorY="middle"
          >
            {`${index + 1}. ${entry.name}`}
          </Text>
          <Text
            position={[2, 2 - index * 0.6, 0.1]}
            fontSize={0.4}
            color={entry.name === playerName ? "#ffff00" : "#ffffff"}
            anchorX="right"
            anchorY="middle"
          >
            {`${entry.xp} XP`}
          </Text>
        </group>
      ))}

      {/* Holographic effects */}
      {Array.from({ length: 6 }, (_, i) => (
        <Plane 
          key={i}
          args={[0.1, 8]} 
          position={[-3 + i, 0, -0.1]}
        >
          <meshLambertMaterial 
            color="#4f46e5" 
            transparent 
            opacity={0.1 + (i * 0.05)}
          />
        </Plane>
      ))}
    </group>
  );
}
