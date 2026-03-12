'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStore } from '@/lib/store';
import { Shield, Radio, Mail, Lock, Signal } from 'lucide-react';

export default function EmergencyProfilePage() {
  const { currentUser, users } = useStore();
  
  const displayUser = currentUser || users.find(u => u.role === 'emergency') || {
    name: 'Operador Central',
    email: 'central@securitywatch.com',
    role: 'emergency'
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">ESTACIÓN DE MANDO</h1>
            <p className="text-red-600 font-bold tracking-[0.2em] uppercase text-xs mt-2 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" /> Operador de Respuesta Inmediata (Nivel 1)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 bg-red-950 border-none text-center p-10 rounded-[3.5rem] shadow-2xl border-b-[12px] border-red-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent)]" />
            
            <div className="relative z-10">
              <div className="w-28 h-28 rounded-[2.5rem] bg-red-600 flex items-center justify-center text-white text-5xl font-black mx-auto mb-6 shadow-[0_0_30px_rgba(220,38,38,0.4)] border-4 border-white/20">
                {displayUser.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{displayUser.name}</h3>
              <p className="text-red-400 text-[10px] uppercase tracking-[0.5em] mt-3 font-black">CENTRAL COMMAND</p>
              
              <div className="mt-10 pt-10 border-t border-white/5 space-y-6 text-left">
                <div className="flex items-center gap-4 text-red-200/50">
                  <Mail className="w-5 h-5" />
                  <span className="text-xs font-bold truncate">{displayUser.email}</span>
                </div>
                <div className="flex items-center gap-4 text-red-200/50">
                  <Signal className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Frecuencia: 92.4 MHz</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2 bg-white border-none rounded-[3.5rem] shadow-2xl overflow-hidden">
            <CardHeader className="p-10 border-b border-slate-50 bg-slate-900 text-white">
              <CardTitle className="text-sm font-black uppercase tracking-[0.5em] flex items-center gap-3">
                <Lock className="w-5 h-5 text-red-600" /> Parámetros de Seguridad Crítica
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Indicativo de Radio</Label>
                  <Input defaultValue={displayUser.name} className="rounded-2xl bg-slate-50 border-slate-100 h-16 font-black shadow-inner focus:border-red-600 transition-all text-slate-900" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Código de Desbloqueo</Label>
                  <Input type="password" defaultValue="********" className="rounded-2xl bg-slate-50 border-slate-100 h-16 font-black shadow-inner focus:border-red-600 transition-all text-slate-900" />
                </div>
              </div>

              <div className="p-8 bg-red-50 rounded-[2.5rem] border-2 border-red-100 flex items-start gap-4">
                <Shield className="w-8 h-8 text-red-600 shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-[11px] font-black text-red-800 uppercase tracking-widest">Protocolo de Acceso Nivel 1</h4>
                  <p className="text-[11px] text-red-700 font-medium italic leading-relaxed uppercase">
                    Este perfil permite la activación de la Alerta Global de SECURITY WATCH. Cada activación queda registrada en el log inmutable de la estación central.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50 flex justify-end gap-4">
                <Button variant="ghost" className="rounded-2xl font-black text-slate-400 uppercase tracking-widest px-8">Cancelar</Button>
                <Button className="bg-red-600 hover:bg-slate-900 text-white font-black px-12 py-8 rounded-2xl shadow-[0_15px_30px_rgba(220,38,38,0.3)] transition-all uppercase tracking-tight text-base italic">
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
