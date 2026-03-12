'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CampusMap = () => {
  // Usamos una imagen estática para representar el mapa ficticio del campus
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-[2.5rem] overflow-hidden bg-slate-200 group shadow-inner">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt="Mapa Ficticio del Campus"
          fill
          className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
          priority
        />
      ) : (
        <div className="w-full h-full bg-slate-300 flex items-center justify-center">
          <p className="text-slate-500 font-black uppercase tracking-widest text-sm italic">Cargando Cartografía Digital...</p>
        </div>
      )}

      {/* Grid ficticio de seguridad */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
      
      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/30 pointer-events-none" />
      
      {/* Marcadores de Seguridad Ficticios */}
      <div className="absolute top-[20%] left-[45%] group/pin cursor-pointer">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-ping" />
          <MapPin className="text-blue-600 w-8 h-8 drop-shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
          <div className="absolute -bottom-10 bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover/pin:opacity-100 transition-opacity uppercase tracking-widest whitespace-nowrap">
            Biblioteca Central
          </div>
        </div>
      </div>

      <div className="absolute top-[60%] right-[30%] group/pin cursor-pointer">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-12 h-12 bg-amber-500/20 rounded-full animate-ping" />
          <MapPin className="text-[#FCB400] w-8 h-8 drop-shadow-[0_0_10px_rgba(252,180,0,0.8)]" />
          <div className="absolute -bottom-10 bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover/pin:opacity-100 transition-opacity uppercase tracking-widest whitespace-nowrap">
            Área de Laboratorios
          </div>
        </div>
      </div>

      {/* Etiquetas de Estado */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Sistemas OK</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
          <Info className="w-3 h-3 text-[#FCB400]" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest italic">Sector A: Despejado</span>
        </div>
      </div>

      <div className="absolute top-6 right-6">
        <div className="bg-[#FCB400] text-black text-[10px] font-black tracking-widest uppercase px-5 py-2 rounded-full shadow-2xl border-none">
          Vigilancia en Tiempo Real
        </div>
      </div>
    </div>
  );
};
