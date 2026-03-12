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
      <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in duration-700">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none neon-text-amber">ESTACIÓN DE MANDO</h1>
            <p className="text-red-600 font-bold tracking-[0.2em] uppercase text-[9px] mt-1.5 flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Operador de Respuesta Inmediata (Nivel 1)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1 bg-red-950/40 border-none text-center p-6 rounded-[2.5rem] shadow-2xl border-b-[8px] border-red-600 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent)]" />
            
            <div className="relative z-10 space-y-4">
              <div className="w-20 h-20 rounded-[1.5rem] bg-red-600 flex items-center justify-center text-white text-4xl font-black mx-auto shadow-[0_0_20px_rgba(220,38,38,0.4)] border-2 border-white/20">
                {displayUser.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{displayUser.name}</h3>
                <p className="text-red-400 text-[8px] uppercase tracking-[0.5em] mt-1 font-black">CENTRAL COMMAND</p>
              </div>
              
              <div className="pt-4 border-t border-white/5 space-y-3 text-left">
                <div className="flex items-center gap-3 text-red-200/50">
                  <Mail className="w-4 h-4" />
                  <span className="text-[10px] font-bold truncate">{displayUser.email}</span>
                </div>
                <div className="flex items-center gap-3 text-red-200/50">
                  <Signal className="w-4 h-4" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Frecuencia: 92.4 MHz</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2 bg-black/40 border-2 border-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden backdrop-blur-xl">
            <CardHeader className="p-6 border-b border-white/5">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.5em] flex items-center gap-3 text-white">
                <Lock className="w-4 h-4 text-red-600" /> Parámetros de Seguridad Crítica
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Indicativo de Radio</Label>
                  <Input 
                    defaultValue={displayUser.name} 
                    className="rounded-xl bg-white/5 border-white/10 h-11 font-black focus:border-red-600 transition-all text-white text-xs" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Código de Desbloqueo</Label>
                  <Input 
                    type="password" 
                    defaultValue="********" 
                    className="rounded-xl bg-white/5 border-white/10 h-11 font-black focus:border-red-600 transition-all text-white text-xs" 
                  />
                </div>
              </div>

              <div className="p-4 bg-red-600/10 rounded-2xl border border-red-600/20 flex items-start gap-3">
                <Shield className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h4 className="text-[10px] font-black text-red-500 uppercase tracking-widest">Protocolo de Acceso Nivel 1</h4>
                  <p className="text-[9px] text-red-200/70 font-medium italic leading-relaxed uppercase">
                    Este perfil permite la activación de la Alerta Global de SECURITY WATCH. Cada activación queda registrada en el log inmutable.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button variant="ghost" className="rounded-xl font-black text-slate-500 uppercase tracking-widest px-6 h-10 text-[10px]">Cancelar</Button>
                <Button className="bg-red-600 hover:bg-white text-white hover:text-red-600 font-black px-10 h-12 rounded-xl shadow-lg transition-all uppercase tracking-tight text-xs italic">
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
