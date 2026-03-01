import React from 'react';
import '../styles/Track.css';

export default function Track() {
  return (
    <div className="track">
      <div className="track-bg">
        <div className="grass"></div>
        
        {/* Circular racing track */}
        <svg className="circular-track" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          {/* Road surface */}
          <ellipse cx="400" cy="300" rx="280" ry="200" fill="#555" stroke="none" />
          <ellipse cx="400" cy="300" rx="200" ry="120" fill="#228b22" stroke="none" />
          
          {/* Road surface - visible track */}
          <ellipse cx="400" cy="300" rx="280" ry="200" fill="none" stroke="#666" strokeWidth="70" />
          
          {/* Road lines and markings */}
          <g strokeDasharray="30,30" strokeWidth="2" stroke="#ffff00" fill="none">
            <ellipse cx="400" cy="300" rx="240" ry="160" />
            <ellipse cx="400" cy="300" rx="155" ry="95" />
          </g>
          
          {/* Finish/Start line - positioned on the road */}
          <line x1="340" y1="500" x2="460" y2="500" stroke="#ffffff" strokeWidth="6" />
          <line x1="345" y1="498" x2="455" y2="498" stroke="#000000" strokeWidth="3" />
          <line x1="350" y1="496" x2="450" y2="496" stroke="#ffffff" strokeWidth="2" />
        </svg>

        {/* Obstacles positioned around the track */}
        <div className="obstacle obstacle-1"></div>
        <div className="obstacle obstacle-2"></div>
        <div className="obstacle obstacle-3"></div>
        <div className="obstacle obstacle-4"></div>

        {/* Trees around the track */}
        <div className="tree tree-1"></div>
        <div className="tree tree-2"></div>
        <div className="tree tree-3"></div>
        <div className="tree tree-4"></div>
        <div className="tree tree-5"></div>
        <div className="tree tree-6"></div>

        {/* Paparazzi */}
        <div className="paparazzi paparazzi-1">
          <div className="camera"></div>
        </div>
        <div className="paparazzi paparazzi-2">
          <div className="camera"></div>
        </div>
        <div className="paparazzi paparazzi-3">
          <div className="camera"></div>
        </div>
        <div className="paparazzi paparazzi-4">
          <div className="camera"></div>
        </div>
      </div>
    </div>
  );
}
