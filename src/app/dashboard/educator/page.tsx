'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, Users, Clock, AlertTriangle } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function EducatorDashboard() {
  const { tickets, news } = useStore();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">GESTIÓN ACADÉMICA</h1>
            <p className="text-[#FCB400] font-bold tracking-widest uppercase text-sm">Panel de Educador</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-[#FCB400] hover:bg-[#D39200] text-black font-bold px-6 rounded-xl">
              <Newspaper className="w-4 h-4 mr-2" /> Nueva Noticia
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CampusMap />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-slate-50 border-slate-200 shadow-sm rounded-[1.5rem]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                    <Users className="w-5 h-5 text-[#FCB400]" /> Tickets de Estudiantes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tickets.slice(0, 3).map(ticket => (
                    <div key={ticket.id} className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#FCB400]/40 transition-all cursor-pointer">
                      <div className="flex justify-between mb-1">
                        <span className="text-[10px] font-bold text-[#FCB400] uppercase">{ticket.userName}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          ticket.severity === 'ALTO' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>{ticket.severity}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{ticket.title}</h4>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-slate-50 border-slate-200 shadow-sm rounded-[1.5rem]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                    <Newspaper className="w-5 h-5 text-blue-500" /> Últimas Noticias
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {news.map(item => (
                    <div key={item.id} className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-600 line-clamp-2">{item.content}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="bg-red-50 border-red-200 shadow-sm rounded-[1.5rem] overflow-hidden">
              <CardHeader className="bg-red-100 border-b border-red-200">
                <CardTitle className="text-lg text-red-700 flex items-center gap-2 uppercase">
                  <AlertTriangle className="w-5 h-5" /> Alertas Críticas
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-slate-800 font-medium">
                <div className="border border-red-200 p-4 rounded-lg bg-white">
                  <span className="text-[10px] font-bold text-red-600 block mb-1 uppercase">Importante</span>
                  <p className="text-xs">Simulacro de evacuación programado para mañana 10:00 AM</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
