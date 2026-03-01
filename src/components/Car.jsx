import React from 'react';
import '../styles/Car.css';

export default function Car({ position, rotation }) {
  return (
    <div
      className="car"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
      }}
    >
      {/* Car body */}
      <div className="car-body">
        {/* Front spoiler */}
        <div className="front-spoiler"></div>

        {/* Driver - Charles Leclerc */}
        <div className="character driver">
          <div className="head">
            <div className="helmet">C</div>
          </div>
          <div className="body"></div>
        </div>

        {/* Passenger - Wife */}
        <div className="character passenger">
          <div className="head">
            <div className="helmet">J</div>
          </div>
          <div className="body"></div>
        </div>

        {/* Car windows */}
        <div className="window window-front"></div>
        <div className="window window-rear"></div>

        {/* Rear wing */}
        <div className="rear-wing"></div>
      </div>

      {/* Wheels */}
      <div className="wheel wheel-front-left"></div>
      <div className="wheel wheel-front-right"></div>
      <div className="wheel wheel-rear-left"></div>
      <div className="wheel wheel-rear-right"></div>
    </div>
  );
}
