'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { AlertOctagon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { activeAlert, setActiveAlert } = useStore();

  return (
    <div className="h-screen bg-black flex p-0 overflow-hidden font-body relative">
      {/* Sidebar Permanente */}
      <Sidebar />
      
      {/* Contenedor Principal Inset OSCURO */}
      <div className="flex-1 flex flex-col relative my-4 mr-4 bg-[#0d0221]/80 rounded-[3rem] shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden border-[1px] border-white/10 backdrop-blur-3xl">
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto text-white scrollbar-hide">
          <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
            {children}
          </div>
        </main>
      </div>

      {/* Ventana Emergente de Alerta Global Crítica */}
      <Dialog open={!!activeAlert} onOpenChange={() => setActiveAlert(null)}>
        <DialogContent className={cn(
          "border-[4px] text-white p-12 rounded-[3.5rem] max-w-2xl shadow-[0_0_100px_rgba(0,0,0,1)] z-[100] outline-none",
          activeAlert?.severity === 'ALTO' ? "bg-red-950/90 border-red-600 neon-red" : 
          activeAlert?.severity === 'MEDIO' ? "bg-blue-950/90 border-blue-600" : "bg-amber-950/90 border-[#FCB400] neon-amber"
        )}>
          <DialogHeader className="flex flex-col items-center gap-8 text-center">
            <div className={cn(
              "p-8 rounded-full animate-pulse shadow-2xl",
              activeAlert?.severity === 'ALTO' ? "bg-red-600/20" : 
              activeAlert?.severity === 'MEDIO' ? "bg-blue-600/20" : "bg-amber-600/20"
            )}>
              <AlertOctagon className={cn(
                "w-20 h-20",
                activeAlert?.severity === 'ALTO' ? "text-red-500" : 
                activeAlert?.severity === 'MEDIO' ? "text-blue-500" : "text-[#FCB400]"
              )} />
            </div>
            <div className="space-y-4">
              <p className="text-[12px] font-black tracking-[0.6em] uppercase opacity-60">SISTEMA DE ALERTA GLOBAL</p>
              <DialogTitle className="text-5xl font-black uppercase tracking-tighter italic leading-none neon-text-amber">
                {activeAlert?.title}
              </DialogTitle>
            </div>
            <DialogDescription className="text-2xl font-bold text-white leading-relaxed italic opacity-90">
              "{activeAlert?.body}"
            </DialogDescription>
            <Button 
              onClick={() => setActiveAlert(null)}
              className="mt-8 bg-[#FCB400] text-black font-black hover:bg-white px-16 py-10 text-2xl rounded-2xl shadow-2xl transition-all hover:scale-110 uppercase tracking-tighter"
            >
              ENTENDIDO / RECIBIDO
            </Button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};