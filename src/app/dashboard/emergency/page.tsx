'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  Filter, 
  MapPin, 
  Users,
  CheckCircle2,
  AlertOctagon
} from 'lucide-react';
import { useStore, Ticket } from '@/lib/store';

export default function EmergencyDashboard() {
  const { tickets, updateTicket } = useStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const resolveTicket = (id: string) => {
    updateTicket(id, { status: 'resolved' });
    setSelectedTicket(null);
    alert('Incidencia marcada como resuelta.');
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">CONTROL DE INCIDENCIAS</h1>
            <p className="text-status-alto font-medium tracking-widest uppercase text-sm">Respuesta de Emergencia</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-destructive hover:bg-destructive/80 text-white font-bold px-8 glowing-purple">
              <AlertOctagon className="w-5 h-5 mr-2" /> ALERTA GLOBAL
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)]">
          
          {/* Panel 1: Incident List */}
          <Card className="lg:col-span-4 bg-card/40 border-white/10 flex flex-col h-full overflow-hidden">
            <CardHeader className="border-b border-white/10 flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> ACTIVOS
              </CardTitle>
              <Button size="icon" variant="ghost" className="text-muted-foreground"><Filter className="w-4 h-4" /></Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {tickets.filter(t => t.status === 'pending').map(ticket => (
                <div 
                  key={ticket.id} 
                  onClick={() => setSelectedTicket(ticket)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    selectedTicket?.id === ticket.id 
                      ? 'bg-primary/10 border-primary glowing-amber' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      ticket.severity === 'ALTO' ? 'bg-status-alto/20 text-status-alto' : 'bg-status-medio/20 text-status-medio'
                    }`}>{ticket.severity}</span>
                    <span className="text-[10px] text-muted-foreground">{new Date(ticket.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{ticket.title}</h4>
                  <div className="flex items-center gap-3 mt-3 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ticket.location}</div>
                    <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {ticket.userName}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Panel 2: Incident Details */}
          <Card className="lg:col-span-8 bg-card/60 border-white/10 flex flex-col h-full overflow-hidden">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-lg text-primary">DETALLES DE OPERACIÓN</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
              {selectedTicket ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-white">{selectedTicket.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selectedTicket.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-4">
                      <h4 className="text-xs font-bold text-primary uppercase">Acciones Tácticas</h4>
                      <div className="space-y-2">
                        <Button 
                          onClick={() => resolveTicket(selectedTicket.id)}
                          className="w-full justify-start bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" /> Finalizar Incidencia
                        </Button>
                        <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5">
                          <ShieldAlert className="w-4 h-4 mr-2 text-amber-500" /> Escalar a Seguridad Superior
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-4">
                      <h4 className="text-xs font-bold text-primary uppercase">Estado del Sistema</h4>
                      <div className="grid grid-cols-1 gap-2">
                        <div className="bg-black/40 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                          <span className="text-[10px] text-muted-foreground">Respondedores</span>
                          <span className="text-emerald-500 font-bold">12 ACTIVOS</span>
                        </div>
                        <div className="bg-black/40 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                          <span className="text-[10px] text-muted-foreground">Cámaras</span>
                          <span className="text-emerald-500 font-bold">98% OPERATIVAS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-30 space-y-4">
                  <ShieldAlert className="w-16 h-16" />
                  <p className="font-bold tracking-widest uppercase">Seleccione una incidencia para gestionar</p>
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </div>
    </DashboardLayout>
  );
}
