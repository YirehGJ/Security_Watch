
import React from 'react';

export const WolfLogo = ({ className = "w-12 h-12" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_10px_rgba(252,180,0,0.5)]"
      >
        <path
          d="M50 10L65 40L95 45L70 65L80 95L50 80L20 95L30 65L5 45L35 40L50 10Z"
          fill="#FCB400"
          className="opacity-20"
        />
        <path
          d="M50 15L60 35H40L50 15Z"
          fill="#FCB400"
        />
        <path
          d="M25 45C25 45 35 30 50 30C65 30 75 45 75 45L85 85L50 70L15 85L25 45Z"
          fill="currentColor"
          className="text-primary"
        />
        <circle cx="40" cy="50" r="2" fill="white" />
        <circle cx="60" cy="50" r="2" fill="white" />
        <path
          d="M45 60L50 65L55 60"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
