import React, { useState, useEffect, useRef } from 'react';
import Car from './components/Car';
import AICar from './components/AICar';
import Track from './components/Track';
import './styles/Game.css';

export default function Game() {
  const [carPosition, setCarPosition] = useState({ x: 400, y: 495 });
  const [carRotation, setCarRotation] = useState(90);
  const [speed, setSpeed] = useState(0);
  const [score, setScore] = useState(0);
  const [aiCars, setAICars] = useState([
    { id: 1, position: { x: 400, y: 200 }, rotation: 90, speed: 0, color: 'silver' },
    { id: 2, position: { x: 200, y: 300 }, rotation: 0, speed: 0, color: 'black' },
    { id: 3, position: { x: 600, y: 300 }, rotation: 180, speed: 0, color: 'silver' },
  ]);
  const keysPressed = useRef({});
  const gameLoopRef = useRef(null);
  const speedRef = useRef(0);
  const rotationRef = useRef(90);
  const aiCarsRef = useRef(aiCars.map(car => ({ ...car, speed: 5 })));

  const MAX_SPEED = 10;
  const MAX_REVERSE_SPEED = -5;
  const ACCELERATION = 0.3;
  const DECELERATION = 0.15;
  const ROTATION_SPEED = 5;

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    // Function to check if position is within valid track boundaries
    const isOnTrack = (x, y) => {
      const centerX = 400;
      const centerY = 300;
      const outerRadiusX = 280;
      const outerRadiusY = 200;
      const innerRadiusX = 200;
      const innerRadiusY = 120;

      // Check if point is inside outer ellipse and outside inner ellipse
      const distToOuter = Math.pow((x - centerX) / outerRadiusX, 2) + Math.pow((y - centerY) / outerRadiusY, 2);
      const distToInner = Math.pow((x - centerX) / innerRadiusX, 2) + Math.pow((y - centerY) / innerRadiusY, 2);

      return distToOuter <= 1 && distToInner >= 1;
    };

    // Function to drive AI car along the track
    const driveAICar = (aiCar) => {
      const { position, rotation, speed } = aiCar;
      let newX = position.x;
      let newY = position.y;
      let newRotation = rotation;
      let newSpeed = speed;

      // Calculate angle from center for circular track following
      const centerX = 400;
      const centerY = 300;
      const angle = Math.atan2(position.y - centerY, position.x - centerX);
      const targetRotation = (angle * 180) / Math.PI + 90; // Perpendicular to radius

      // Smooth rotation adjustment
      let rotDiff = targetRotation - newRotation;
      if (rotDiff > 180) rotDiff -= 360;
      if (rotDiff < -180) rotDiff += 360;
      newRotation += rotDiff * 0.08; // Smooth turning

      // Maintain constant speed around track
      newSpeed = 6;
      const radians = (newRotation * Math.PI) / 180;
      newX += Math.sin(radians) * newSpeed;
      newY -= Math.cos(radians) * newSpeed;

      // Check boundaries - if AI car would go outside, don't move it
      if (!isOnTrack(newX, newY)) {
        // Keep previous position and adjust rotation to stay on track
        newX = position.x;
        newY = position.y;
        newRotation += 8; // Increase turning angle to get back on track
      }

      return { ...aiCar, position: { x: newX, y: newY }, rotation: newRotation, speed: newSpeed };
    };

    gameLoopRef.current = setInterval(() => {
      // Update AI cars
      const newAICars = aiCarsRef.current.map(driveAICar);
      aiCarsRef.current = newAICars;
      setAICars(newAICars);

      // Update player car
      setCarPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;
        const keys = keysPressed.current;

        // Handle rotation
        if (keys['arrowleft'] || keys['a']) {
          rotationRef.current -= ROTATION_SPEED;
        }
        if (keys['arrowright'] || keys['d']) {
          rotationRef.current += ROTATION_SPEED;
        }

        // Handle acceleration
        if (keys['arrowup'] || keys['w']) {
          speedRef.current = Math.min(speedRef.current + ACCELERATION, MAX_SPEED);
        } else if (keys['arrowdown'] || keys['s']) {
          speedRef.current = Math.max(speedRef.current - ACCELERATION, MAX_REVERSE_SPEED);
        } else {
          // Deceleration when no keys pressed
          if (speedRef.current > 0) {
            speedRef.current = Math.max(speedRef.current - DECELERATION, 0);
          } else if (speedRef.current < 0) {
            speedRef.current = Math.min(speedRef.current + DECELERATION, 0);
          }
        }

        // Calculate movement
        const radians = (rotationRef.current * Math.PI) / 180;
        newX += Math.sin(radians) * speedRef.current;
        newY -= Math.cos(radians) * speedRef.current;

        // Collision detection - check if new position is on track
        if (!isOnTrack(newX, newY)) {
          // Car crashed into border - reduce speed significantly and don't move
          speedRef.current *= -0.3; // Bounce back effect
          newX = prev.x;
          newY = prev.y;
        }

        // Update score based on speed
        setScore((prev) => prev + Math.abs(speedRef.current));
        setSpeed(speedRef.current);
        setCarRotation(rotationRef.current);

        return { x: newX, y: newY };
      });
    }, 1000 / 60); // 60 FPS

    return () => clearInterval(gameLoopRef.current);
  }, []);

  return (
    <div className="game-container">
      <div className="game-canvas">
        <Track />
        {aiCars.map((aiCar) => (
          <AICar
            key={aiCar.id}
            position={aiCar.position}
            rotation={aiCar.rotation}
            color={aiCar.color}
          />
        ))}
        <Car position={carPosition} rotation={carRotation} />
        
        <div className="hud">
          <div className="hud-item">
            <span className="label">Speed:</span>
            <span className="value">{Math.abs(Math.round(speed * 10))}</span>
          </div>
          <div className="hud-item">
            <span className="label">Score:</span>
            <span className="value">{Math.round(score)}</span>
          </div>
        </div>

        <div className="controls-info">
          <p>↑/W - Accelerate | ↓/S - Brake | ←/A - Turn Left | →/D - Turn Right</p>
        </div>
      </div>
    </div>
  );
}
