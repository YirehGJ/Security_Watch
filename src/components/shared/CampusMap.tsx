'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CampusMap = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-[400px] rounded-[2rem] overflow-hidden border border-slate-200 bg-slate-100 group shadow-inner">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          fill
          className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
          data-ai-hint={mapImage.imageHint}
        />
      ) : (
        <div className="w-full h-full bg-slate-200 flex items-center justify-center">
          <p className="text-slate-400 font-bold">Cargando Mapa...</p>
        </div>
      )}

      {/* Overlay gradiente para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />
      
      {/* Marcadores */}
      <div className="absolute top-1/4 left-1/3 group/pin cursor-pointer">
        <MapPin className="text-blue-500 w-8 h-8 drop-shadow-lg animate-bounce" />
      </div>

      <div className="absolute bottom-1/3 right-1/4 group/pin cursor-pointer">
        <MapPin className="text-[#FCB400] w-8 h-8 drop-shadow-lg" />
      </div>

      <div className="absolute top-4 right-4 text-black text-[10px] font-bold tracking-widest uppercase bg-[#FCB400] px-3 py-1.5 rounded-full shadow-lg border-none backdrop-blur-md">
        Monitoreo en Vivo
      </div>
    </div>
  );
};
