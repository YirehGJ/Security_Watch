'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStore } from '@/lib/store';
import { User, Mail, Shield, Radio, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function EmergencyProfilePage() {
  const { currentUser } = useStore();

  return (
    <DashboardLayout>
      {!currentUser ? (
        <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
          <AlertCircle className="w-16 h-16 text-red-600 opacity-20" />
          <div>
            <h2 className="text-2xl font-black text-slate-900 uppercase italic">Sesión no detectada</h2>
            <p className="text-slate-400 font-medium">Por favor, seleccione un rol para acceder al perfil.</p>
          </div>
          <Link href="/">
            <Button className="bg-red-600 text-white font-black px-8 py-6 rounded-2xl hover:bg-black transition-all uppercase italic">
              Ir a Selección de Rol
            </Button>
          </Link>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">PERFIL DE CENTRAL</h1>
            <p className="text-red-600 font-bold tracking-widest uppercase text-xs mt-2 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" /> Operador de Respuesta Inmediata
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-1 bg-red-950 border-none text-center p-8 rounded-[3rem] shadow-2xl border-b-8 border-red-600">
              <div className="w-24 h-24 rounded-[2rem] bg-red-600 flex items-center justify-center text-white text-4xl font-black mx-auto mb-4 shadow-lg border-4 border-white">
                {currentUser.name.charAt(0)}
              </div>
              <h3 className="text-xl font-black text-white uppercase italic">{currentUser.name}</h3>
              <p className="text-red-400 text-[10px] uppercase tracking-widest mt-1 font-black">{currentUser.role}</p>
              <div className="mt-8 pt-8 border-t border-white/5 space-y-4 text-left">
                <div className="flex items-center gap-3 text-red-200/50">
                  <Mail className="w-4 h-4" />
                  <span className="text-xs font-bold truncate">{currentUser.email}</span>
                </div>
                <div className="flex items-center gap-3 text-red-200/50">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-tighter">Nivel de Acceso: 1 (TOTAL)</span>
                </div>
              </div>
            </Card>

            <Card className="md:col-span-2 bg-white border-2 border-slate-100 rounded-[3rem] shadow-sm overflow-hidden">
              <CardHeader className="border-b border-slate-50 p-8 bg-slate-900 text-white">
                <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                  <Shield className="w-4 h-4 text-red-600" /> Parámetros del Operador
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6 text-slate-900">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Identificativo de Radio</Label>
                    <Input defaultValue={currentUser.name} className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Frecuencia de Enlace</Label>
                    <Input defaultValue="92.4 MHz - SEG" className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold" />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-50 flex justify-end gap-4">
                  <Button variant="ghost" className="rounded-2xl font-black text-slate-400 uppercase tracking-widest text-xs">Cancelar</Button>
                  <Button className="bg-red-600 hover:bg-slate-900 text-white font-black px-10 py-7 rounded-2xl shadow-xl transition-all uppercase tracking-tight">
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
