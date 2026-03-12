'use client';

import React from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Ticket, MessageSquare, MapPin } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function StudentDashboard() {
  const { tickets, alerts } = useStore();
  
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight uppercase">VIGILANCIA ACTIVA</h1>
            <p className="text-[#FCB400] font-bold tracking-widest uppercase text-sm">Panel Estudiantil</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-[#FCB400] hover:bg-[#D39200] text-black font-bold px-6 rounded-xl shadow-md">
              <ShieldAlert className="w-4 h-4 mr-2" /> Reportar Incidente
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <CampusMap />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-50 border-slate-200 rounded-[1.5rem] shadow-sm overflow-hidden">
                <CardHeader className="bg-white border-b border-slate-100">
                  <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                    <MessageSquare className="w-5 h-5 text-[#FCB400]" /> Alertas de Seguridad
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  {alerts.slice(0, 2).map(alert => (
                    <div key={alert.id} className={`p-4 rounded-xl border flex flex-col gap-1 ${
                      alert.severity === 'ALTO' ? 'border-red-200 bg-red-50 text-red-800' : 'border-slate-200 bg-white'
                    }`}>
                      <span className="font-bold text-sm uppercase">{alert.title}</span>
                      <p className="text-xs opacity-80">{alert.body}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-slate-50 border-slate-200 rounded-[1.5rem] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                    <MapPin className="w-5 h-5 text-blue-500" /> Estado de Zonas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm font-medium">
                    <li className="flex justify-between items-center text-slate-600 border-b border-slate-100 pb-2">
                      <span>Biblioteca Central</span>
                      <span className="text-green-600 font-bold">SEGURA</span>
                    </li>
                    <li className="flex justify-between items-center text-slate-600 border-b border-slate-100 pb-2">
                      <span>Lab Química 2</span>
                      <span className="text-orange-500 font-bold">RESTRINGIDA</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-slate-50 border-slate-200 rounded-[1.5rem] shadow-sm h-full overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-white">
                <CardTitle className="text-xl text-slate-900 font-bold uppercase">Soporte</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {tickets.map(ticket => (
                    <div key={ticket.id} className="group cursor-pointer bg-white p-4 rounded-xl border border-transparent hover:border-[#FCB400]/40 transition-all shadow-sm">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-bold text-[#FCB400] uppercase">{ticket.severity}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{ticket.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-medium">{ticket.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
