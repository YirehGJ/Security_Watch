'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info } from 'lucide-react';

export const CampusMap = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-[2.5rem] overflow-hidden bg-black group shadow-inner border border-white/5">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt="Mapa Ficticio del Campus"
          fill
          className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-[2000ms] grayscale"
          priority
        />
      ) : (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center">
          <p className="text-[#FCB400] font-black uppercase tracking-widest text-sm italic animate-pulse">Cargando Cartografía Digital...</p>
        </div>
      )}

      {/* Grid de seguridad neón */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(252,180,0,0.05)_1px,transparent_1px)] bg-[length:40px_40px] pointer-events-none opacity-50" />
      
      {/* Marcadores de Seguridad Neón */}
      <div className="absolute top-[25%] left-[40%] group/pin cursor-pointer">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-14 h-14 bg-[#FCB400]/20 rounded-full animate-ping shadow-[0_0_20px_#FCB400]" />
          <MapPin className="text-[#FCB400] w-10 h-10 drop-shadow-[0_0_15px_rgba(252,180,0,1)]" />
          <div className="absolute -bottom-12 bg-black/90 border border-[#FCB400]/40 text-[#FCB400] text-[9px] font-black px-3 py-1.5 rounded-xl opacity-0 group-hover/pin:opacity-100 transition-opacity uppercase tracking-[0.2em] whitespace-nowrap shadow-2xl">
            SISTEMA CENTRAL
          </div>
        </div>
      </div>

      <div className="absolute top-[55%] right-[25%] group/pin cursor-pointer">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-14 h-14 bg-blue-500/20 rounded-full animate-ping shadow-[0_0_20px_#3b82f6]" />
          <MapPin className="text-blue-500 w-10 h-10 drop-shadow-[0_0_15px_rgba(59,130,246,1)]" />
          <div className="absolute -bottom-12 bg-black/90 border border-blue-500/40 text-blue-400 text-[9px] font-black px-3 py-1.5 rounded-xl opacity-0 group-hover/pin:opacity-100 transition-opacity uppercase tracking-[0.2em] whitespace-nowrap shadow-2xl">
            MODULO CIENTIFICO
          </div>
        </div>
      </div>

      {/* Etiquetas de Estado Neón */}
      <div className="absolute top-8 left-8 flex flex-col gap-3">
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-green-500/40 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
          <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">RED OPERATIVA</span>
        </div>
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-[#FCB400]/40 shadow-[0_0_20px_rgba(252,180,0,0.1)]">
          <Info className="w-4 h-4 text-[#FCB400]" />
          <span className="text-[10px] font-black text-[#FCB400] uppercase tracking-widest italic">Vigilancia Nivel 1</span>
        </div>
      </div>

      <div className="absolute top-8 right-8">
        <div className="bg-[#FCB400] text-black text-[10px] font-black tracking-widest uppercase px-6 py-3 rounded-2xl shadow-[0_0_30px_rgba(252,180,0,0.4)] border-none">
          ESCANEANDO CAMPUS
        </div>
      </div>
    </div>
  );
};