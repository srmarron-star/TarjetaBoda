import React from 'react';

const SacredGeometry = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      {/* Metatron's Cube - Top Right */}
      <svg
        className="absolute -top-20 -right-20 w-96 h-96 animate-pulse"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDuration: '8s' }}
      >
        <g stroke="var(--gold-500)" strokeWidth="1.25" strokeLinecap="round">
          {/* Outer hexagon */}
          <path d="M 100 20 L 170 60 L 170 140 L 100 180 L 30 140 L 30 60 Z" />
          
          {/* Inner hexagon */}
          <path d="M 100 50 L 145 75 L 145 125 L 100 150 L 55 125 L 55 75 Z" />
          
          {/* Star of David */}
          <path d="M 100 50 L 145 125 L 55 125 Z" />
          <path d="M 100 150 L 55 75 L 145 75 Z" />
          
          {/* Connecting lines */}
          <line x1="100" y1="20" x2="100" y2="180" />
          <line x1="30" y1="60" x2="170" y2="140" />
          <line x1="30" y1="140" x2="170" y2="60" />
          
          {/* Center circles */}
          <circle cx="100" cy="100" r="25" />
          <circle cx="100" cy="100" r="15" />
          <circle cx="100" cy="100" r="5" fill="var(--gold-500)" />
        </g>
      </svg>

      {/* Flower of Life - Bottom Left */}
      <svg
        className="absolute -bottom-20 -left-20 w-80 h-80 animate-pulse"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDuration: '10s', animationDelay: '1s' }}
      >
        <g stroke="var(--rose-500)" strokeWidth="1.25" fill="none">
          <circle cx="100" cy="100" r="30" />
          <circle cx="100" cy="70" r="30" />
          <circle cx="126" cy="85" r="30" />
          <circle cx="126" cy="115" r="30" />
          <circle cx="100" cy="130" r="30" />
          <circle cx="74" cy="115" r="30" />
          <circle cx="74" cy="85" r="30" />
        </g>
      </svg>

      {/* Golden Spiral - Top Left */}
      <svg
        className="absolute top-10 left-10 w-64 h-64 animate-spin"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDuration: '60s' }}
      >
        <path
          d="M 100 100 Q 100 50 150 50 Q 200 50 200 100 Q 200 150 150 150 Q 100 150 100 100"
          stroke="var(--gold-300)"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
      </svg>

      {/* Seed of Life - Bottom Right */}
      <svg
        className="absolute bottom-10 right-10 w-72 h-72 animate-pulse"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDuration: '12s', animationDelay: '2s' }}
      >
        <g stroke="var(--rose-300)" strokeWidth="1.25" fill="none">
          <circle cx="100" cy="100" r="25" />
          <circle cx="100" cy="75" r="25" />
          <circle cx="122" cy="87.5" r="25" />
          <circle cx="122" cy="112.5" r="25" />
          <circle cx="100" cy="125" r="25" />
          <circle cx="78" cy="112.5" r="25" />
          <circle cx="78" cy="87.5" r="25" />
        </g>
      </svg>

      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0" 
        style={{
          background: 'radial-gradient(120% 120% at 0% 0%, var(--rose-50) 0%, var(--rose-100) 40%, var(--gold-100) 100%)',
          opacity: 0.3
        }}
      />
    </div>
  );
};

export default SacredGeometry;