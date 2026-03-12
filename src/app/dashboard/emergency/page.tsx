'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  MapPin, 
  CheckCircle2,
  AlertTriangle,
  Bell,
  Send,
  Radio
} from 'lucide-react';
import { useStore, Ticket, Severity } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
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
                  className={`p-5 rounded-[2rem] cursor-pointer transition-all duration-300 border-2 ${
                    selectedTicket?.id === ticket.id 
                      ? 'bg-slate-900 border-primary text-white scale-[1.02] shadow-2xl' 
                      : 'bg-slate-50 border-transparent hover:border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                      ticket.severity === 'ALTO' ? 'bg-red-600 text-white' : 
                      ticket.severity === 'MEDIO' ? 'bg-blue-600 text-white' : 'bg-amber-500 text-white'
                    }`}>{ticket.severity}</span>
                  </div>
                  <h4 className="font-black text-lg leading-tight uppercase italic">{ticket.title}</h4>
                  <div className="flex items-center gap-2 mt-4 text-[10px] opacity-60 font-black tracking-widest">
                    <MapPin className="w-3 h-3" /> {ticket.location}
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

          <Card className="lg:col-span-7 bg-white border-slate-100 rounded-[3rem] flex flex-col overflow-hidden shadow-2xl border-4">
            <CardContent className="flex-1 p-8">
              {selectedTicket ? (
                <div className="h-full flex flex-col space-y-8 animate-in fade-in duration-500">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-black">
                        {selectedTicket.userName.charAt(0)}
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-slate-900 leading-none uppercase italic">{selectedTicket.title}</h2>
                        <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mt-1">Reportado por {selectedTicket.userName}</p>
                      </div>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <p className="text-sm text-slate-600 leading-relaxed font-medium italic">"{selectedTicket.description}"</p>
                    </div>
                  </div>

                  <div className="mt-auto grid grid-cols-1 gap-4">
                    <Button 
                      onClick={() => resolveTicket(selectedTicket.id)}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-8 rounded-[1.5rem] shadow-lg text-lg uppercase tracking-tighter"
                    >
                      <CheckCircle2 className="w-6 h-6 mr-3" /> Marcar como Resuelto
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-200 space-y-4">
                  <AlertTriangle className="w-24 h-24 opacity-5" />
                  <p className="font-black tracking-[0.3em] uppercase text-slate-300">Seleccione un reporte</p>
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
        <DialogContent className="bg-slate-900 border-red-600 border-4 rounded-[2.5rem] text-white">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-red-500 italic tracking-tighter flex items-center gap-3">
              <AlertTriangle className="w-8 h-8" /> EMISIÓN DE ALERTA GLOBAL
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nivel de Amenaza</label>
              <Select value={alertForm.severity} onValueChange={(v: Severity) => setAlertForm({ ...alertForm, severity: v })}>
                <SelectTrigger className="bg-white/5 border-white/10 h-14 rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/10 text-white">
                  <SelectItem value="ALTO">CRÍTICO / ALTO</SelectItem>
                  <SelectItem value="MEDIO">PRECAUCIÓN / MEDIO</SelectItem>
                  <SelectItem value="BAJO">INFORMATIVO / BAJO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Encabezado de Alerta</label>
              <Input 
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="Ej. EVACUACIÓN INMEDIATA"
                className="bg-white/5 border-white/10 h-14 rounded-2xl placeholder:text-white/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Instrucciones de Seguridad</label>
              <Textarea 
                value={alertForm.body}
                onChange={(e) => setAlertForm({ ...alertForm, body: e.target.value })}
                placeholder="Indique las acciones a seguir por el personal y alumnos..."
                className="bg-white/5 border-white/10 rounded-2xl min-h-[120px] placeholder:text-white/20"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handleSendGlobalAlert}
              className="w-full bg-red-600 text-white font-black py-8 rounded-2xl hover:bg-white hover:text-red-600 transition-all shadow-2xl text-xl tracking-tighter"
            >
              <Send className="w-6 h-6 mr-3" /> EMITIR SEÑAL DE ALERTA
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
