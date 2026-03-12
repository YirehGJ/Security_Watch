'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useStore, Role } from '@/lib/store';
import { WolfLogo } from './WolfLogo';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, GraduationCap, Users } from 'lucide-react';

export const RoleSelection = () => {
  const router = useRouter();
  const { setCurrentUser, users } = useStore();

  const handleRoleSelect = (role: Role) => {
    const defaultUser = users.find(u => u.role === role) || users[0];
    setCurrentUser(defaultUser);
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 space-y-12 bg-[#0d0221]">
      <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <WolfLogo className="w-40 h-40 mx-auto" />
        <div className="space-y-2">
          <h1 className="text-7xl font-black tracking-tighter text-white italic">SECURITY WATCH</h1>
          <p className="text-xl font-bold tracking-[0.6em] text-[#FCB400] uppercase opacity-80">Advanced Shield System</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        <RoleCard 
          icon={<Users className="w-12 h-12" />}
          title="Alumno"
          description="Acceso a mapa, reportes rápidos y alertas en tiempo real."
          onClick={() => handleRoleSelect('student')}
          color="amber"
        />
        <RoleCard 
          icon={<GraduationCap className="w-12 h-12" />}
          title="Educador"
          description="Gestión académica, publicación de noticias y vigilancia."
          onClick={() => handleRoleSelect('educator')}
          color="amber"
        />
        <RoleCard 
          icon={<Shield className="w-12 h-12" />}
          title="Emergencias"
          description="Centro de mando, filtros de riesgo y alertas globales."
          onClick={() => handleRoleSelect('emergency')}
          color="amber"
        />
      </div>
    </div>
  );
};

const RoleCard = ({ icon, title, description, onClick, color }: { icon: React.ReactNode, title: string, description: string, onClick: () => void, color: 'amber' }) => {
  return (
    <Card 
      className="bg-white/5 backdrop-blur-xl border-white/10 hover:border-primary/50 transition-all duration-500 cursor-pointer group hover:bg-white/[0.08]"
      onClick={onClick}
    >
      <CardContent className="p-10 flex flex-col items-center text-center space-y-6">
        <div className="p-5 rounded-[2rem] bg-black/20 text-[#FCB400] group-hover:bg-[#FCB400] group-hover:text-black transition-all duration-500 shadow-lg">
          {icon}
        </div>
        <div>
          <h3 className="text-3xl font-black text-white uppercase italic">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mt-2 font-medium">{description}</p>
        </div>
        <Button className="w-full bg-[#FCB400] hover:bg-white text-black font-black py-7 rounded-2xl shadow-[0_10px_30px_rgba(252,180,0,0.3)] text-lg uppercase tracking-tight">
          ACCEDER
        </Button>
      </CardContent>
    </Card>
  );
};
