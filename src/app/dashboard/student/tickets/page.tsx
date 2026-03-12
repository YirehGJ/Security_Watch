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
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic flex items-center gap-4">
            <TicketIcon className="w-10 h-10 text-[#FCB400]" /> Tickets de Soporte
          </h1>
          <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-2">
            Gestione sus solicitudes técnicas o de mantenimiento
          </p>
        </div>

        <div className="bg-slate-50 border-2 border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Asunto del Ticket</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Falla en luminaria" 
                className="rounded-2xl bg-white border-slate-200 h-14 font-bold shadow-sm focus:border-[#FCB400] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Ubicación Exacta</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Pasillo Norte, Piso 2" 
                className="rounded-2xl bg-white border-slate-200 h-14 font-bold shadow-sm focus:border-[#FCB400] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Descripción del Problema</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Detalle el inconveniente técnico aquí..." 
                className="rounded-2xl bg-white border-slate-200 min-h-[150px] font-medium shadow-sm focus:border-[#FCB400] transition-all"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full bg-slate-900 text-white font-black py-10 rounded-3xl hover:bg-[#FCB400] hover:text-black transition-all shadow-xl text-xl uppercase tracking-tighter"
          >
            <Send className="w-7 h-7 mr-4" /> Enviar Solicitud a Central
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}