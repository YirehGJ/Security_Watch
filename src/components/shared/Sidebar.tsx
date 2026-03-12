'use client';

import React from 'react';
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
  Zap,
  Info,
  ShieldAlert
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser, setFilterSeverity, filterSeverity } = useStore();
  
  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/');
  };

  const role = currentUser?.role || 'student';

  const NavButton = ({ href, icon: Icon, title, onClick, active }: { href?: string, icon: any, title: string, onClick?: () => void, active?: boolean }) => {
    const content = (
      <div className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-500 shrink-0",
        active 
          ? "bg-[#FCB400] text-black shadow-[0_0_20px_rgba(252,180,0,0.8)] neon-amber" 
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

  const renderFilterButton = (severity: Severity, Icon: any, colorClass: string, glowColor: string) => (
    <button
      onClick={() => setFilterSeverity(filterSeverity === severity ? 'ALL' : severity)}
      className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 border-2 shrink-0 outline-none text-white",
        colorClass,
        filterSeverity === severity 
          ? `border-white scale-110 shadow-[0_0_25px_${glowColor}] ring-2 ring-white/10` 
          : "border-transparent opacity-60 hover:opacity-100"
      )}
      title={`Filtrar ${severity}`}
    >
      <Icon className="w-5 h-5" />
    </button>
  );

  return (
    <aside className="w-20 h-screen flex flex-col items-center py-8 z-50 bg-black neon-sidebar-glow shrink-0 overflow-hidden">
      {/* Logo Section */}
      <div className="w-14 h-14 bg-[#FCB400] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(252,180,0,0.6)] mb-10 shrink-0 neon-amber">
        <WolfLogo className="w-10 h-10 text-black" />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col gap-4 items-center w-full overflow-hidden">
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
              title="Soporte" 
              active={pathname === '/dashboard/student/tickets'}
            />
            <NavButton 
              href="/dashboard/student/reports" 
              icon={ClipboardList} 
              title="Incidencias" 
              active={pathname === '/dashboard/student/reports'}
            />
          </>
        )}

        {role === 'educator' && (
          <>
            <NavButton 
              href="/dashboard/educator/tickets" 
              icon={TicketIcon} 
              title="Tickets Supervisión" 
              active={pathname === '/dashboard/educator/tickets'}
            />
            <NavButton 
              href="/dashboard/educator/reports" 
              icon={AlertTriangle} 
              title="Reporte Crítico" 
              active={pathname === '/dashboard/educator/reports'}
            />
          </>
        )}

        {role === 'emergency' && (
          <div className="flex flex-col gap-5 pt-6 border-t border-white/5 w-full items-center">
            {renderFilterButton('ALTO', Zap, 'bg-red-600', 'rgba(220,38,38,1)')}
            {renderFilterButton('MEDIO', ShieldAlert, 'bg-blue-600', 'rgba(37,99,235,1)')}
            {renderFilterButton('BAJO', Info, 'bg-amber-500', 'rgba(245,158,11,1)')}
          </div>
        )}
      </nav>

      {/* Footer Actions */}
      <div className="flex flex-col gap-4 items-center shrink-0 pt-6 border-t border-white/5 w-full">
        <Popover>
          <PopoverTrigger asChild>
            <button className="group outline-none">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-[#FCB400] hover:bg-white/10 transition-all">
                <CalendarIcon className="w-5 h-5" />
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent side="right" align="end" className="bg-slate-950 border-[#FCB400]/40 text-white w-80 rounded-[2.5rem] p-6 shadow-[0_0_50px_rgba(252,180,0,0.3)] ml-4">
            <h4 className="text-[#FCB400] uppercase tracking-[0.3em] font-black italic text-center mb-4 neon-text-amber text-xs">
              Vigilancia Temporal
            </h4>
            <Calendar 
              mode="single" 
              className="w-full flex justify-center text-white"
              classNames={{
                months: "w-full",
                month: "w-full space-y-2",
                table: "w-full border-collapse",
                head_cell: "text-[#FCB400] rounded-md w-full font-black text-[9px] uppercase tracking-widest",
                cell: "text-center text-sm p-0 relative focus-within:z-20 w-full",
                day: "h-9 w-9 p-0 font-bold rounded-lg hover:bg-[#FCB400]/20 hover:text-[#FCB400] text-white transition-all",
                day_selected: "bg-[#FCB400] text-black hover:bg-white hover:text-black focus:bg-[#FCB400] focus:text-black neon-amber",
                day_today: "bg-white/10 text-white border border-[#FCB400]/40",
              }}
            />
          </PopoverContent>
        </Popover>

        <NavButton 
          href={`/dashboard/${role}/profile`} 
          icon={UserIcon} 
          title="Perfil" 
          active={pathname.includes('/profile')} 
        />
        <NavButton icon={LogOut} title="Cerrar Sesión" onClick={handleLogout} />
      </div>
    </aside>
  );
};
