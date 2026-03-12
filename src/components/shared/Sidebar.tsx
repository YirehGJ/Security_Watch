'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore, Severity, Ticket } from '@/lib/store';
import { WolfLogo } from './WolfLogo';
import { 
  LayoutDashboard, 
  User as UserIcon, 
  LogOut,
  Calendar as CalendarIcon,
  Ticket as TicketIcon,
  ClipboardList,
  AlertTriangle,
  Filter,
  Send
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, setCurrentUser, setFilterSeverity, filterSeverity, addTicket } = useStore();
  
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Form states
  const [form, setForm] = useState({ title: '', description: '', location: '', severity: 'BAJO' as Severity });

  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/');
  };

  const handleSubmit = (type: 'TICKET' | 'REPORTE') => {
    if (!form.title || !form.description || !form.location) return;
    
    const newEntry: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser?.id || 'anon',
      userName: currentUser?.name || 'Usuario Anónimo',
      title: form.title,
      description: form.description,
      location: form.location,
      severity: type === 'REPORTE' ? form.severity : 'BAJO',
      status: 'pending',
      createdAt: new Date().toISOString(),
      type: type
    };

    addTicket(newEntry);
    setForm({ title: '', description: '', location: '', severity: 'BAJO' });
    setShowTicketModal(false);
    setShowReportModal(false);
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
              <NavButton icon={TicketIcon} title="Generar Ticket" onClick={() => setShowTicketModal(true)} />
              <NavButton icon={ClipboardList} title="Hacer Reporte" onClick={() => setShowReportModal(true)} />
            </>
          )}

          {role === 'educator' && (
            <>
              <NavButton icon={TicketIcon} title="Tickets Recibidos" onClick={() => {}} />
              <NavButton icon={AlertTriangle} title="Hacer Reporte" onClick={() => setShowReportModal(true)} />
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
          <NavButton href="/dashboard/student/profile" icon={UserIcon} title="Perfil" active={pathname === '/dashboard/student/profile'} />
          <NavButton icon={LogOut} title="Salir" onClick={handleLogout} />
        </div>
      </aside>

      {/* Modal Calendario */}
      <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
        <DialogContent className="bg-[#0d0221] border-white/10 text-white sm:max-w-md rounded-[2.5rem]">
          <DialogHeader>
            <DialogTitle className="text-primary uppercase tracking-widest font-black italic">Calendario de Seguridad</DialogTitle>
          </DialogHeader>
          <div className="p-4 flex justify-center">
            <Calendar mode="single" className="rounded-md border-none" />
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Ticket */}
      <Dialog open={showTicketModal} onOpenChange={setShowTicketModal}>
        <DialogContent className="bg-white border-none rounded-[3rem] p-10 text-slate-900 max-w-lg shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-[#FCB400] italic tracking-tighter">Generar Ticket de Soporte</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asunto del Ticket</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Falla en luminaria" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ubicación Exacta</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Pasillo Norte, Piso 2" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción del Problema</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Detalle el inconveniente técnico aquí..." 
                className="rounded-2xl bg-slate-50 border-slate-200 min-h-[120px] font-medium"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleSubmit('TICKET')} className="w-full bg-slate-900 text-white font-black py-8 rounded-2xl hover:bg-[#FCB400] hover:text-black transition-all shadow-xl text-lg uppercase tracking-tight">
              <Send className="w-6 h-6 mr-3" /> DISTRIBUIR TICKET
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Reporte */}
      <Dialog open={showReportModal} onOpenChange={setShowReportModal}>
        <DialogContent className="bg-white border-none rounded-[3rem] p-10 text-slate-900 max-w-lg shadow-2xl border-l-[12px] border-l-red-600">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-red-600 italic tracking-tighter">Reporte de Incidencia Crítica</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asunto de Incidencia</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Actividad sospechosa observada" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ubicación</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Estacionamiento Bloque C" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Relevancia / Severidad</label>
              <Select value={form.severity} onValueChange={(v: Severity) => setForm({...form, severity: v})}>
                <SelectTrigger className="rounded-2xl bg-slate-50 border-slate-200 h-14 font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="ALTO">ALTA - URGENTE</SelectItem>
                  <SelectItem value="MEDIO">MEDIA - PRECAUCIÓN</SelectItem>
                  <SelectItem value="BAJO">BAJA - INFORMATIVA</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción de los Hechos</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Especifique los detalles para el equipo de respuesta..." 
                className="rounded-2xl bg-slate-50 border-slate-200 min-h-[120px] font-medium"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleSubmit('REPORTE')} className="w-full bg-red-600 text-white font-black py-8 rounded-2xl hover:bg-red-700 transition-all shadow-xl text-lg uppercase tracking-tight">
              <Send className="w-6 h-6 mr-3" /> ACTIVAR REPORTE
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};