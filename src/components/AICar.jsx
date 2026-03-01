import React from 'react';
import '../styles/AICar.css';

export default function AICar({ position, rotation, color = 'silver' }) {
  return (
    <div
      className={`ai-car ai-car-${color}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
      }}
    >
      {/* Car body */}
      <div className="ai-car-body">
        {/* Front spoiler */}
        <div className="ai-front-spoiler"></div>

        {/* Driver */}
        <div className="ai-character ai-driver">
          <div className="ai-head">
            <div className="ai-helmet">AI</div>
          </div>
          <div className="ai-body"></div>
        </div>

        {/* Passenger */}
        <div className="ai-character ai-passenger">
          <div className="ai-head">
            <div className="ai-helmet">P</div>
          </div>
          <div className="ai-body"></div>
        </div>

        {/* Car windows */}
        <div className="ai-window ai-window-front"></div>
        <div className="ai-window ai-window-rear"></div>

        {/* Rear wing */}
        <div className="ai-rear-wing"></div>
      </div>

      {/* Wheels */}
      <div className="ai-wheel ai-wheel-front-left"></div>
      <div className="ai-wheel ai-wheel-front-right"></div>
      <div className="ai-wheel ai-wheel-rear-left"></div>
      <div className="ai-wheel ai-wheel-rear-right"></div>
    </div>
  );
}
