import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Logo Sala-Mío"
    >
      {/* Background Diamond */}
      <path 
        d="M50 0L100 50L50 100L0 50L50 0Z" 
        fill="currentColor"
      />
      {/* Film Strip Holes Top Left */}
      <rect x="15" y="35" width="8" height="8" transform="rotate(-45 15 35)" fill="#0a0a0a" />
      <rect x="25" y="25" width="8" height="8" transform="rotate(-45 25 25)" fill="#0a0a0a" />
      <rect x="35" y="15" width="8" height="8" transform="rotate(-45 35 15)" fill="#0a0a0a" />

      {/* Film Strip Holes Bottom Right */}
      <rect x="65" y="85" width="8" height="8" transform="rotate(-45 65 85)" fill="#0a0a0a" />
      <rect x="75" y="75" width="8" height="8" transform="rotate(-45 75 75)" fill="#0a0a0a" />
      <rect x="85" y="65" width="8" height="8" transform="rotate(-45 85 65)" fill="#0a0a0a" />
      
      {/* The "M" */}
      <path 
        d="M35 65V35L50 50L65 35V65" 
        stroke="#fafafa" // Inverted color for the text inside
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
