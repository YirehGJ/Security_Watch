'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { AlertOctagon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { activeAlert, setActiveAlert } = useStore();

  return (
    <div className="min-h-screen bg-[#0d0221] flex p-0 overflow-hidden font-body">
      <Sidebar />
      
      {/* Contenedor Principal Estilo Inset */}
      <div className="flex-1 flex flex-col relative my-4 mr-4 bg-white rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden border-8 border-[#0d0221]">
        <main className="flex-1 p-10 overflow-y-auto text-slate-900 scrollbar-hide">
          <div className="animate-in fade-in slide-in-from-right-8 duration-700 h-full">
            {children}
          </div>
        </main>
      </div>

      {/* Ventana Emergente de Alerta Global */}
      <Dialog open={!!activeAlert} onOpenChange={() => setActiveAlert(null)}>
        <DialogContent className={cn(
          "border-[6px] text-white p-10 rounded-[3rem] max-w-xl shadow-[0_0_100px_rgba(0,0,0,0.5)]",
          activeAlert?.severity === 'ALTO' ? "bg-red-950 border-red-600" : 
          activeAlert?.severity === 'MEDIO' ? "bg-blue-950 border-blue-600" : "bg-amber-950 border-[#FCB400]"
        )}>
          <DialogHeader className="flex flex-col items-center gap-6 text-center">
            <div className={cn(
              "p-6 rounded-full animate-pulse shadow-2xl",
              activeAlert?.severity === 'ALTO' ? "bg-red-600/20" : 
              activeAlert?.severity === 'MEDIO' ? "bg-blue-600/20" : "bg-amber-600/20"
            )}>
              <AlertOctagon className={cn(
                "w-16 h-16",
                activeAlert?.severity === 'ALTO' ? "text-red-500" : 
                activeAlert?.severity === 'MEDIO' ? "text-blue-500" : "text-[#FCB400]"
              )} />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black tracking-[0.5em] uppercase opacity-60">Alerta de Seguridad Activa</p>
              <DialogTitle className="text-4xl font-black uppercase tracking-tighter italic leading-none">
                {activeAlert?.title}
              </DialogTitle>
            </div>
            <DialogDescription className="text-xl font-bold text-white leading-relaxed italic">
              "{activeAlert?.body}"
            </DialogDescription>
            <Button 
              onClick={() => setActiveAlert(null)}
              className="mt-6 bg-white text-black font-black hover:bg-slate-200 px-12 py-8 text-xl rounded-2xl shadow-xl transition-all hover:scale-105"
            >
              CONFIRMAR RECEPCIÓN
            </Button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};
