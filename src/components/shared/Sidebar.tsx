
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { WolfLogo } from './WolfLogo';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Bell, 
  User, 
  ShieldAlert, 
  Ticket, 
  Newspaper, 
  Calendar,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser } = useStore();

  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/');
  };

  if (!currentUser) return null;

  const menuItems = {
    student: [
      { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard/student' },
      { name: 'Reports', icon: <ShieldAlert className="w-5 h-5" />, href: '/dashboard/student/reports' },
      { name: 'Tickets', icon: <Ticket className="w-5 h-5" />, href: '/dashboard/student/tickets' },
      { name: 'Profile', icon: <User className="w-5 h-5" />, href: '/dashboard/student/profile' },
    ],
    educator: [
      { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard/educator' },
      { name: 'Manage Tickets', icon: <Ticket className="w-5 h-5" />, href: '/dashboard/educator/tickets' },
      { name: 'Campus News', icon: <Newspaper className="w-5 h-5" />, href: '/dashboard/educator/news' },
      { name: 'Schedule', icon: <Calendar className="w-5 h-5" />, href: '/dashboard/educator/schedule' },
    ],
    emergency: [
      { name: 'Control Center', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard/emergency' },
      { name: 'Incident Map', icon: <MapIcon className="w-5 h-5" />, href: '/dashboard/emergency/map' },
      { name: 'Broadcast', icon: <Bell className="w-5 h-5" />, href: '/dashboard/emergency/broadcast' },
    ],
  };

  const currentMenu = menuItems[currentUser.role] || [];

  return (
    <aside className="w-64 min-h-screen bg-card/30 backdrop-blur-xl border-r border-white/5 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex flex-col items-center border-b border-white/5">
        <WolfLogo className="w-12 h-12 mb-2" />
        <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Security Watch</h2>
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest opacity-50">Sentinel Campus</span>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {currentMenu.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 glowing-amber" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <div className={cn("transition-transform group-hover:scale-110", isActive && "text-primary")}>
                {item.icon}
              </div>
              <span className="font-medium text-sm flex-1">{item.name}</span>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 p-3 mb-4 rounded-lg bg-white/5">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-bold truncate">{currentUser.name}</span>
            <span className="text-[10px] text-muted-foreground uppercase">{currentUser.role}</span>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-white border border-white/10 hover:bg-destructive hover:border-destructive transition-all rounded-lg text-sm font-bold"
        >
          <LogOut className="w-4 h-4" />
          <span>SALIR</span>
        </button>
      </div>
    </aside>
  );
};
