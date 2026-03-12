'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore, Ticket, Severity } from '@/lib/store';
import { Send, AlertTriangle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function EducatorReportsPage() {
  const { currentUser, addTicket } = useStore();
  const [form, setForm] = useState({ title: '', description: '', location: '', severity: 'MEDIO' as Severity });

  const handleSubmit = () => {
    if (!form.title || !form.description || !form.location) {
      toast({ variant: "destructive", title: "Error", description: "Todos los campos son obligatorios" });
      return;
    }
    
    const newEntry: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser?.id || 'educator',
      userName: currentUser?.name || 'Educador',
      title: form.title,
      description: form.description,
      location: form.location,
      severity: form.severity,
      status: 'pending',
      createdAt: new Date().toISOString(),
      type: 'REPORTE'
    };

    addTicket(newEntry);
    setForm({ title: '', description: '', location: '', severity: 'MEDIO' });
    toast({ title: "Reporte Institucional Emitido", description: "Se ha escalado la incidencia a Central de Seguridad." });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4 neon-text-amber">
            <AlertTriangle className="w-10 h-10 text-red-600" /> Reporte de Incidencia
          </h1>
          <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-2">
            Escalamiento de riesgos observados en áreas académicas
          </p>
        </div>

        <div className="bg-black/40 border-l-[16px] border-red-600 border-2 border-white/5 rounded-[3rem] p-10 shadow-2xl space-y-8 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Título de Incidencia</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Incidente en laboratorio de química" 
                className="rounded-2xl bg-white/5 border-white/10 h-14 font-bold text-white focus:border-red-600 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Área / Ubicación</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Edificio B - Nivel 3" 
                className="rounded-2xl bg-white/5 border-white/10 h-14 font-bold text-white focus:border-red-600 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Gravedad Evaluada</label>
              <Select value={form.severity} onValueChange={(v: Severity) => setForm({...form, severity: v})}>
                <SelectTrigger className="rounded-2xl bg-white/5 border-white/10 h-14 font-bold text-white focus:border-red-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-white">
                  <SelectItem value="ALTO">ALTO - EMERGENCIA ACTIVA</SelectItem>
                  <SelectItem value="MEDIO">MEDIO - REQUIERE INTERVENCIÓN</SelectItem>
                  <SelectItem value="BAJO">BAJO - PRECAUCIÓN ACADÉMICA</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Detalles para Central</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Describa el protocolo aplicado y lo que se requiere de Central..." 
                className="rounded-2xl bg-white/5 border-white/10 min-h-[150px] font-medium text-white focus:border-red-600 transition-all"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full bg-red-600 text-white font-black py-10 rounded-3xl hover:bg-white hover:text-red-600 transition-all shadow-[0_15px_30px_rgba(220,38,38,0.3)] text-xl uppercase tracking-tighter"
          >
            <Send className="w-7 h-7 mr-4" /> ACTIVAR ALERTA INSTITUCIONAL
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
