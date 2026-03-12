import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface WolfLogoProps {
  className?: string;
  glow?: boolean;
}

export const WolfLogo = ({ className = "w-12 h-12", glow = true }: WolfLogoProps) => {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <Image 
        src="/images/LOBOLOGO.png" 
        alt="SECURITY WATCH LOGO"
        fill
        className={cn(
          "object-contain transition-all duration-700",
          glow && "drop-shadow-[0_0_20px_rgba(252,180,0,0.6)]"
        )}
        priority
      />
    </div>
  );
};
