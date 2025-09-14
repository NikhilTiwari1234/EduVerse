import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { CentralHub } from './CentralHub';
import { SubjectIsland } from './SubjectIsland';
import { Player } from './Player';
import { useGameState } from '../lib/stores/useGameState';

export function Game() {
  const { currentLocation } = useGameState();
  
  console.log('Game component rendering, currentLocation:', currentLocation);
  
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[10, 20, 5]} 
        intensity={1.2} 
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <pointLight position={[0, 15, 0]} intensity={0.8} color="#4f46e5" />

      {/* Player */}
      <Player />

      {/* Current Scene */}
      {currentLocation === 'hub' && (
        <>
          <CentralHub />
          {console.log('Rendering CentralHub')}
        </>
      )}
      {currentLocation === 'math' && (
        <>
          <SubjectIsland subject="math" />
          {console.log('Rendering Math Island')}
        </>
      )}
      {currentLocation === 'science' && (
        <>
          <SubjectIsland subject="science" />
          {console.log('Rendering Science Island')}
        </>
      )}
      {currentLocation === 'history' && (
        <>
          <SubjectIsland subject="history" />
          {console.log('Rendering History Island')}
        </>
      )}
    </>
  );
}
