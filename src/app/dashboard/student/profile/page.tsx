'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/lib/store';
import { User, Droplets, Mail, Phone, Shield, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { currentUser } = useStore();

  return (
    <DashboardLayout>
      {!currentUser ? (
        <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
          <AlertCircle className="w-16 h-16 text-[#FCB400] opacity-20" />
          <div>
            <h2 className="text-2xl font-black text-slate-900 uppercase italic">Sesión no detectada</h2>
            <p className="text-slate-400 font-medium">Por favor, seleccione un rol para acceder al perfil.</p>
          </div>
          <Link href="/">
            <Button className="bg-[#FCB400] text-black font-black px-8 py-6 rounded-2xl hover:bg-black hover:text-white transition-all uppercase italic">
              Ir a Selección de Rol
            </Button>
          </Link>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">PERFIL DE USUARIO</h1>
            <p className="text-[#FCB400] font-bold tracking-widest uppercase text-xs mt-2">Información de Seguridad Institucional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-1 bg-slate-900 border-none text-center p-8 rounded-[3rem] shadow-2xl">
              <div className="w-24 h-24 rounded-[2rem] bg-[#FCB400] flex items-center justify-center text-black text-4xl font-black mx-auto mb-4 shadow-lg">
                {currentUser.name.charAt(0)}
              </div>
              <h3 className="text-xl font-black text-white uppercase italic">{currentUser.name}</h3>
              <p className="text-[#FCB400] text-[10px] uppercase tracking-widest mt-1 font-black">{currentUser.role}</p>
              <div className="mt-8 pt-8 border-t border-white/5 space-y-4 text-left">
                <div className="flex items-center gap-3 text-slate-400">
                  <Mail className="w-4 h-4" />
                  <span className="text-xs font-bold truncate">{currentUser.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">ID: SC-STUDENT-01</span>
                </div>
              </div>
            </Card>

            <Card className="md:col-span-2 bg-white border-2 border-slate-100 rounded-[3rem] shadow-sm overflow-hidden">
              <CardHeader className="border-b border-slate-50 p-8">
                <CardTitle className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FCB400]" /> Configuración de Datos Personales
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nombre Completo</Label>
                    <Input defaultValue={currentUser.name} className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Teléfono de Emergencia</Label>
                    <Input placeholder="+1 (555) 000-0000" className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Tipo de Sangre</Label>
                  <Select defaultValue={currentUser.bloodType || 'O+'}>
                    <SelectTrigger className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold text-slate-900">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl bg-white text-slate-900 border-slate-200">
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                        <SelectItem key={type} value={type} className="font-bold hover:bg-slate-100">{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-[10px] text-slate-400 italic mt-2 flex items-center gap-1">
                    <Droplets className="w-3 h-3 text-red-600" /> Información crucial para equipos de respuesta inmediata.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-50 flex justify-end gap-4">
                  <Button variant="ghost" className="rounded-2xl font-black text-slate-400 uppercase tracking-widest text-xs">Descartar</Button>
                  <Button className="bg-[#FCB400] hover:bg-black text-black hover:text-white font-black px-10 py-7 rounded-2xl shadow-xl transition-all uppercase tracking-tight">
                    Guardar Cambios
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
