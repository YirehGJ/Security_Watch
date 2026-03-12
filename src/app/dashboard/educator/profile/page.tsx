'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStore } from '@/lib/store';
import { ShieldCheck, Mail, GraduationCap, Users, Bookmark } from 'lucide-react';

export default function EducatorProfilePage() {
  const { currentUser, users } = useStore();
  
  const displayUser = currentUser || users.find(u => u.role === 'educator') || {
    name: 'Prof. de Muestra',
    email: 'educador@securitywatch.com',
    role: 'educator'
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none neon-text-amber">PERFIL INSTITUCIONAL</h1>
          <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Supervisor de Seguridad Académica
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 bg-black/60 border-2 border-white/5 text-center p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <Bookmark className="w-6 h-6 text-[#FCB400] opacity-30" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#FCB400]/10 to-transparent opacity-50" />
            
            <div className="relative z-10">
              <div className="w-28 h-28 rounded-[2.5rem] bg-[#FCB400] flex items-center justify-center text-black text-5xl font-black mx-auto mb-6 shadow-2xl">
                {displayUser.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{displayUser.name}</h3>
              <p className="text-[#FCB400] text-[10px] uppercase tracking-[0.4em] mt-3 font-black">RANGO: SUPERVISOR</p>
              
              <div className="mt-10 pt-10 border-t border-white/10 space-y-6 text-left">
                <div className="flex items-center gap-4 text-slate-400">
                  <Mail className="w-5 h-5 text-[#FCB400]" />
                  <span className="text-xs font-bold truncate text-slate-300">{displayUser.email}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <GraduationCap className="w-5 h-5 text-[#FCB400]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Enlace Institucional</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2 bg-black/40 border-2 border-white/5 rounded-[3.5rem] shadow-2xl overflow-hidden backdrop-blur-xl">
            <CardHeader className="p-10 border-b border-white/5">
              <CardTitle className="text-sm font-black text-[#FCB400] uppercase tracking-[0.4em] flex items-center gap-3">
                <Users className="w-5 h-5" /> Ajustes de Supervisión
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nombre en Consola</Label>
                  <Input defaultValue={displayUser.name} className="rounded-2xl bg-white/5 border-white/10 h-16 font-bold text-white focus:border-[#FCB400] transition-all" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Correo de Notificaciones</Label>
                  <Input defaultValue={displayUser.email} className="rounded-2xl bg-white/5 border-white/10 h-16 font-bold text-white focus:border-[#FCB400] transition-all" />
                </div>
              </div>

              <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 text-white space-y-4">
                <h4 className="text-[10px] font-black text-[#FCB400] uppercase tracking-[0.3em]">Permisos de Alerta</h4>
                <p className="text-xs font-medium text-slate-400 italic leading-relaxed">
                  Como Educador, tienes autoridad para emitir "Novedades de Campus" a todos los alumnos y escalar "Reportes" directamente a Central de Seguridad.
                </p>
              </div>

              <div className="pt-8 border-t border-white/5 flex justify-end gap-4">
                <Button variant="ghost" className="rounded-2xl font-black text-slate-400 uppercase tracking-widest">Descartar</Button>
                <Button className="bg-[#FCB400] hover:bg-white text-black font-black px-12 py-8 rounded-2xl shadow-xl transition-all uppercase tracking-tight text-base italic">
                  Actualizar Credenciales
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
