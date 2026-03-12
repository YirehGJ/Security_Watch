
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Ticket, MessageSquare, MapPin } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function StudentDashboard() {
  const { tickets, alerts } = useStore();
  
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">VIGILANCIA ACTIVA</h1>
            <p className="text-primary font-medium tracking-widest uppercase text-sm">Panel de Estudiante</p>
          </div>
          <div className="flex gap-4">
            <Button className="amber-gradient-btn glowing-amber px-6">
              <ShieldAlert className="w-4 h-4 mr-2" /> Reporte Urgente
            </Button>
            <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
              <Ticket className="w-4 h-4 mr-2" /> Nuevo Ticket
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Map Area - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <CampusMap />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card/50 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" /> Alertas Recientes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {alerts.slice(0, 2).map(alert => (
                    <div key={alert.id} className={`p-4 rounded-lg border flex flex-col gap-1 ${
                      alert.severity === 'ALTO' ? 'border-status-alto bg-status-alto/5' : 'border-primary/20'
                    }`}>
                      <span className="font-bold text-white text-sm uppercase">{alert.title}</span>
                      <p className="text-xs text-muted-foreground">{alert.body}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-status-medio" /> Zonas de Interés
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-center text-muted-foreground border-b border-white/5 pb-2">
                      <span>Biblioteca Central</span>
                      <span className="text-emerald-500 font-bold">SEGURA</span>
                    </li>
                    <li className="flex justify-between items-center text-muted-foreground border-b border-white/5 pb-2">
                      <span>Lab Química 2</span>
                      <span className="text-amber-500 font-bold">RESTRINGIDA</span>
                    </li>
                    <li className="flex justify-between items-center text-muted-foreground">
                      <span>Estacionamiento Sur</span>
                      <span className="text-emerald-500 font-bold">SEGURA</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Side Info Panel - 1/3 width */}
          <div className="space-y-6">
            <Card className="bg-card/50 border-primary/20 h-full">
              <CardHeader className="border-b border-white/5">
                <CardTitle className="text-xl text-primary font-bold">SOPORTE Y TICKETS</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {tickets.map(ticket => (
                    <div key={ticket.id} className="group cursor-pointer">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-bold text-primary uppercase">{ticket.severity}</span>
                        <span className="text-[10px] text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">{ticket.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{ticket.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${ticket.status === 'resolved' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">{ticket.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-8 text-primary border border-primary/10 hover:bg-primary/5 uppercase font-bold text-xs tracking-widest">
                  Ver Todo el Historial
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
