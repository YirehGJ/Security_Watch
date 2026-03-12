
'use client';

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Info, Target, Crosshair, Navigation, Activity } from 'lucide-react';

export const CampusMap = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'campus-map');

  return (
    <div className="relative w-full h-full min-h-[600px] rounded-[3rem] overflow-hidden bg-black group shadow-[inset_0_0_150px_rgba(0,0,0,1)] border-4 border-white/5">
      {/* Imagen Base Satelital */}
      {mapImage ? (
        <div className="absolute inset-0">
          <Image
            src={mapImage.imageUrl}
            alt="Mapa Satelital Táctico"
            fill
            className="object-cover opacity-40 group-hover:scale-110 transition-transform duration-[6000ms] grayscale brightness-50 contrast-150 sepia-[0.2] hue-rotate-[180deg]"
            priority
            data-ai-hint="satellite city map"
          />
          {/* Capa de brillo en calles simulada */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(252,180,0,0.1),transparent)] mix-blend-screen" />
        </div>
      ) : (
        <div className="w-full h-full bg-slate-950 flex items-center justify-center">
          <p className="text-[#FCB400] font-black uppercase tracking-widest text-sm italic animate-pulse">Sincronizando Satélite Sentinel-1...</p>
        </div>
      )}

      {/* Capa de Escaneo Animada */}
      <div className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#FCB400] to-transparent shadow-[0_0_25px_#FCB400] animate-scan pointer-events-none z-10 opacity-70" />

      {/* Cuadrícula de Seguridad Neón (Calles/Cuadras) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(252,180,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(252,180,0,0.1)_1px,transparent_1px)] bg-[length:80px_80px] pointer-events-none opacity-30" />
      
      {/* Simulación de Tráfico (Líneas de flujo) */}
      <div className="absolute top-[30%] left-0 w-full h-[2px] bg-red-600/20 shadow-[0_0_10px_red] -rotate-12 pointer-events-none" />
      <div className="absolute top-[45%] left-0 w-full h-[2px] bg-[#FCB400]/20 shadow-[0_0_10px_#FCB400] rotate-45 pointer-events-none" />

      {/* Marcadores de Seguridad Dinámicos */}
      <div className="absolute top-[25%] left-[40%] group/pin cursor-pointer z-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 bg-[#FCB400]/10 rounded-full animate-ping border border-[#FCB400]/30" />
          <div className="absolute w-14 h-14 bg-[#FCB400]/5 rounded-full border border-[#FCB400]/50" />
          <Target className="text-[#FCB400] w-12 h-12 drop-shadow-[0_0_20px_#FCB400] animate-pulse" />
          <div className="absolute -top-14 bg-black/95 border-2 border-[#FCB400] text-[#FCB400] text-[10px] font-black px-5 py-2.5 rounded-2xl opacity-0 group-hover/pin:opacity-100 transition-all uppercase tracking-[0.2em] whitespace-nowrap shadow-[0_0_40px_rgba(252,180,0,0.5)] scale-90 group-hover/pin:scale-100 backdrop-blur-md">
            OBJETIVO ALFA: ZONA RESIDENCIAL
          </div>
        </div>
      </div>

      <div className="absolute bottom-[30%] right-[25%] group/pin cursor-pointer z-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-20 h-20 bg-blue-600/10 rounded-full animate-ping border border-blue-600/30" />
          <div className="absolute w-12 h-12 bg-blue-600/5 rounded-full border border-blue-600/50" />
          <Crosshair className="text-blue-500 w-10 h-10 drop-shadow-[0_0_20px_#3b82f6]" />
          <div className="absolute -top-14 bg-black/95 border-2 border-blue-600 text-blue-400 text-[10px] font-black px-5 py-2.5 rounded-2xl opacity-0 group-hover/pin:opacity-100 transition-all uppercase tracking-[0.2em] whitespace-nowrap shadow-[0_0_40px_rgba(59,130,246,0.5)] scale-90 group-hover/pin:scale-100 backdrop-blur-md">
            NODO GAMA: TRAFICO FLUIDO
          </div>
        </div>
      </div>

      {/* HUD: Status Satelital */}
      <div className="absolute top-10 left-10 flex flex-col gap-5 z-30">
        <div className="flex items-center gap-4 bg-black/90 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border-2 border-green-500/50 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_#22c55e]" />
          <div className="flex flex-col">
            <span className="text-[11px] font-black text-green-500 uppercase tracking-widest leading-none">SAT_FEED: SENTINEL_ONLINE</span>
            <span className="text-[9px] font-bold text-green-500/70 uppercase mt-1">RES: 0.5m/px | ALT: 420km</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 bg-black/90 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border-2 border-[#FCB400]/50 shadow-[0_0_40px_rgba(252,180,0,0.3)]">
          <Activity className="w-5 h-5 text-[#FCB400] animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[11px] font-black text-[#FCB400] uppercase tracking-widest leading-none">DETECCIÓN DE FLUJO ACTIVA</span>
            <span className="text-[9px] font-bold text-[#FCB400]/70 uppercase mt-1">SISTEMA: VIGILANCIA N1</span>
          </div>
        </div>
      </div>

      {/* HUD: Coordenadas y Logs */}
      <div className="absolute bottom-10 left-10 z-30 opacity-80">
        <div className="text-[9px] font-black text-slate-500 flex flex-col gap-2 tracking-[0.4em] uppercase font-mono">
          <div className="flex items-center gap-2"><Navigation className="w-3 h-3 text-[#FCB400]" /> LAT: 19.4326 | LON: -99.1332</div>
          <div>// RENDER_ENGINE: VULKAN_TACTICAL</div>
          <div>// STREAM_ID: SC-MAP-ALPHA-01</div>
        </div>
      </div>

      <div className="absolute top-10 right-10 z-30">
        <div className="bg-[#FCB400] text-black text-[11px] font-black tracking-[0.4em] uppercase px-10 py-5 rounded-[2rem] shadow-[0_0_50px_rgba(252,180,0,0.6)] border-none italic backdrop-blur-sm animate-pulse">
          RASTREO SATELITAL...
        </div>
      </div>

      {/* Viñeta Neón Final */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,1)] border-[30px] border-black/10" />
    </div>
  );
};
