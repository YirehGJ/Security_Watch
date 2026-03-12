'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  MapPin, 
  CheckCircle2,
  AlertTriangle,
  Bell,
  Send,
  Radio,
  ClipboardList,
  Ticket as TicketIcon
} from 'lucide-react';
import { useStore, Ticket, Severity } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function EmergencyDashboard() {
  const { tickets, updateTicket, filterSeverity, setActiveAlert } = useStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertForm, setAlertForm] = useState({ title: '', body: '', severity: 'ALTO' as Severity });

  const filteredTickets = tickets.filter(t => 
    t.status === 'pending' && (filterSeverity === 'ALL' || t.severity === filterSeverity)
  );

  const resolveTicket = (id: string) => {
    updateTicket(id, { status: 'resolved' });
    setSelectedTicket(null);
  };

  const handleSendGlobalAlert = () => {
    if (!alertForm.title || !alertForm.body) return;
    setActiveAlert(alertForm);
    setShowAlertModal(false);
    setAlertForm({ title: '', body: '', severity: 'ALTO' });
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">SECURITY WATCH</h1>
            <p className="text-red-600 font-bold tracking-[0.2em] uppercase text-xs mt-1 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" /> Centro de Operaciones Críticas
            </p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
          {/* Columna de Cards de Reportes */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-black text-slate-400 text-xs uppercase tracking-widest">Incidencias Activas</h3>
              <span className="bg-red-100 text-red-600 text-[10px] font-black px-2 py-0.5 rounded-full">
                {filteredTickets.length} REPORTES
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {filteredTickets.map(ticket => (
                <div 
                  key={ticket.id} 
                  onClick={() => setSelectedTicket(ticket)}
                  className={`p-5 rounded-[2.5rem] cursor-pointer transition-all duration-300 border-2 ${
                    selectedTicket?.id === ticket.id 
                      ? 'bg-slate-900 border-[#FCB400] text-white scale-[1.02] shadow-2xl' 
                      : 'bg-slate-50 border-transparent hover:border-slate-200 text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                      ticket.severity === 'ALTO' ? 'bg-red-600 text-white' : 
                      ticket.severity === 'MEDIO' ? 'bg-blue-600 text-white' : 'bg-[#FCB400] text-black'
                    }`}>{ticket.severity}</span>
                    {ticket.type === 'REPORTE' ? <ClipboardList className="w-4 h-4 opacity-50" /> : <TicketIcon className="w-4 h-4 opacity-50" />}
                  </div>
                  <h4 className="font-black text-lg leading-tight uppercase italic">{ticket.title}</h4>
                  <div className="flex items-center gap-2 mt-4 text-[10px] opacity-60 font-black tracking-widest">
                    <MapPin className="w-3 h-3" /> {ticket.location || 'UBICACIÓN DESCONOCIDA'}
                  </div>
                </div>
              ))}
              {filteredTickets.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-slate-300">
                  <ShieldAlert className="w-16 h-16 opacity-10 mb-4" />
                  <p className="font-black uppercase tracking-widest text-xs">Sin incidencias pendientes</p>
                </div>
              )}
            </div>
          </div>

          {/* Detalles del Reporte Seleccionado */}
          <Card className="lg:col-span-7 bg-white border-slate-100 rounded-[3rem] flex flex-col overflow-hidden shadow-2xl border-4 relative group">
            <CardContent className="flex-1 p-10">
              {selectedTicket ? (
                <div className="h-full flex flex-col space-y-8 animate-in fade-in duration-500">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-xl shadow-lg">
                        {selectedTicket.userName.charAt(0)}
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-slate-900 leading-none uppercase italic tracking-tighter">{selectedTicket.title}</h2>
                        <p className="text-[10px] text-slate-400 font-bold tracking-[0.3em] uppercase mt-2">
                          {selectedTicket.type === 'TICKET' ? 'Ticket de' : 'Reporte de'} {selectedTicket.userName}
                        </p>
                      </div>
                    </div>
                    <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                      <p className="text-base text-slate-600 leading-relaxed font-medium italic">"{selectedTicket.description}"</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Ubicación</p>
                        <p className="text-xs font-bold text-slate-900">{selectedTicket.location}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Severidad</p>
                        <p className="text-xs font-bold text-slate-900">{selectedTicket.severity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Button 
                      onClick={() => resolveTicket(selectedTicket.id)}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-8 rounded-[1.5rem] shadow-[0_15px_30px_rgba(34,197,94,0.3)] text-xl uppercase tracking-tighter transition-all hover:scale-[1.02]"
                    >
                      <CheckCircle2 className="w-7 h-7 mr-3" /> Marcar como Resuelto
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-200 space-y-6">
                  <AlertTriangle className="w-24 h-24 opacity-5" />
                  <p className="font-black tracking-[0.4em] uppercase text-slate-300 text-sm">Seleccione una incidencia para gestionar</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Botón Flotante Alerta Global */}
        <div className="fixed bottom-12 right-12 z-50">
          <Button 
            onClick={() => setShowAlertModal(true)}
            className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-[0_15px_40px_rgba(220,38,38,0.5)] border-4 border-white flex items-center justify-center group transition-all hover:scale-110"
          >
            <Bell className="w-10 h-10 fill-current animate-bounce" />
          </Button>
        </div>
      </div>

      <Dialog open={showAlertModal} onOpenChange={setShowAlertModal}>
        <DialogContent className="bg-slate-900 border-red-600 border-4 rounded-[3rem] text-white p-10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-4xl font-black uppercase text-red-500 italic tracking-tighter flex items-center gap-4">
              <AlertTriangle className="w-10 h-10" /> EMISIÓN DE ALERTA GLOBAL
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-8 py-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Nivel de Amenaza</label>
              <Select value={alertForm.severity} onValueChange={(v: Severity) => setAlertForm({ ...alertForm, severity: v })}>
                <SelectTrigger className="bg-white/5 border-white/10 h-16 rounded-2xl text-lg font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/10 text-white">
                  <SelectItem value="ALTO">NIVEL 1: CRÍTICO / ALTO</SelectItem>
                  <SelectItem value="MEDIO">NIVEL 2: PRECAUCIÓN / MEDIO</SelectItem>
                  <SelectItem value="BAJO">NIVEL 3: INFORMATIVO / BAJO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Título de la Alerta</label>
              <Input 
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="Ej. EVACUACIÓN BLOQUE A"
                className="bg-white/5 border-white/10 h-16 rounded-2xl placeholder:text-white/20 text-lg font-bold uppercase"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Instrucciones de Seguridad</label>
              <Textarea 
                value={alertForm.body}
                onChange={(e) => setAlertForm({ ...alertForm, body: e.target.value })}
                placeholder="Escriba las acciones inmediatas..."
                className="bg-white/5 border-white/10 rounded-[2rem] min-h-[150px] placeholder:text-white/20 text-base font-medium leading-relaxed"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handleSendGlobalAlert}
              className="w-full bg-red-600 text-white font-black py-10 rounded-[2rem] hover:bg-white hover:text-red-600 transition-all shadow-[0_20px_50px_rgba(220,38,38,0.3)] text-2xl tracking-tighter"
            >
              <Send className="w-8 h-8 mr-4" /> ACTIVAR SEÑAL DE EMERGENCIA
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
