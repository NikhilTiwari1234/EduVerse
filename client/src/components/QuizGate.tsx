import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Text, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { usePlayer } from '../lib/stores/usePlayer';
import { useGameState } from '../lib/stores/useGameState';
import { checkQuizGateCollision } from '../lib/gameUtils';

interface QuizGateProps {
  position: [number, number, number];
  subject: 'math' | 'science' | 'history';
  difficulty: 'easy' | 'medium' | 'hard';
}

export function QuizGate({ position, subject, difficulty }: QuizGateProps) {
  const gateRef = useRef<THREE.Group>(null);
  const { position: playerPosition } = usePlayer();
  const { setGamePhase, setCurrentQuiz, gamePhase } = useGameState();

  const difficultyColors = {
    easy: '#00ff00',
    medium: '#ffff00', 
    hard: '#ff0000'
  };

  useFrame(() => {
    if (gateRef.current) {
      gateRef.current.rotation.y += 0.01;
    }

    // Check collision
    const playerPos = new THREE.Vector3(playerPosition.x, playerPosition.y, playerPosition.z);
    const gatePos = new THREE.Vector3(...position);
    
    if (playerPos.distanceTo(gatePos) < 2 && gamePhase !== 'quiz') {
      // Player is near the gate - start quiz (only if not already in quiz mode)
      console.log('Starting quiz:', { subject, difficulty });
      setCurrentQuiz({ subject, difficulty });
      setGamePhase('quiz');
    }
  });

  return (
    <group ref={gateRef} position={position}>
      {/* Gate Frame */}
      <Box args={[0.5, 6, 0.5]} position={[-2, 3, 0]}>
        <meshLambertMaterial color="#444" />
      </Box>
      <Box args={[0.5, 6, 0.5]} position={[2, 3, 0]}>
        <meshLambertMaterial color="#444" />
      </Box>
      <Box args={[4, 0.5, 0.5]} position={[0, 5.5, 0]}>
        <meshLambertMaterial color="#444" />
      </Box>

      {/* Energy Field */}
      <Box args={[3.5, 5, 0.1]} position={[0, 3, 0]}>
        <meshLambertMaterial 
          color={difficultyColors[difficulty]} 
          transparent 
          opacity={0.6}
          emissive={difficultyColors[difficulty]}
          emissiveIntensity={0.2}
        />
      </Box>

      {/* Labels */}
      <Text
        position={[0, 7, 0]}
        fontSize={0.6}
        color={difficultyColors[difficulty]}
        anchorX="center"
        anchorY="middle"
      >
        {`${difficulty.toUpperCase()} QUIZ`}
      </Text>

      <Text
        position={[0, 0.5, 0]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Walk through to start
      </Text>

      {/* Glow effect */}
      <pointLight 
        position={[0, 3, 1]} 
        color={difficultyColors[difficulty]} 
        intensity={2} 
        distance={8} 
      />
    </group>
  );
}
