import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Text, Cylinder, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { Portal } from './Portal';
import { QuizGate } from './QuizGate';

interface SubjectIslandProps {
  subject: 'math' | 'science' | 'history';
}

export function SubjectIsland({ subject }: SubjectIslandProps) {
  const grassTexture = useTexture('/textures/grass.png');
  const woodTexture = useTexture('/textures/wood.jpg');
  
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(3, 3);

  // Subject-specific decorations
  const decorations = useMemo(() => {
    if (subject === 'math') {
      return {
        color: '#ff6b6b',
        title: 'Mathematics Island',
        floatingElements: [
          { text: '2+2=4', pos: [-5, 4, -3], rotation: [0, 0.5, 0] },
          { text: 'π=3.14', pos: [6, 5, -2], rotation: [0, -0.3, 0] },
          { text: 'x²+y²=z²', pos: [-3, 6, 4], rotation: [0, 0.8, 0] },
          { text: '∫dx', pos: [4, 3, 5], rotation: [0, -0.6, 0] },
          { text: '∞', pos: [-6, 7, 1], rotation: [0, 1.2, 0] }
        ]
      };
    } else if (subject === 'science') {
      return {
        color: '#4ecdc4',
        title: 'Science Island',
        floatingElements: [
          { text: 'H₂O', pos: [-4, 4, -2], rotation: [0, 0.3, 0] },
          { text: 'E=mc²', pos: [5, 5, -3], rotation: [0, -0.4, 0] },
          { text: 'DNA', pos: [-2, 6, 4], rotation: [0, 0.7, 0] },
          { text: 'CO₂', pos: [3, 3, 5], rotation: [0, -0.5, 0] },
          { text: 'F=ma', pos: [-5, 7, 2], rotation: [0, 1.1, 0] }
        ]
      };
    } else {
      return {
        color: '#ffe66d',
        title: 'History Island',
        floatingElements: [
          { text: '1776', pos: [-4, 4, -2], rotation: [0, 0.2, 0] },
          { text: 'Rome', pos: [5, 5, -3], rotation: [0, -0.6, 0] },
          { text: 'Egypt', pos: [-2, 6, 4], rotation: [0, 0.9, 0] },
          { text: '1969', pos: [3, 3, 5], rotation: [0, -0.3, 0] },
          { text: 'Greece', pos: [-5, 7, 2], rotation: [0, 1.3, 0] }
        ]
      };
    }
  }, [subject]);

  // Animated floating elements
  const floatingRefs = useRef<THREE.Group[]>([]);
  
  useFrame(({ clock }) => {
    floatingRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.position.y = decorations.floatingElements[index].pos[1] + Math.sin(clock.elapsedTime * 0.5 + index) * 0.5;
        ref.rotation.y += 0.01;
      }
    });
  });

  const subjectDecorations = useMemo(() => {
    if (subject === 'math') {
      return (
        <>
          {/* Giant calculator */}
          <Box args={[2, 3, 0.3]} position={[8, 2, 8]}>
            <meshLambertMaterial color="#333" />
          </Box>
          {/* Geometric shapes */}
          <Cylinder args={[1, 1, 2]} position={[-8, 1, -8]}>
            <meshLambertMaterial color="#ff6b6b" />
          </Cylinder>
          <Box args={[1.5, 1.5, 1.5]} position={[7, 1, -7]}>
            <meshLambertMaterial color="#ffa500" />
          </Box>
          <Sphere args={[0.8]} position={[-6, 1, 8]}>
            <meshLambertMaterial color="#9370db" />
          </Sphere>
        </>
      );
    } else if (subject === 'science') {
      return (
        <>
          {/* Chemical bottles */}
          <Cylinder args={[0.5, 0.7, 2.5]} position={[8, 1.25, 6]}>
            <meshLambertMaterial color="#00ff00" transparent opacity={0.8} />
          </Cylinder>
          <Cylinder args={[0.4, 0.6, 2]} position={[6, 1, 8]}>
            <meshLambertMaterial color="#0000ff" transparent opacity={0.8} />
          </Cylinder>
          <Cylinder args={[0.6, 0.8, 3]} position={[9, 1.5, 8]}>
            <meshLambertMaterial color="#ff0000" transparent opacity={0.8} />
          </Cylinder>
          {/* Planets in sky */}
          <Sphere args={[1.2]} position={[-15, 12, 5]}>
            <meshLambertMaterial color="#ff4500" />
          </Sphere>
          <Sphere args={[0.8]} position={[15, 15, -8]}>
            <meshLambertMaterial color="#4169e1" />
          </Sphere>
          {/* Spaceship */}
          <Box args={[3, 0.8, 1]} position={[0, 8, -12]}>
            <meshLambertMaterial color="#c0c0c0" />
          </Box>
        </>
      );
    } else {
      return (
        <>
          {/* Ancient columns */}
          <Cylinder args={[0.8, 0.8, 6]} position={[8, 3, 6]}>
            <meshLambertMaterial color="#f5deb3" />
          </Cylinder>
          <Cylinder args={[0.8, 0.8, 5]} position={[6, 2.5, 8]}>
            <meshLambertMaterial color="#f5deb3" />
          </Cylinder>
          <Cylinder args={[0.8, 0.8, 7]} position={[10, 3.5, 8]}>
            <meshLambertMaterial color="#f5deb3" />
          </Cylinder>
          {/* Statue pedestal */}
          <Box args={[2, 1, 2]} position={[-8, 0.5, -8]}>
            <meshLambertMaterial color="#696969" />
          </Box>
          <Box args={[1.5, 3, 1.5]} position={[-8, 2.5, -8]}>
            <meshLambertMaterial color="#f5deb3" />
          </Box>
          {/* Pyramid */}
          <Cylinder args={[0.1, 3, 4]} position={[5, 2, -10]}>
            <meshLambertMaterial color="#daa520" />
          </Cylinder>
        </>
      );
    }
  }, [subject]);

  return (
    <group>
      {/* Island Platform */}
      <Cylinder 
        args={[18, 20, 3, 32]} 
        position={[0, -1.5, 0]}
        receiveShadow
      >
        <meshLambertMaterial map={grassTexture} />
      </Cylinder>
      
      <Cylinder 
        args={[16, 18, 8, 16]} 
        position={[0, -6, 0]}
      >
        <meshLambertMaterial color="#8B4513" />
      </Cylinder>

      {/* Title */}
      <Text
        position={[0, 8, 0]}
        fontSize={2}
        color={decorations.color}
        anchorX="center"
        anchorY="middle"
      >
        {decorations.title}
      </Text>

      {/* Floating Elements */}
      {decorations.floatingElements.map((element, index) => (
        <group
          key={index}
          ref={(ref) => {
            if (ref && floatingRefs.current) {
              floatingRefs.current[index] = ref;
            }
          }}
          position={element.pos as [number, number, number]}
          rotation={element.rotation as [number, number, number]}
        >
          <Text
            fontSize={1.2}
            color={decorations.color}
            anchorX="center"
            anchorY="middle"
          >
            {element.text}
          </Text>
        </group>
      ))}

      {/* Subject-specific decorations */}
      {subjectDecorations}

      {/* Quiz Gates */}
      <QuizGate 
        position={[0, 1, -15]} 
        subject={subject}
        difficulty="easy"
      />
      <QuizGate 
        position={[-10, 1, 0]} 
        subject={subject}
        difficulty="medium"
      />
      <QuizGate 
        position={[10, 1, 0]} 
        subject={subject}
        difficulty="hard"
      />

      {/* Return Portal to Hub */}
      <Portal 
        position={[0, 1, 15]} 
        subject="hub" 
        color="#4f46e5"
        label="Return to Hub"
      />
    </group>
  );
}
