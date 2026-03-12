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
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight uppercase">CONTROL OPERATIVO</h1>
            <p className="text-red-600 font-bold tracking-widest uppercase text-sm">Respuesta de Emergencia</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 rounded-xl shadow-lg">
              <AlertOctagon className="w-5 h-5 mr-2" /> ALERTA GLOBAL
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-280px)]">
          <Card className="lg:col-span-4 bg-slate-50 border-slate-200 rounded-[1.5rem] flex flex-col h-full overflow-hidden shadow-sm">
            <CardHeader className="border-b border-slate-200 flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-[#FCB400] flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> INCIDENCIAS ACTIVAS
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {tickets.filter(t => t.status === 'pending').map(ticket => (
                <div 
                  key={ticket.id} 
                  onClick={() => setSelectedTicket(ticket)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    selectedTicket?.id === ticket.id 
                      ? 'bg-white border-[#FCB400] shadow-md' 
                      : 'bg-white border-transparent hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      ticket.severity === 'ALTO' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>{ticket.severity}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{ticket.title}</h4>
                  <div className="flex items-center gap-3 mt-3 text-[10px] text-slate-500 font-medium">
                    <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ticket.location}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-8 bg-slate-50 border-slate-200 rounded-[1.5rem] flex flex-col h-full overflow-hidden shadow-sm">
            <CardHeader className="border-b border-slate-200 bg-white">
              <CardTitle className="text-lg text-[#FCB400]">DETALLES DE OPERACIÓN</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
              {selectedTicket ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900">{selectedTicket.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{selectedTicket.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-4">
                      <h4 className="text-xs font-bold text-[#FCB400] uppercase">Acciones</h4>
                      <Button 
                        onClick={() => resolveTicket(selectedTicket.id)}
                        className="w-full justify-start bg-green-500 hover:bg-green-600 text-white rounded-lg"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Finalizar Incidencia
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4">
                  <ShieldAlert className="w-16 h-16 opacity-20" />
                  <p className="font-bold tracking-widest uppercase text-slate-400">Seleccione incidencia</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
