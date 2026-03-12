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
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">SECURITY WATCH</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1">Panel de Vigilancia Estudiantil</p>
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button className="w-14 h-14 bg-[#FCB400] hover:bg-[#D39200] text-black rounded-2xl shadow-[0_10px_20px_rgba(252,180,0,0.3)] border-none relative">
                <Bell className="w-7 h-7 fill-current" />
                {news.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    {news.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 bg-white border-slate-200 rounded-2xl shadow-2xl mr-8">
              <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-2xl">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" /> NOTICIAS RECIENTES
                </h3>
              </div>
              <ScrollArea className="h-64 p-4">
                {news.length === 0 ? (
                  <p className="text-center text-slate-400 py-8 text-sm font-medium">Sin noticias nuevas</p>
                ) : (
                  <div className="space-y-4">
                    {news.map(item => (
                      <div key={item.id} className="group cursor-pointer">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{item.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{item.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex-1 relative rounded-[2.5rem] overflow-hidden border-8 border-slate-100 shadow-inner group">
          <CampusMap />
          
          {/* Botón Flotante para Inbox rápido */}
          <div className="absolute bottom-8 right-8 z-10">
            <Button 
              onClick={() => setInboxOpen(!inboxOpen)}
              className="w-16 h-16 rounded-full bg-slate-900 hover:bg-black text-white shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
            >
              {inboxOpen ? <X className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
            </Button>
            
            {inboxOpen && (
              <div className="absolute bottom-20 right-0 w-64 bg-white p-4 rounded-3xl shadow-2xl border border-slate-100 animate-in slide-in-from-bottom-4">
                <h4 className="text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">Reporte Rápido</h4>
                <div className="space-y-2">
                  <Button className="w-full justify-start text-xs font-bold bg-red-50 text-red-600 hover:bg-red-100 border-none rounded-xl py-6">
                    🚨 EMERGENCIA MÉDICA
                  </Button>
                  <Button className="w-full justify-start text-xs font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 border-none rounded-xl py-6">
                    🛡️ ACTIVIDAD SOSPECHOSA
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
          <Card className="bg-slate-50 border-none rounded-[2rem] shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-xl">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-black text-slate-800 uppercase tracking-tight">Estado de Zonas</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-slate-600">Biblioteca Central</span>
                  <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase">Segura</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-slate-600">Gimnasio</span>
                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded-full uppercase">Restringido</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-50 border-none rounded-[2rem] shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-xl">
                  <Bell className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-black text-slate-800 uppercase tracking-tight">Última Alerta</h3>
              </div>
              <div className="p-4 bg-white rounded-2xl border-l-4 border-l-red-500 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 mb-1">Simulacro Programado</h4>
                <p className="text-xs text-slate-500 font-medium">Mañana a las 10:00 AM en el patio central.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
