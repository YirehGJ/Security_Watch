'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useStore, Ticket } from '@/lib/store';
import { Send, TicketIcon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function StudentTicketsPage() {
  const { currentUser, addTicket } = useStore();
  const [form, setForm] = useState({ title: '', description: '', location: '' });

  const handleSubmit = () => {
    if (!form.title || !form.description || !form.location) {
      toast({ variant: "destructive", title: "Error", description: "Todos los campos son obligatorios" });
      return;
    }
    
    const newEntry: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser?.id || 'anon',
      userName: currentUser?.name || 'Usuario Anónimo',
      title: form.title,
      description: form.description,
      location: form.location,
      severity: 'BAJO',
      status: 'pending',
      createdAt: new Date().toISOString(),
      type: 'TICKET'
    };

    addTicket(newEntry);
    setForm({ title: '', description: '', location: '' });
    toast({ title: "Ticket Generado", description: "Su solicitud ha sido enviada al centro de mando." });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3 neon-text-amber">
            <TicketIcon className="w-8 h-8 text-[#FCB400]" /> Tickets de Soporte
          </h1>
          <p className="text-[#FCB400]/60 font-bold tracking-widest uppercase text-[10px] mt-1">
            Gestione sus solicitudes técnicas o de mantenimiento
          </p>
        </div>

        <div className="bg-black/40 border-2 border-white/5 rounded-[2.5rem] p-8 shadow-2xl space-y-6 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Asunto del Ticket</label>
                <Input 
                  value={form.title}
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  placeholder="Ej. Falla en luminaria" 
                  className="rounded-xl bg-white/5 border-white/10 h-12 font-bold text-white shadow-sm focus:border-[#FCB400] transition-all text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Ubicación Exacta</label>
                <Input 
                  value={form.location}
                  onChange={(e) => setForm({...form, location: e.target.value})}
                  placeholder="Ej. Pasillo Norte, Piso 2" 
                  className="rounded-xl bg-white/5 border-white/10 h-12 font-bold text-white shadow-sm focus:border-[#FCB400] transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Descripción del Problema</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Detalle el inconveniente técnico aquí..." 
                className="rounded-xl bg-white/5 border-white/10 min-h-[120px] font-medium text-white shadow-sm focus:border-[#FCB400] transition-all text-sm"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full bg-[#FCB400] text-black font-black py-8 rounded-2xl hover:bg-white transition-all shadow-[0_10px_20px_rgba(252,180,0,0.3)] text-lg uppercase tracking-tighter"
          >
            <Send className="w-6 h-6 mr-3" /> Enviar Solicitud a Central
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
