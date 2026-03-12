'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { WolfLogo } from './WolfLogo';
import { 
  LayoutDashboard, 
  User, 
  LogOut,
  Calendar as CalendarIcon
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
      { name: 'Dashboard', icon: <LayoutDashboard className="w-6 h-6" />, href: '/dashboard/student' },
      { name: 'Mi Perfil', icon: <User className="w-6 h-6" />, href: '/dashboard/student/profile' },
    ],
    educator: [
      { name: 'Académico', icon: <LayoutDashboard className="w-6 h-6" />, href: '/dashboard/educator' },
    ],
    emergency: [
      { name: 'Operaciones', icon: <LayoutDashboard className="w-6 h-6" />, href: '/dashboard/emergency' },
    ],
  };

  const currentMenu = menuItems[currentUser.role] || [];

  return (
    <aside className="w-24 flex flex-col items-center py-6 gap-4 z-10">
      {/* Contenedor del Logo - Estilo de la plantilla */}
      <div className="w-16 h-16 bg-[#FCB400] rounded-2xl flex items-center justify-center shadow-lg mb-4">
        <WolfLogo className="w-10 h-10 text-black" />
      </div>

      {/* Navegación - Botones redondeados según plantilla */}
      <nav className="flex-1 flex flex-col gap-3">
        {currentMenu.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              title={item.name}
              className={cn(
                "w-16 h-12 flex items-center justify-center rounded-[1.5rem] transition-all duration-300",
                isActive 
                  ? "bg-[#FCB400] text-black shadow-md" 
                  : "bg-[#FCB400]/20 text-[#FCB400] hover:bg-[#FCB400]/40"
              )}
            >
              {item.icon}
            </Link>
          );
        })}
      </nav>

      {/* Grid inferior / Calendario pequeño si aplica (Educador) o Logout */}
      <div className="mt-auto flex flex-col gap-3">
        {currentUser.role === 'educator' && (
           <div className="w-16 h-16 bg-[#FCB400] rounded-2xl flex items-center justify-center shadow-inner cursor-pointer hover:scale-105 transition-transform">
            <CalendarIcon className="w-8 h-8 text-black" />
          </div>
        )}
        
        <button 
          onClick={handleLogout}
          className="w-16 h-12 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-[1.5rem] flex items-center justify-center transition-all"
          title="Cerrar Sesión"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </aside>
  );
};
