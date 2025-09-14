import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { Game } from "./components/Game";
import { QuizUI } from "./components/QuizUI";
import { useGameState } from "./lib/stores/useGameState";
import { usePlayer } from "./lib/stores/usePlayer";
import "@fontsource/inter";

// Define control keys for the game
enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
  interact = 'interact',
}

const keyMap = [
  { name: Controls.forward, keys: ['KeyW', 'ArrowUp'] },
  { name: Controls.backward, keys: ['KeyS', 'ArrowDown'] },
  { name: Controls.left, keys: ['KeyA', 'ArrowLeft'] },
  { name: Controls.right, keys: ['KeyD', 'ArrowRight'] },
  { name: Controls.interact, keys: ['KeyE', 'Space'] },
];

function App() {
  const { gamePhase } = useGameState();
  const { playerName, setPlayerName } = usePlayer();
  const [showCanvas, setShowCanvas] = useState(false);

  // Show the canvas once everything is loaded
  useEffect(() => {
    setShowCanvas(true);
  }, []);

  // Simple name input if no player name
  if (!playerName) {
    return (
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#1a1a2e',
        color: '#fff',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '2rem', color: '#4f46e5' }}>
            Welcome to EduVerse
          </h1>
          <p style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Enter your name to begin your learning adventure:</p>
          <input
            type="text"
            placeholder="Enter your name..."
            style={{
              padding: '1rem',
              fontSize: '1.2rem',
              borderRadius: '8px',
              border: '2px solid #4f46e5',
              backgroundColor: '#2a2a4e',
              color: '#fff',
              marginRight: '1rem',
              minWidth: '200px'
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                setPlayerName(e.currentTarget.value.trim());
              }
            }}
          />
          <button
            onClick={(e) => {
              const input = (e.target as HTMLButtonElement).previousElementSibling as HTMLInputElement;
              if (input.value.trim()) {
                setPlayerName(input.value.trim());
              }
            }}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.2rem',
              backgroundColor: '#4f46e5',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Start Adventure
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {showCanvas && (
        <KeyboardControls map={keyMap}>
          <Canvas
            shadows
            camera={{
              position: [0, 8, 12],
              fov: 60,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance"
            }}
            style={{ background: 'linear-gradient(to bottom, #87CEEB, #98FB98)' }}
          >
            <Suspense fallback={null}>
              <Game />
            </Suspense>
          </Canvas>
          
          {/* UI Overlay */}
          {gamePhase === 'quiz' && <QuizUI />}
          
          {/* Instructions */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            backgroundColor: 'rgba(0,0,0,0.7)',
            padding: '1rem',
            borderRadius: '8px',
            fontSize: '14px',
            maxWidth: '200px'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#4f46e5' }}>Controls:</h3>
            <p style={{ margin: '0 0 5px 0' }}>WASD/Arrows: Move</p>
            <p style={{ margin: '0 0 5px 0' }}>E/Space: Interact</p>
            <p style={{ margin: '0', fontSize: '12px', color: '#ccc' }}>Walk into portals to travel between islands</p>
          </div>

          {/* Player Stats */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            backgroundColor: 'rgba(0,0,0,0.7)',
            padding: '1rem',
            borderRadius: '8px',
            fontSize: '14px',
            minWidth: '150px'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#4f46e5' }}>{playerName}</h3>
            <p style={{ margin: '0 0 5px 0' }}>XP: {usePlayer.getState().xp}</p>
            <p style={{ margin: '0 0 5px 0' }}>Level: {Math.floor(usePlayer.getState().xp / 100) + 1}</p>
          </div>
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
