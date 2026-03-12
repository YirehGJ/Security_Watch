
'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CampusMap = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-[500px] rounded-xl overflow-hidden border border-primary/20 bg-card group">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          fill
          className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-10000"
          data-ai-hint={mapImage.imageHint}
        />
      ) : (
        <div className="w-full h-full bg-muted flex items-center justify-center">
          <p>Map Loading...</p>
        </div>
      )}

      {/* Stylized UI Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
      
      {/* Interactive Markers Mockup */}
      <div className="absolute top-1/4 left-1/3 group/pin cursor-pointer">
        <div className="relative">
          <MapPin className="text-status-medio w-8 h-8 drop-shadow-[0_0_10px_rgba(51,185,226,0.8)] animate-bounce" />
          <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 bg-black/80 border border-status-medio px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
            Science Building
          </div>
        </div>
      </div>

      <div className="absolute bottom-1/3 right-1/4 group/pin cursor-pointer">
        <div className="relative">
          <MapPin className="text-primary w-8 h-8 drop-shadow-[0_0_10px_rgba(252,180,0,0.8)]" />
          <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 bg-black/80 border border-primary px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
            Main Library
          </div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 hover:bg-black">
          <Info className="w-4 h-4 mr-2" /> View Details
        </Button>
      </div>

      <div className="absolute top-4 right-4 text-primary text-xs font-bold tracking-widest uppercase bg-black/60 px-3 py-1.5 rounded-full border border-primary/40 backdrop-blur-md">
        Active Security Scanning
      </div>
    </div>
  );
};
