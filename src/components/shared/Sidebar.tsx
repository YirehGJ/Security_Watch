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
  Ticket as TicketIcon,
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

  const role = currentUser?.role || 'student';

  const NavButton = ({ href, icon: Icon, title, onClick, active }: { href?: string, icon: any, title: string, onClick?: () => void, active?: boolean }) => {
    const content = (
      <div className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 shrink-0",
        active 
          ? "bg-[#FCB400] text-black shadow-[0_0_20px_rgba(252,180,0,0.5)]" 
          : "bg-white/5 text-[#FCB400] hover:bg-white/10"
      )}>
        <Icon className="w-5 h-5" />
      </div>
    );

    if (onClick) {
      return <button onClick={onClick} title={title} className="group outline-none">{content}</button>;
    }

    return <Link href={href || '#'} title={title} className="outline-none">{content}</Link>;
  };

  const renderFilterButton = (severity: Severity, colorClass: string) => (
    <button
      onClick={() => setFilterSeverity(filterSeverity === severity ? 'ALL' : severity)}
      className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 border-2 shrink-0 outline-none",
        filterSeverity === severity 
          ? `${colorClass} text-white border-white scale-105 shadow-[0_0_15px_rgba(255,255,255,0.4)]` 
          : "bg-white/5 text-slate-500 border-transparent hover:bg-white/10"
      )}
      title={`Filtrar ${severity}`}
    >
      <Filter className="w-4 h-4" />
    </button>
  );

  return (
    <>
      <aside className="w-20 h-screen flex flex-col items-center py-6 z-50 bg-[#0d0221] border-r border-white/5 shrink-0 overflow-hidden">
        {/* Logo Section */}
        <div className="w-12 h-12 bg-[#FCB400] rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(252,180,0,0.3)] mb-8 shrink-0">
          <WolfLogo className="w-8 h-8 text-black" />
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col gap-3 items-center w-full overflow-hidden">
          <NavButton 
            href={`/dashboard/${role}`}
            icon={LayoutDashboard}
            title="Dashboard"
            active={pathname === `/dashboard/${role}`}
          />

          {role === 'student' && (
            <>
              <NavButton 
                href="/dashboard/student/tickets" 
                icon={TicketIcon} 
                title="Tickets" 
                active={pathname === '/dashboard/student/tickets'}
              />
              <NavButton 
                href="/dashboard/student/reports" 
                icon={ClipboardList} 
                title="Reportes" 
                active={pathname === '/dashboard/student/reports'}
              />
            </>
          )}

          {role === 'educator' && (
            <>
              <NavButton 
                href="/dashboard/educator/tickets" 
                icon={TicketIcon} 
                title="Tickets Recibidos" 
                active={pathname === '/dashboard/educator/tickets'}
              />
              <NavButton 
                href="/dashboard/educator/reports" 
                icon={AlertTriangle} 
                title="Hacer Reporte" 
                active={pathname === '/dashboard/educator/reports'}
              />
            </>
          )}

          {role === 'emergency' && (
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10 w-full items-center">
              {renderFilterButton('ALTO', 'bg-red-600')}
              {renderFilterButton('MEDIO', 'bg-blue-600')}
              {renderFilterButton('BAJO', 'bg-amber-500')}
            </div>
          )}
        </nav>

        {/* Footer Actions */}
        <div className="flex flex-col gap-3 items-center shrink-0 pt-4 border-t border-white/10 w-full">
          <NavButton icon={CalendarIcon} title="Calendario" onClick={() => setShowCalendar(true)} />
          <NavButton 
            href={`/dashboard/${role}/profile`} 
            icon={UserIcon} 
            title="Perfil" 
            active={pathname.includes('/profile')} 
          />
          <NavButton icon={LogOut} title="Salir" onClick={handleLogout} />
        </div>
      </aside>

      {/* Modal Calendario Responsivo */}
      <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="bg-[#0d0221] border-white/10 text-white w-[95vw] max-w-md rounded-[2.5rem] p-6">
          <DialogHeader>
            <DialogTitle className="text-primary uppercase tracking-widest font-black italic text-center mb-4">
              Calendario de Seguridad
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-center items-center w-full bg-white/5 rounded-3xl p-4 overflow-hidden">
            <Calendar 
              mode="single" 
              className="w-full flex justify-center"
              classNames={{
                months: "w-full",
                month: "w-full space-y-4",
                table: "w-full border-collapse",
                head_cell: "text-primary/70 rounded-md w-full font-black text-[10px] uppercase",
                cell: "text-center text-sm p-0 relative focus-within:z-20 w-full",
                day: "h-10 w-10 p-0 font-bold aria-selected:opacity-100 rounded-xl hover:bg-white/10",
                day_selected: "bg-[#FCB400] text-black hover:bg-[#FCB400] hover:text-black focus:bg-[#FCB400] focus:text-black",
                day_today: "bg-white/10 text-white",
              }}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};