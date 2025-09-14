import * as THREE from 'three';

export function checkPortalCollision(playerPosition: THREE.Vector3, currentLocation: string): string | null {
  const portalPositions = {
    hub: [
      { pos: [12, 1, 0], target: 'math' },
      { pos: [-6, 1, 10], target: 'science' },
      { pos: [-6, 1, -10], target: 'history' }
    ],
    math: [{ pos: [0, 1, 15], target: 'hub' }],
    science: [{ pos: [0, 1, 15], target: 'hub' }],
    history: [{ pos: [0, 1, 15], target: 'hub' }]
  };

  const portals = portalPositions[currentLocation as keyof typeof portalPositions] || [];
  
  for (const portal of portals) {
    const portalPos = new THREE.Vector3(...portal.pos);
    const distance = playerPosition.distanceTo(portalPos);
    
    if (distance < 3) { // Portal collision radius
      return portal.target;
    }
  }
  
  return null;
}

export function checkQuizGateCollision(playerPosition: THREE.Vector3, gatePosition: THREE.Vector3): boolean {
  return playerPosition.distanceTo(gatePosition) < 2;
}

export function calculateXP(difficulty: 'easy' | 'medium' | 'hard', score: number, totalQuestions: number): number {
  const baseXP = {
    easy: 20,
    medium: 30,
    hard: 50
  };
  
  const percentage = score / totalQuestions;
  const multiplier = percentage >= 0.8 ? 1.5 : percentage >= 0.6 ? 1.2 : 1;
  
  return Math.floor(baseXP[difficulty] * score * multiplier);
}

export function getPlayerLevel(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function getXPForNextLevel(currentXP: number): number {
  const currentLevel = getPlayerLevel(currentXP);
  return currentLevel * 100 - currentXP;
}
