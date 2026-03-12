'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { TicketIcon, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function EducatorTicketsPage() {
  const { tickets, updateTicket } = useStore();
  const educatorTickets = tickets.filter(t => t.type === 'TICKET');

  const handleResolve = (id: string) => {
    updateTicket(id, { status: 'resolved' });
    toast({
      title: "Tarea Finalizada",
      description: "El ticket ha sido marcado como resuelto exitosamente.",
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4 neon-text-amber">
            <TicketIcon className="w-10 h-10 text-[#FCB400]" /> Tickets de Supervisión
          </h1>
          <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-2">
            Gestión de solicitudes técnicas y académicas asignadas
          </p>
        </div>

        <div className="grid gap-6">
          {educatorTickets.length > 0 ? (
            educatorTickets.map(ticket => (
              <Card 
                key={ticket.id} 
                className={cn(
                  "bg-black/40 border-2 rounded-[2.5rem] shadow-2xl transition-all backdrop-blur-xl overflow-hidden",
                  ticket.status === 'resolved' ? "border-green-500/20 opacity-70" : "border-white/5 hover:border-[#FCB400]/40"
                )}
              >
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center text-black font-black shadow-lg",
                        ticket.status === 'resolved' ? "bg-green-500" : "bg-[#FCB400]"
                      )}>
                        {ticket.userName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white uppercase italic tracking-tight">{ticket.title}</h3>
                        <p className="text-[10px] text-[#FCB400] font-bold uppercase tracking-widest">{ticket.userName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "text-[10px] font-black px-3 py-1 rounded-full uppercase border",
                        ticket.status === 'resolved' 
                          ? "bg-green-500/10 text-green-500 border-green-500/20" 
                          : "bg-white/5 text-slate-400 border-white/10"
                      )}>
                        {ticket.status === 'resolved' ? 'Resuelto' : 'Pendiente'}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 font-medium italic bg-white/5 p-6 rounded-2xl border border-white/10">
                    "{ticket.description}"
                  </p>

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <MapPin className="w-4 h-4 text-[#FCB400]" /> {ticket.location}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <Clock className="w-4 h-4 text-[#FCB400]" /> {new Date(ticket.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    {ticket.status === 'pending' && (
                      <Button 
                        onClick={() => handleResolve(ticket.id)}
                        className="bg-green-600 hover:bg-white text-white hover:text-green-600 font-black px-6 py-6 rounded-xl shadow-lg transition-all flex items-center gap-2 uppercase text-xs italic"
                      >
                        <CheckCircle2 className="w-5 h-5" /> Finalizar Tarea
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-32 bg-black/40 rounded-[3rem] border-4 border-dashed border-white/5 text-slate-700">
              <TicketIcon className="w-20 h-20 mx-auto opacity-20 mb-4" />
              <p className="font-black uppercase tracking-widest text-sm italic">No hay tickets activos para supervisión</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
