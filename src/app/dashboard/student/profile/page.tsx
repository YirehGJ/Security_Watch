
'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore, BloodType } from '@/lib/store';
import { User, Droplets, Mail, Phone, Shield } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser } = useStore();

  if (!currentUser) return null;

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight uppercase">PERFIL DE USUARIO</h1>
          <p className="text-primary font-medium tracking-widest uppercase text-sm">Información de Seguridad</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 bg-card/50 border-white/10 text-center p-8">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-4xl font-bold mx-auto mb-4 border-2 border-primary/40 glowing-amber">
              {currentUser.name.charAt(0)}
            </div>
            <h3 className="text-xl font-bold text-white">{currentUser.name}</h3>
            <p className="text-primary text-xs uppercase tracking-widest mt-1 font-bold">{currentUser.role}</p>
            <div className="mt-8 pt-8 border-t border-white/5 space-y-4 text-left">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span className="text-xs truncate">{currentUser.email}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span className="text-xs">ID: SC-49201-92</span>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2 bg-card/50 border-white/10">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="text-lg text-primary uppercase">Detalles del Perfil</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Nombre Completo</Label>
                  <Input id="name" defaultValue={currentUser.name} className="bg-black/40 border-white/10 focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Teléfono de Emergencia</Label>
                  <Input id="phone" placeholder="+1 (555) 000-0000" className="bg-black/40 border-white/10 focus:border-primary" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Tipo de Sangre</Label>
                <Select defaultValue={currentUser.bloodType || 'O+'}>
                  <SelectTrigger className="bg-black/40 border-white/10 text-white">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-white/10 text-white">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[10px] text-muted-foreground italic mt-1 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-destructive" /> Crucial para equipos de respuesta inmediata.
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex justify-end gap-4">
                <Button variant="outline" className="border-white/10 hover:bg-white/5">Cancelar</Button>
                <Button className="amber-gradient-btn glowing-amber px-8">Guardar Cambios</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
