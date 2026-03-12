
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
    <div className="min-h-screen bg-black flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 relative overflow-y-auto">
        {/* Floating Notification Bell */}
        <div className="fixed top-8 right-8 z-50">
          <Button 
            size="icon" 
            className="rounded-full w-12 h-12 bg-card/80 border border-primary/30 text-primary hover:glowing-amber backdrop-blur-md relative"
          >
            <Bell className="w-6 h-6" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-destructive text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-black animate-bounce">
                {unreadAlerts}
              </span>
            )}
          </Button>
        </div>

        {/* Dynamic Content Area */}
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          {children}
        </div>
      </main>
    </div>
  );
};
