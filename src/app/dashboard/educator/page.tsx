
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, Users, Clock, AlertTriangle } from 'lucide-react';
import { useStore } from '@/lib/store';
import { es } from 'date-fns/locale';

export default function EducatorDashboard() {
  const { tickets, news } = useStore();
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">GESTIÓN ACADÉMICA</h1>
            <p className="text-primary font-medium tracking-widest uppercase text-sm">Panel de Educador</p>
          </div>
          <div className="flex gap-4">
            <Button className="amber-gradient-btn glowing-amber px-6">
              <Newspaper className="w-4 h-4 mr-2" /> Nueva Noticia
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Map and News Area - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            <CampusMap />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-card/50 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" /> Tickets de Estudiantes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tickets.slice(0, 3).map(ticket => (
                    <div key={ticket.id} className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/40 transition-all cursor-pointer">
                      <div className="flex justify-between mb-1">
                        <span className="text-[10px] font-bold text-primary uppercase">{ticket.userName}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          ticket.severity === 'ALTO' ? 'bg-status-alto/20 text-status-alto' : 'bg-status-medio/20 text-status-medio'
                        }`}>{ticket.severity}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{ticket.title}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">Recibido hace 2h</span>
                      </div>
                    </div>
                  ))}
                  <Button variant="link" className="text-primary p-0 h-auto text-xs uppercase font-bold tracking-widest">Ver todos los tickets</Button>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-status-medio" /> Últimas Noticias
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {news.map(item => (
                    <div key={item.id} className="space-y-1">
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{item.content}</p>
                      <span className="text-[10px] text-primary/60 italic">Publicado por {item.author}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar - Calendar & Alerts - 1/3 width */}
          <div className="space-y-8">
            <Card className="bg-card/50 border-primary/20 overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-primary/20">
                <CardTitle className="text-lg text-primary text-center">CALENDARIO DE CAMPUS</CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border border-white/5"
                  locale={es}
                />
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-status-alto/30 overflow-hidden">
              <CardHeader className="bg-status-alto/10 border-b border-status-alto/20">
                <CardTitle className="text-lg text-status-alto flex items-center gap-2 uppercase">
                  <AlertTriangle className="w-5 h-5" /> Alertas Críticas
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="glowing-purple border border-status-alto/40 p-4 rounded-lg bg-status-alto/5">
                  <span className="text-[10px] font-bold text-status-alto block mb-1">HACE 15 MIN</span>
                  <p className="text-xs font-bold text-white">Simulacro de evacuación programado para mañana 10:00 AM</p>
                </div>
                <Button variant="outline" className="w-full border-status-alto/20 hover:bg-status-alto/10 text-status-alto uppercase font-bold text-[10px] tracking-widest">
                  Confirmar Lectura
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
