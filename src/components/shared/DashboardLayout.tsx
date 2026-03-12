'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Bell, AlertOctagon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { activeAlert, setActiveAlert, news } = useStore();

  return (
    <div className="min-h-screen bg-[#0d0221] flex p-0 overflow-hidden font-body">
      <Sidebar />
      
      <div className="flex-1 flex flex-col relative my-4 mr-4 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
        <main className="flex-1 p-8 overflow-y-auto text-slate-900">
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 h-full">
            {children}
          </div>
        </main>
      </div>

      <Dialog open={!!activeAlert} onOpenChange={() => setActiveAlert(null)}>
        <DialogContent className={cn(
          "border-4 text-white",
          activeAlert?.severity === 'ALTO' ? "bg-red-950 border-red-600" : "bg-blue-950 border-blue-600"
        )}>
          <DialogHeader className="flex flex-col items-center gap-4 text-center">
            <div className="p-4 bg-white/10 rounded-full animate-pulse">
              <AlertOctagon className={cn(
                "w-12 h-12",
                activeAlert?.severity === 'ALTO' ? "text-red-500" : "text-blue-500"
              )} />
            </div>
            <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
              {activeAlert?.title}
            </DialogTitle>
            <DialogDescription className="text-lg font-medium text-white/80 leading-relaxed">
              {activeAlert?.body}
            </DialogDescription>
            <Button 
              onClick={() => setActiveAlert(null)}
              className="mt-4 bg-white text-black font-bold hover:bg-slate-200 px-8 rounded-xl"
            >
              ENTENDIDO
            </Button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};
