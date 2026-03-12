
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useStore, Role, User } from '@/lib/store';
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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 space-y-8 bg-black">
      <div className="text-center space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <WolfLogo className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-5xl font-bold tracking-tighter text-primary">SENTINEL CAMPUS</h1>
        <p className="text-xl font-medium tracking-[0.2em] text-primary/80 uppercase">Security Watch</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        <RoleCard 
          icon={<Users className="w-10 h-10" />}
          title="Student"
          description="Access map, report incidents, and receive safety alerts."
          onClick={() => handleRoleSelect('student')}
          color="teal"
        />
        <RoleCard 
          icon={<GraduationCap className="w-10 h-10" />}
          title="Educator"
          description="Manage tickets, post news, and monitor campus safety."
          onClick={() => handleRoleSelect('educator')}
          color="amber"
        />
        <RoleCard 
          icon={<Shield className="w-10 h-10" />}
          title="Emergency Response"
          description="Command center for critical incident management and AI analysis."
          onClick={() => handleRoleSelect('emergency')}
          color="purple"
        />
      </div>
    </div>
  );
};

const RoleCard = ({ icon, title, description, onClick, color }: { icon: React.ReactNode, title: string, description: string, onClick: () => void, color: 'teal' | 'amber' | 'purple' }) => {
  const glowClass = color === 'teal' ? 'hover:glowing-teal border-status-medio/30' : 
                    color === 'amber' ? 'hover:glowing-amber border-primary/30' : 
                    'hover:glowing-purple border-status-alto/30';
  
  return (
    <Card 
      className={`bg-card/50 backdrop-blur-xl border transition-all duration-500 cursor-pointer group ${glowClass}`}
      onClick={onClick}
    >
      <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
        <div className={`p-4 rounded-2xl bg-white/5 group-hover:bg-primary/10 transition-colors duration-500 ${color === 'teal' ? 'text-status-medio' : color === 'amber' ? 'text-primary' : 'text-status-alto'}`}>
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        <Button className="w-full amber-gradient-btn mt-4">
          Select Role
        </Button>
      </CardContent>
    </Card>
  );
};
