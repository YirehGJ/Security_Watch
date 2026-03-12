
'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info, Target, Crosshair } from 'lucide-react';

export const CampusMap = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-full min-h-[600px] rounded-[3rem] overflow-hidden bg-black group shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] border-4 border-white/5">
      {/* Imagen Base del Mapa */}
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt="Mapa Táctico"
          fill
          className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-[4000ms] grayscale brightness-75 contrast-125"
          priority
          data-ai-hint="tactical blueprint"
        />
      ) : (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center">
          <p className="text-[#FCB400] font-black uppercase tracking-widest text-sm italic animate-pulse">Iniciando Protocolo de Cartografía...</p>
        </div>
      )}

      {/* Capa de Escaneo Animada */}
      <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FCB400]/50 to-transparent shadow-[0_0_15px_#FCB400] animate-scan pointer-events-none z-10" />

      {/* Cuadrícula de Seguridad Neón */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(252,180,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(252,180,0,0.05)_1px,transparent_1px)] bg-[length:50px_50px] pointer-events-none opacity-40" />
      
      {/* Marcadores de Seguridad Dinámicos */}
      <div className="absolute top-[20%] left-[35%] group/pin cursor-pointer z-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-20 h-20 bg-[#FCB400]/10 rounded-full animate-ping border border-[#FCB400]/20" />
          <div className="absolute w-12 h-12 bg-[#FCB400]/5 rounded-full border border-[#FCB400]/40" />
          <Target className="text-[#FCB400] w-10 h-10 drop-shadow-[0_0_15px_#FCB400]" />
          <div className="absolute -top-12 bg-black/90 border border-[#FCB400]/40 text-[#FCB400] text-[9px] font-black px-4 py-2 rounded-xl opacity-0 group-hover/pin:opacity-100 transition-all uppercase tracking-[0.2em] whitespace-nowrap shadow-[0_0_30px_rgba(252,180,0,0.4)]">
            SECTOR ALFA: OPERATIVO
          </div>
        </div>
      </div>

      <div className="absolute top-[60%] right-[30%] group/pin cursor-pointer z-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-20 h-20 bg-blue-500/10 rounded-full animate-ping border border-blue-500/20" />
          <div className="absolute w-12 h-12 bg-blue-500/5 rounded-full border border-blue-500/40" />
          <Crosshair className="text-blue-500 w-10 h-10 drop-shadow-[0_0_15px_#3b82f6]" />
          <div className="absolute -top-12 bg-black/90 border border-blue-500/40 text-blue-400 text-[9px] font-black px-4 py-2 rounded-xl opacity-0 group-hover/pin:opacity-100 transition-all uppercase tracking-[0.2em] whitespace-nowrap shadow-[0_0_30px_rgba(59,130,246,0.4)]">
            BLOQUE C: RESTRINGIDO
          </div>
        </div>
      </div>

      {/* HUD: Coordenadas y Etiquetas */}
      <div className="absolute top-8 left-8 flex flex-col gap-4 z-30">
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-green-500/40 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">RED SATELITAL ON</span>
            <span className="text-[8px] font-bold text-green-500/60 uppercase">LAT: 19.4326 N / LON: 99.1332 W</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-[#FCB400]/40 shadow-[0_0_30px_rgba(252,180,0,0.2)]">
          <Info className="w-4 h-4 text-[#FCB400]" />
          <span className="text-[10px] font-black text-[#FCB400] uppercase tracking-widest italic">Vigilancia Crítica N1</span>
        </div>
      </div>

      {/* HUD: Esquinas de Escaneo */}
      <div className="absolute bottom-8 left-8 z-30 opacity-60">
        <div className="text-[8px] font-black text-slate-500 flex flex-col gap-1 tracking-[0.3em] uppercase">
          <div>// SCAN_MODE: TACTICAL_ACTIVE</div>
          <div>// FREQ: 92.4 MHZ</div>
          <div>// AUTH_LEVEL: ROOT_ACCESS</div>
        </div>
      </div>

      <div className="absolute top-8 right-8 z-30">
        <div className="bg-[#FCB400] text-black text-[10px] font-black tracking-[0.3em] uppercase px-8 py-4 rounded-2xl shadow-[0_0_40px_rgba(252,180,0,0.5)] border-none italic">
          ESCANEANDO CAMPUS...
        </div>
      </div>

      {/* Viñeta Neón Final */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] border-[20px] border-black/20" />
    </div>
  );
};
