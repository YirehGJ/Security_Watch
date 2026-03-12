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
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3 neon-text-amber">
            <AlertTriangle className="w-8 h-8 text-red-600" /> Reporte de Incidencia
          </h1>
          <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px] mt-1">
            Escalamiento de riesgos observados en áreas académicas
          </p>
        </div>

        <div className="bg-black/40 border-l-[12px] border-red-600 border-2 border-white/5 rounded-[2.5rem] p-8 shadow-2xl space-y-6 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Título de Incidencia</label>
                <Input 
                  value={form.title}
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  placeholder="Ej. Incidente en laboratorio" 
                  className="rounded-xl bg-white/5 border-white/10 h-12 font-bold text-white focus:border-red-600 transition-all text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Área / Ubicación</label>
                <Input 
                  value={form.location}
                  onChange={(e) => setForm({...form, location: e.target.value})}
                  placeholder="Ej. Edificio B - Nivel 3" 
                  className="rounded-xl bg-white/5 border-white/10 h-12 font-bold text-white focus:border-red-600 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Gravedad Evaluada</label>
              <Select value={form.severity} onValueChange={(v: Severity) => setForm({...form, severity: v})}>
                <SelectTrigger className="rounded-xl bg-white/5 border-white/10 h-12 font-bold text-white focus:border-red-600 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-white">
                  <SelectItem value="ALTO">ALTO - EMERGENCIA ACTIVA</SelectItem>
                  <SelectItem value="MEDIO">MEDIO - REQUIERE INTERVENCIÓN</SelectItem>
                  <SelectItem value="BAJO">BAJO - PRECAUCIÓN ACADÉMICA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Detalles para Central</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Describa el protocolo aplicado..." 
                className="rounded-xl bg-white/5 border-white/10 min-h-[120px] font-medium text-white focus:border-red-600 transition-all text-sm"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit} 
            className="w-full bg-red-600 text-white font-black py-8 rounded-2xl hover:bg-white hover:text-red-600 transition-all shadow-[0_10px_20px_rgba(220,38,38,0.3)] text-lg uppercase tracking-tighter"
          >
            <Send className="w-6 h-6 mr-3" /> ACTIVAR ALERTA INSTITUCIONAL
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
