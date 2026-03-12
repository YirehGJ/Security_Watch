'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, Clock, ShieldAlert, X, Info } from 'lucide-react';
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
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none italic">SECURITY WATCH</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1">Panel Estudiantil | Vigilancia Activa</p>
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button className="w-14 h-14 bg-[#FCB400] hover:bg-[#D39200] text-black rounded-2xl shadow-[0_10px_20px_rgba(252,180,0,0.3)] border-none relative group transition-all hover:scale-105">
                <Bell className="w-7 h-7 fill-current" />
                {news.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {news.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 bg-white border-slate-200 rounded-2xl shadow-2xl mr-8 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#FCB400]" /> NOVEDADES DEL CAMPUS
                </h3>
              </div>
              <ScrollArea className="h-64 p-4">
                {news.length === 0 ? (
                  <p className="text-center text-slate-400 py-8 text-sm font-medium">Sin noticias nuevas</p>
                ) : (
                  <div className="space-y-4">
                    {news.map(item => (
                      <div key={item.id} className="group cursor-pointer border-b border-slate-50 pb-3 last:border-0">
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

        <div className="flex-1 relative rounded-[3rem] overflow-hidden border-[12px] border-slate-100 shadow-2xl group bg-slate-50">
          <CampusMap />
          
          {/* Botón Flotante - Bandeja de Noticias Rápida */}
          <div className="absolute bottom-8 right-8 z-10">
            <Button 
              onClick={() => setInboxOpen(!inboxOpen)}
              className="w-16 h-16 rounded-full bg-slate-900 hover:bg-black text-white shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform border-4 border-white"
            >
              {inboxOpen ? <X className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
            </Button>
            
            {inboxOpen && (
              <div className="absolute bottom-20 right-0 w-72 bg-white p-5 rounded-[2.5rem] shadow-2xl border border-slate-100 animate-in slide-in-from-bottom-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Estado de Seguridad</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 rounded-2xl border border-red-100">
                    <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                    <span className="text-xs font-black text-red-600 uppercase">Sin Amenazas Activas</span>
                  </div>
                  <Button className="w-full justify-start text-[10px] font-black bg-slate-50 text-slate-600 hover:bg-slate-100 border-none rounded-xl py-6">
                    🚨 SOLICITAR ASISTENCIA
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-4">
          <Card className="bg-slate-50 border-none rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-100 rounded-2xl shadow-inner">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Estado de Zonas</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Actualizado hace 5m</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <span className="text-sm font-bold text-slate-700">Biblioteca Central</span>
                  <span className="text-[10px] font-black text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase">Acceso Libre</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <span className="text-sm font-bold text-slate-700">Edificio de Ingeniería</span>
                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase">Restringido</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-50 border-none rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-100 rounded-2xl shadow-inner">
                  <Bell className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Última Noticia</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Enviada por Educador</p>
                </div>
              </div>
              {news.length > 0 ? (
                <div className="p-5 bg-white rounded-[2rem] border-l-8 border-l-[#FCB400] shadow-md">
                  <h4 className="text-sm font-black text-slate-900 mb-2 uppercase italic">{news[0].title}</h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-3">{news[0].content}</p>
                </div>
              ) : (
                <p className="text-center text-slate-300 py-10 font-bold uppercase tracking-widest text-xs">Sin noticias recientes</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
