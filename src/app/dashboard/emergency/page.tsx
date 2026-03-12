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
import { cn } from '@/lib/utils';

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
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic neon-text-amber">SECURITY WATCH</h1>
            <p className="text-red-500 font-bold tracking-[0.2em] uppercase text-xs mt-1 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" /> Centro de Operaciones Críticas
            </p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
          {/* Columna de Reportes */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-black text-slate-500 text-[10px] uppercase tracking-[0.3em]">Cola de Incidencias</h3>
              <span className="bg-red-500/10 text-red-500 text-[10px] font-black px-3 py-1 rounded-full border border-red-500/20">
                {filteredTickets.length} ACTIVOS
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-hide">
              {filteredTickets.map(ticket => (
                <div 
                  key={ticket.id} 
                  onClick={() => setSelectedTicket(ticket)}
                  className={cn(
                    "p-6 rounded-[2rem] cursor-pointer transition-all duration-300 border-2",
                    selectedTicket?.id === ticket.id 
                      ? 'bg-slate-900 border-[#FCB400] text-white scale-[1.02] shadow-[0_0_30px_rgba(252,180,0,0.2)]' 
                      : 'bg-white/5 border-transparent hover:border-white/10 text-white'
                  )}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={cn(
                      "text-[9px] font-black px-2.5 py-1 rounded-full uppercase",
                      ticket.severity === 'ALTO' ? 'bg-red-600 text-white' : 
                      ticket.severity === 'MEDIO' ? 'bg-blue-600 text-white' : 'bg-[#FCB400] text-black'
                    )}>{ticket.severity}</span>
                    {ticket.type === 'REPORTE' ? <ClipboardList className="w-4 h-4 opacity-40" /> : <TicketIcon className="w-4 h-4 opacity-40" />}
                  </div>
                  <h4 className="font-black text-base leading-tight uppercase italic">{ticket.title}</h4>
                  <div className="flex items-center gap-2 mt-4 text-[9px] text-slate-500 font-black tracking-widest uppercase">
                    <MapPin className="w-3 h-3 text-[#FCB400]" /> {ticket.location}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detalles del Reporte */}
          <Card className="lg:col-span-8 bg-black/40 border-white/5 rounded-[3rem] flex flex-col overflow-hidden shadow-2xl backdrop-blur-xl">
            <CardContent className="flex-1 p-10">
              {selectedTicket ? (
                <div className="h-full flex flex-col space-y-8 animate-in fade-in duration-500">
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center text-black font-black text-2xl shadow-2xl transition-all duration-500",
                        selectedTicket.severity === 'ALTO' ? "bg-red-600 shadow-red-600/40" : 
                        selectedTicket.severity === 'MEDIO' ? "bg-blue-600 shadow-blue-600/40" : 
                        "bg-[#FCB400] shadow-[#FCB400]/40 neon-amber"
                      )}>
                        {selectedTicket.userName.charAt(0)}
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-white leading-none uppercase italic tracking-tighter neon-text-amber">{selectedTicket.title}</h2>
                        <p className="text-[10px] text-slate-500 font-bold tracking-[0.3em] uppercase mt-2">
                          {selectedTicket.type} POR {selectedTicket.userName}
                        </p>
                      </div>
                    </div>
                    <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 shadow-inner">
                      <p className="text-lg text-slate-300 leading-relaxed font-medium italic">"{selectedTicket.description}"</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-black/40 rounded-2xl border border-white/5">
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Ubicación Registrada</p>
                        <p className="text-xs font-bold text-white uppercase tracking-tight">{selectedTicket.location}</p>
                      </div>
                      <div className="p-5 bg-black/40 rounded-2xl border border-white/5">
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Impacto Evaluado</p>
                        <p className="text-xs font-bold text-white uppercase tracking-tight">{selectedTicket.severity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Button 
                      onClick={() => resolveTicket(selectedTicket.id)}
                      className="w-full bg-green-500 hover:bg-white text-black font-black py-10 rounded-3xl shadow-[0_15px_30px_rgba(34,197,94,0.3)] text-xl uppercase tracking-tighter transition-all hover:scale-[1.02]"
                    >
                      <CheckCircle2 className="w-8 h-8 mr-4" /> Finalizar Incidencia
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-700 space-y-6">
                  <AlertTriangle className="w-24 h-24 opacity-10" />
                  <p className="font-black tracking-[0.5em] uppercase text-slate-600 text-xs italic">A la espera de selección táctica</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Botón Alerta Global Roja */}
        <div className="fixed bottom-12 right-12 z-50">
          <Button 
            onClick={() => setShowAlertModal(true)}
            className="w-24 h-24 rounded-full bg-red-600 hover:bg-white text-white hover:text-red-600 shadow-[0_0_50px_rgba(220,38,38,0.5)] border-8 border-black flex items-center justify-center transition-all hover:scale-110 group"
          >
            <Bell className="w-12 h-12 fill-current animate-bounce" />
          </Button>
        </div>
      </div>

      <Dialog open={showAlertModal} onOpenChange={setShowAlertModal}>
        <DialogContent className="bg-slate-950 border-red-600 border-4 rounded-[2.5rem] text-white p-6 max-w-xl shadow-[0_0_100px_rgba(220,38,38,0.3)]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase text-red-500 italic tracking-tighter flex items-center gap-3">
              <AlertTriangle className="w-7 h-7" /> EMISIÓN CRÍTICA GLOBAL
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Nivel de Protocolo</label>
              <Select value={alertForm.severity} onValueChange={(v: Severity) => setAlertForm({ ...alertForm, severity: v })}>
                <SelectTrigger className="bg-white/5 border-white/10 h-12 rounded-xl text-base font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10 text-white">
                  <SelectItem value="ALTO">ALTA - EVACUACIÓN / BLOQUEO</SelectItem>
                  <SelectItem value="MEDIO">MEDIA - PRECAUCIÓN ACTIVA</SelectItem>
                  <SelectItem value="BAJO">BAJA - AVISO INFORMATIVO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Título de la Alerta</label>
              <Input 
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="Ej. EVACUACIÓN BLOQUE A"
                className="bg-white/5 border-white/10 h-12 rounded-xl placeholder:text-white/10 text-base font-bold uppercase text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Instrucciones Tácticas</label>
              <Textarea 
                value={alertForm.body}
                onChange={(e) => setAlertForm({ ...alertForm, body: e.target.value })}
                placeholder="Escriba las acciones inmediatas..."
                className="bg-white/5 border-white/10 rounded-xl min-h-[100px] placeholder:text-white/10 text-sm font-medium text-white"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handleSendGlobalAlert}
              className="w-full bg-red-600 text-white font-black py-6 rounded-xl hover:bg-white hover:text-red-600 transition-all shadow-[0_10px_30px_rgba(220,38,38,0.4)] text-lg tracking-tighter"
            >
              <Send className="w-6 h-6 mr-3" /> ACTIVAR SEÑAL
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
