'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore, Severity } from '@/lib/store';
import { WolfLogo } from './WolfLogo';
import { 
  LayoutDashboard, 
  User as UserIcon, 
  LogOut,
  Calendar as CalendarIcon,
  Ticket,
  ClipboardList,
  AlertTriangle,
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser, setFilterSeverity, filterSeverity } = useStore();
  const [showCalendar, setShowCalendar] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/');
  };

  if (!currentUser) return null;

  const renderFilterButton = (severity: Severity, colorClass: string) => (
    <button
      onClick={() => setFilterSeverity(filterSeverity === severity ? 'ALL' : severity)}
      className={cn(
        "w-16 h-12 flex items-center justify-center rounded-[1.5rem] transition-all duration-300 border-2",
        filterSeverity === severity 
          ? `${colorClass} text-white border-white scale-110 shadow-lg` 
          : "bg-black/20 text-slate-400 border-transparent hover:bg-black/40"
      )}
      title={`Filtrar ${severity}`}
    >
      <Filter className="w-5 h-5" />
    </button>
  );

  return (
    <>
      <aside className="w-24 flex flex-col items-center py-6 gap-4 z-50 bg-[#0d0221]">
        <div className="w-16 h-16 bg-[#FCB400] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(252,180,0,0.4)] mb-4">
          <WolfLogo className="w-10 h-10 text-black" />
        </div>

        <nav className="flex-1 flex flex-col gap-3">
          <Link 
            href={`/dashboard/${currentUser.role}`}
            className={cn(
              "w-16 h-12 flex items-center justify-center rounded-[1.5rem] transition-all duration-300",
              pathname === `/dashboard/${currentUser.role}` 
                ? "bg-[#FCB400] text-black shadow-lg" 
                : "bg-[#FCB400]/10 text-[#FCB400] hover:bg-[#FCB400]/25"
            )}
          >
            <LayoutDashboard className="w-6 h-6" />
          </Link>

          {currentUser.role === 'student' && (
            <>
              <div className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] cursor-pointer hover:bg-[#FCB400]/25 transition-all">
                <Ticket className="w-6 h-6" />
              </div>
              <div className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] cursor-pointer hover:bg-[#FCB400]/25 transition-all">
                <ClipboardList className="w-6 h-6" />
              </div>
            </>
          )}

          {currentUser.role === 'educator' && (
            <>
              <div className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] cursor-pointer hover:bg-[#FCB400]/25 transition-all">
                <Ticket className="w-6 h-6" />
              </div>
              <div className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] cursor-pointer hover:bg-[#FCB400]/25 transition-all">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </>
          )}

          {currentUser.role === 'emergency' && (
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/10">
              {renderFilterButton('ALTO', 'bg-red-600')}
              {renderFilterButton('MEDIO', 'bg-blue-600')}
              {renderFilterButton('BAJO', 'bg-amber-500')}
            </div>
          )}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <button 
            onClick={() => setShowCalendar(true)}
            className="w-16 h-12 bg-[#FCB400]/20 text-[#FCB400] hover:bg-[#FCB400]/40 rounded-[1.5rem] flex items-center justify-center transition-all"
          >
            <CalendarIcon className="w-6 h-6" />
          </button>

          <Link 
            href="/dashboard/student/profile"
            className="w-16 h-12 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 rounded-[1.5rem] flex items-center justify-center transition-all"
          >
            <UserIcon className="w-6 h-6" />
          </Link>
          
          <button 
            onClick={handleLogout}
            className="w-16 h-12 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-[1.5rem] flex items-center justify-center transition-all"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </aside>

      <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="bg-[#0d0221] border-white/10 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-primary uppercase tracking-widest font-black italic">Calendario de Seguridad</DialogTitle>
          </DialogHeader>
          <div className="p-4 flex justify-center">
            <Calendar mode="single" className="rounded-md border-none" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
