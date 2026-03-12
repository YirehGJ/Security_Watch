'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { alerts } = useStore();
  const unreadAlerts = alerts.length;

  return (
    <div className="min-h-screen bg-[#0d0221] flex p-0 overflow-hidden">
      {/* Sidebar con estilo de la plantilla */}
      <Sidebar />
      
      {/* Área de contenido principal: Fondo blanco con bordes redondeados tipo "inset" */}
      <div className="flex-1 flex flex-col relative my-4 mr-4 bg-white rounded-[2rem] shadow-2xl overflow-hidden">
        {/* Botón de notificación en la esquina superior derecha, estilo plantilla */}
        <div className="absolute top-6 right-6 z-50">
          <Button 
            size="icon" 
            className="w-12 h-12 bg-[#FCB400] hover:bg-[#D39200] text-black rounded-xl shadow-lg border-none"
          >
            <Bell className="w-6 h-6 fill-current" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {unreadAlerts}
              </span>
            )}
          </Button>
        </div>

        {/* Scrollable Content Area */}
        <main className="flex-1 p-8 overflow-y-auto text-slate-900">
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
