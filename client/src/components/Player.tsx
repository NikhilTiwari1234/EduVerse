import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls, Box } from '@react-three/drei';
import * as THREE from 'three';
import { useGameState } from '../lib/stores/useGameState';
import { usePlayer } from '../lib/stores/usePlayer';
import { checkPortalCollision } from '../lib/gameUtils';

enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
  interact = 'interact',
}

export function Player() {
  const playerRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const { position, setPosition } = usePlayer();
  const { setCurrentLocation, currentLocation } = useGameState();
  
  const [, getKeys] = useKeyboardControls<Controls>();

  useFrame(() => {
    if (!playerRef.current) return;

    const { forward, backward, left, right } = getKeys();
    
    const velocity = new THREE.Vector3();
    const speed = 0.15;

    // Movement
    if (forward) velocity.z -= speed;
    if (backward) velocity.z += speed;
    if (left) velocity.x -= speed;
    if (right) velocity.x += speed;

    // Apply movement
    const newPosition = new THREE.Vector3(
      position.x + velocity.x,
      position.y,
      position.z + velocity.z
    );

    // Keep player on island (simple boundary)
    const maxDistance = 17;
    if (newPosition.length() <= maxDistance) {
      setPosition(newPosition.x, newPosition.y, newPosition.z);
      playerRef.current.position.copy(newPosition);
    }

    // Update camera to follow player
    camera.position.set(
      newPosition.x,
      newPosition.y + 8,
      newPosition.z + 12
    );
    camera.lookAt(newPosition.x, newPosition.y + 2, newPosition.z);

    // Check for portal collisions
    const portalHit = checkPortalCollision(newPosition, currentLocation);
    if (portalHit) {
      console.log('Portal collision detected:', portalHit);
      setCurrentLocation(portalHit as 'hub' | 'math' | 'science' | 'history');
      // Reset player position for new island
      setPosition(0, 1, 0);
    }
  });

  return (
    <Box 
      ref={playerRef}
      args={[1, 2, 1]} 
      position={[position.x, position.y, position.z]}
      castShadow
    >
      <meshLambertMaterial color="#4f46e5" />
      {/* Simple eyes */}
      <Box args={[0.2, 0.2, 0.1]} position={[-0.2, 0.3, 0.5]}>
        <meshLambertMaterial color="white" />
      </Box>
      <Box args={[0.2, 0.2, 0.1]} position={[0.2, 0.3, 0.5]}>
        <meshLambertMaterial color="white" />
      </Box>
      <Box args={[0.1, 0.1, 0.1]} position={[-0.2, 0.3, 0.55]}>
        <meshLambertMaterial color="black" />
      </Box>
      <Box args={[0.1, 0.1, 0.1]} position={[0.2, 0.3, 0.55]}>
        <meshLambertMaterial color="black" />
      </Box>
    </Box>
  );
}
