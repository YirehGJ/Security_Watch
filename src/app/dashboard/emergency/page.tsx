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
  Ticket as TicketIcon,
  Shield,
  Flame,
  Activity,
  Siren
} from 'lucide-react';
import { useStore, Ticket, Severity } from '@/lib/store';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function EmergencyDashboard() {
  const { tickets, updateTicket, filterSeverity, setActiveAlert } = useStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showAlertPopover, setShowAlertPopover] = useState(false);
  const [alertForm, setAlertForm] = useState({ title: '', body: '', severity: 'ALTO' as Severity });
  
  // Simulación de despacho local para la vista previa
  const [dispatched, setDispatched] = useState<string[]>([]);

  const filteredTickets = tickets.filter(t => 
    t.status === 'pending' && (filterSeverity === 'ALL' || t.severity === filterSeverity)
  );

  const resolveTicket = (id: string) => {
    updateTicket(id, { status: 'resolved' });
    setSelectedTicket(null);
    setDispatched([]);
  };

  const handleSendGlobalAlert = () => {
    if (!alertForm.title || !alertForm.body) return;
    setActiveAlert(alertForm);
    setShowAlertPopover(false);
    setAlertForm({ title: '', body: '', severity: 'ALTO' });
  };

  const toggleDispatch = (unit: string) => {
    setDispatched(prev => 
      prev.includes(unit) ? prev.filter(u => u !== unit) : [...prev, unit]
    );
  };

  const authorityUnits = [
    { id: 'police', label: 'Policía / Seguridad', icon: Shield, color: 'text-blue-500', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]' },
    { id: 'fire', label: 'Cuerpo de Bomberos', icon: Flame, color: 'text-orange-500', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]' },
    { id: 'medical', label: 'Servicio Médico', icon: Activity, color: 'text-green-500', glow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]' },
  ];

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
                  onClick={() => {
                    setSelectedTicket(ticket);
                    setDispatched([]);
                  }}
                  className={cn(
                    "p-6 rounded-[2rem] cursor-pointer transition-all duration-300 border-2",
                    selectedTicket?.id === ticket.id 
                      ? 'bg-slate-900 border-[#FCB400] text-white scale-[1.02] shadow-[0_0_30px_rgba(252,180,0,0.2)]' 
                      : 'bg-white/5 border-transparent hover:border-white/10 text-white'
                  )}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={cn(
                      "text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-tighter",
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

          <Card className="lg:col-span-8 bg-black/40 border-2 border-white/5 rounded-[3rem] flex flex-col overflow-hidden shadow-2xl backdrop-blur-xl">
            <CardContent className="flex-1 p-10">
              {selectedTicket ? (
                <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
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
                    
                    <div className="p-6 bg-black/60 rounded-[2.5rem] border-2 border-white/5 shadow-inner">
                      <p className="text-base text-slate-300 leading-relaxed font-medium italic">"{selectedTicket.description}"</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Ubicación Registrada</p>
                        <p className="text-xs font-bold text-white uppercase tracking-tight">{selectedTicket.location}</p>
                      </div>
                      <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Impacto Evaluado</p>
                        <p className="text-xs font-bold text-white uppercase tracking-tight">{selectedTicket.severity}</p>
                      </div>
                    </div>

                    {/* Checklist de Despacho de Autoridades */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-[10px] font-black text-[#FCB400] uppercase tracking-[0.3em] ml-1">Protocolo de Despliegue de Autoridades</h4>
                      <div className="grid grid-cols-3 gap-3">
                        {authorityUnits.map((unit) => (
                          <button
                            key={unit.id}
                            onClick={() => toggleDispatch(unit.id)}
                            className={cn(
                              "relative flex flex-col items-center justify-center p-5 rounded-[2rem] border-2 transition-all group overflow-hidden",
                              dispatched.includes(unit.id) 
                                ? "bg-slate-900 border-white text-white " + unit.glow
                                : "bg-white/5 border-transparent hover:border-white/10 text-slate-500"
                            )}
                          >
                            <unit.icon className={cn(
                              "w-7 h-7 mb-3 transition-transform group-hover:scale-110",
                              dispatched.includes(unit.id) ? unit.color : "opacity-30"
                            )} />
                            <span className={cn(
                              "text-[9px] font-black uppercase tracking-tighter text-center",
                              dispatched.includes(unit.id) ? "text-white" : "text-slate-600"
                            )}>
                              {unit.label}
                            </span>
                            {dispatched.includes(unit.id) && (
                              <div className="absolute top-2 right-2">
                                <Siren className={cn("w-3 h-3 animate-pulse", unit.color)} />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-4">
                    <Button 
                      onClick={() => resolveTicket(selectedTicket.id)}
                      className="w-full bg-green-500 hover:bg-white text-black font-black py-8 rounded-3xl shadow-[0_15px_30px_rgba(34,197,94,0.3)] text-xl uppercase tracking-tighter transition-all hover:scale-[1.01]"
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

        <div className="fixed bottom-12 right-12 z-50">
          <Popover open={showAlertPopover} onOpenChange={setShowAlertPopover}>
            <PopoverTrigger asChild>
              <Button 
                className="w-24 h-24 rounded-full bg-red-600 hover:bg-white text-white hover:text-red-600 shadow-[0_0_50px_rgba(220,38,38,0.5)] border-8 border-black flex items-center justify-center transition-all hover:scale-110 group"
              >
                <Bell className="w-12 h-12 fill-current animate-bounce" />
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              side="top" 
              align="end" 
              sideOffset={25}
              className="bg-slate-950 border-red-600 border-4 rounded-[2.5rem] text-white p-6 w-[450px] shadow-[0_0_100px_rgba(220,38,38,0.4)] backdrop-blur-2xl"
            >
              <div className="space-y-6">
                <h3 className="text-xl font-black uppercase text-red-500 italic tracking-tighter flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6" /> EMISIÓN GLOBAL CRÍTICA
                </h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Protocolo</label>
                    <Select value={alertForm.severity} onValueChange={(v: Severity) => setAlertForm({ ...alertForm, severity: v })}>
                      <SelectTrigger className="bg-white/5 border-white/10 h-12 rounded-xl text-sm font-bold uppercase">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/10 text-white">
                        <SelectItem value="ALTO">ALTA - EVACUACIÓN</SelectItem>
                        <SelectItem value="MEDIO">MEDIA - PRECAUCIÓN</SelectItem>
                        <SelectItem value="BAJO">BAJA - AVISO</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Identificador</label>
                    <Input 
                      value={alertForm.title}
                      onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                      placeholder="Ej. BLOQUEO SECTOR C"
                      className="bg-white/5 border-white/10 h-12 rounded-xl placeholder:text-white/10 text-sm font-black uppercase"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Instrucciones</label>
                    <Textarea 
                      value={alertForm.body}
                      onChange={(e) => setAlertForm({ ...alertForm, body: e.target.value })}
                      placeholder="Escriba el protocolo a seguir..."
                      className="bg-white/5 border-white/10 rounded-xl min-h-[100px] placeholder:text-white/10 text-[11px] font-medium leading-relaxed"
                    />
                  </div>
                </div>

                <Button 
                  onClick={handleSendGlobalAlert}
                  className="w-full bg-red-600 text-white font-black py-7 rounded-2xl hover:bg-white hover:text-red-600 transition-all shadow-2xl text-lg uppercase tracking-tighter"
                >
                  <Send className="w-6 h-6 mr-3" /> ACTIVAR FRECUENCIA
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </DashboardLayout>
  );
}
