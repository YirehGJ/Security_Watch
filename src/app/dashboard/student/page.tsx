'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, Clock, ShieldAlert, X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function StudentDashboard() {
  const { news } = useStore();
  const [inboxOpen, setInboxOpen] = useState(false);
  
  return (
    <DashboardLayout>
      <div className="h-full flex flex-col space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none italic neon-text-amber">SECURITY WATCH</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1">Panel Estudiantil | Vigilancia Activa</p>
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button className="w-14 h-14 bg-[#FCB400] hover:bg-white text-black rounded-2xl shadow-[0_0_30px_rgba(252,180,0,0.5)] border-none relative transition-all hover:scale-110">
                <Bell className="w-7 h-7 fill-current" />
                {news.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-black animate-pulse">
                    {news.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              side="bottom" 
              align="end" 
              sideOffset={15}
              className="w-80 p-0 bg-slate-950/95 border-[#FCB400]/40 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,1)] backdrop-blur-xl overflow-hidden border-2"
            >
              <div className="p-5 border-b border-white/5 bg-black/40">
                <h3 className="font-black text-white flex items-center gap-2 text-xs uppercase tracking-widest italic neon-text-amber">
                  <MessageSquare className="w-4 h-4 text-[#FCB400]" /> NOVEDADES DEL CAMPUS
                </h3>
              </div>
              <ScrollArea className="h-64 p-5">
                {news.length === 0 ? (
                  <p className="text-center text-slate-500 py-8 text-[10px] font-black uppercase tracking-widest italic">Sin noticias nuevas</p>
                ) : (
                  <div className="space-y-4">
                    {news.map(item => (
                      <div key={item.id} className="group cursor-pointer border-b border-white/5 pb-4 last:border-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[9px] font-black text-[#FCB400] uppercase tracking-tighter">{new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h4 className="text-sm font-black text-white group-hover:text-[#FCB400] transition-colors uppercase italic">{item.title}</h4>
                        <p className="text-[11px] text-slate-400 font-medium leading-relaxed mt-1 line-clamp-2">"{item.content}"</p>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex-1 relative rounded-[3rem] overflow-hidden border-[12px] border-white/5 shadow-2xl group bg-black">
          <CampusMap />
          
          <div className="absolute bottom-8 right-8 z-10">
            <Button 
              onClick={() => setInboxOpen(!inboxOpen)}
              className="w-16 h-16 rounded-full bg-slate-900 hover:bg-[#FCB400] text-white hover:text-black shadow-2xl border-4 border-black/50 transition-all hover:scale-110"
            >
              {inboxOpen ? <X className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
            </Button>
            
            {inboxOpen && (
              <div className="absolute bottom-20 right-0 w-72 bg-slate-950 p-6 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,1)] border-2 border-[#FCB400]/30 animate-in slide-in-from-bottom-4 backdrop-blur-2xl">
                <h4 className="text-[10px] font-black text-[#FCB400] uppercase mb-4 tracking-widest italic neon-text-amber">Estado de Seguridad</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-green-500/10 rounded-2xl border border-green-500/20 shadow-inner">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                    <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Perímetro Seguro</span>
                  </div>
                  <Button className="w-full justify-start text-[10px] font-black bg-white/5 text-white hover:bg-[#FCB400] hover:text-black border-none rounded-2xl py-7 shadow-xl">
                    🚨 SOLICITAR ASISTENCIA
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-4">
          <Card className="bg-black/40 border-2 border-white/10 rounded-[2.5rem] shadow-xl overflow-hidden backdrop-blur-md">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-500/20 rounded-2xl shadow-inner border border-blue-500/30">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-black text-white uppercase tracking-tight text-lg italic">Estado de Zonas</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Actualizado hace 5m</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-5 bg-black/40 rounded-2xl border border-white/5">
                  <span className="text-xs font-black text-slate-300 uppercase italic">Biblioteca Central</span>
                  <span className="text-[9px] font-black text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full uppercase border border-green-400/20">Acceso Libre</span>
                </div>
                <div className="flex justify-between items-center p-5 bg-black/40 rounded-2xl border border-white/5">
                  <span className="text-xs font-black text-slate-300 uppercase italic">Edificio de Ingeniería</span>
                  <span className="text-[9px] font-black text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full uppercase border border-amber-400/20">Restringido</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-2 border-white/10 rounded-[2.5rem] shadow-xl overflow-hidden backdrop-blur-md">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#FCB400]/20 rounded-2xl shadow-inner border border-[#FCB400]/30">
                  <Bell className="w-6 h-6 text-[#FCB400]" />
                </div>
                <div>
                  <h3 className="font-black text-white uppercase tracking-tight text-lg italic">Última Noticia</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Enviada por Supervisión</p>
                </div>
              </div>
              {news.length > 0 ? (
                <div className="p-6 bg-black/60 rounded-[2rem] border-l-[6px] border-[#FCB400] shadow-2xl">
                  <h4 className="text-sm font-black text-[#FCB400] mb-2 uppercase italic tracking-tight">{news[0].title}</h4>
                  <p className="text-[11px] text-slate-400 font-medium leading-relaxed italic line-clamp-3">"{news[0].content}"</p>
                </div>
              ) : (
                <p className="text-center text-slate-700 py-10 font-black uppercase tracking-[0.3em] text-[10px] italic">Sin noticias recientes</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}