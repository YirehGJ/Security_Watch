import React from 'react';
import Image from 'next/image';

export const WolfLogo = ({ className = "w-12 h-12" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image 
        src="/images/LOBOLOGO.png" 
        alt="SECURITY WATCH LOGO"
        fill
        className="object-contain drop-shadow-[0_0_15px_rgba(252,180,0,0.4)]"
        priority
      />
    </div>
  );
};
