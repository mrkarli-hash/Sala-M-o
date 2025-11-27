import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Logo Sala-Mío"
    >
      <path 
        fillRule="evenodd"
        clipRule="evenodd"
        d="
          M50 0 L100 50 L50 100 L0 50 L50 0 Z 
          M35 65 L35 35 L50 50 L65 35 L65 65 L58 65 L58 48 L50 56 L42 48 L42 65 L35 65 Z
          M20 30 L26 36 L30 32 L24 26 L20 30 Z
          M30 20 L36 26 L40 22 L34 16 L30 20 Z
          M66 26 L72 32 L76 28 L70 22 L66 26 Z
          M76 36 L82 42 L86 38 L80 32 L76 36 Z
          M24 74 L30 80 L34 76 L28 70 L24 74 Z
          M34 64 L40 70 L44 66 L38 60 L34 64 Z
          M66 74 L60 80 L56 76 L62 70 L66 74 Z
          M76 64 L70 70 L66 66 L72 60 L76 64 Z
        "
      />
    </svg>
  );
};