'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/lib/store';
import { User, Droplets, Mail, Phone, Shield, BadgeCheck } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, users } = useStore();
  
  // Si no hay usuario, simulamos uno para la vista previa
  const displayUser = currentUser || users.find(u => u.role === 'student') || {
    name: 'Usuario de Prueba',
    email: 'estudiante@securitywatch.com',
    role: 'student',
    bloodType: 'O+'
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">PERFIL DE USUARIO</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-2 flex items-center gap-2">
              <BadgeCheck className="w-4 h-4" /> Credencial Digital de Seguridad
            </p>
          </div>
          <div className="bg-slate-900 text-[#FCB400] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-white/10 shadow-xl">
            Estado: ACTIVO
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 bg-slate-900 border-none text-center p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-[#FCB400]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-28 h-28 rounded-[2.5rem] bg-[#FCB400] flex items-center justify-center text-black text-5xl font-black mx-auto mb-6 shadow-[0_0_30px_rgba(252,180,0,0.4)] border-4 border-white/20">
                {displayUser.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{displayUser.name}</h3>
              <p className="text-[#FCB400] text-[10px] uppercase tracking-[0.3em] mt-2 font-black">{displayUser.role === 'student' ? 'ALUMNO REGISTRADO' : displayUser.role}</p>
              
              <div className="mt-8 pt-8 border-t border-white/10 space-y-5 text-left">
                <div className="flex items-center gap-4 text-slate-400 group/item">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover/item:text-[#FCB400] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold truncate">{displayUser.email}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400 group/item">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover/item:text-[#FCB400] transition-colors">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tight">ID: SC-STUDENT-01</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2 bg-white border-none rounded-[3.5rem] shadow-2xl overflow-hidden border-t-[12px] border-[#FCB400]">
            <CardHeader className="p-10 border-b border-slate-50">
              <CardTitle className="text-sm font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3">
                <User className="w-5 h-5 text-[#FCB400]" /> Parámetros Personales
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nombre Institucional</Label>
                  <Input defaultValue={displayUser.name} className="rounded-2xl bg-slate-50 border-slate-100 h-16 font-bold shadow-inner focus:border-[#FCB400] transition-all" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Contacto de Urgencia</Label>
                  <Input placeholder="+1 (555) 000-0000" className="rounded-2xl bg-slate-50 border-slate-100 h-16 font-bold shadow-inner focus:border-[#FCB400] transition-all" />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Información Médica Crítica</Label>
                <Select defaultValue={displayUser.bloodType || 'O+'}>
                  <SelectTrigger className="rounded-2xl bg-slate-50 border-slate-100 h-16 font-black text-slate-900 shadow-inner">
                    <SelectValue placeholder="Tipo de Sangre" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-none shadow-2xl bg-white">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                      <SelectItem key={type} value={type} className="font-black focus:bg-slate-100 rounded-xl">{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex items-start gap-3 p-6 bg-red-50 rounded-[2rem] border border-red-100">
                  <Droplets className="w-6 h-6 text-red-600 shrink-0" />
                  <p className="text-[11px] text-red-700 font-bold leading-relaxed italic uppercase">
                    Esta información es vital para los equipos de respuesta inmediata de SECURITY WATCH en caso de incidente.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end gap-4">
                <Button variant="ghost" className="rounded-2xl font-black text-slate-400 uppercase tracking-widest px-8">Descartar</Button>
                <Button className="bg-[#FCB400] hover:bg-black text-black hover:text-white font-black px-12 py-8 rounded-2xl shadow-[0_15px_30px_rgba(252,180,0,0.3)] transition-all uppercase tracking-tight text-base italic">
                  Actualizar Registro
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
