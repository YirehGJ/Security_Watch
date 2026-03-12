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
      userName: currentUser?.name || 'Usuario',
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
      <aside className="w-24 flex flex-col items-center py-6 gap-4 z-50 bg-[#0d0221] border-r border-white/5">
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
              <button 
                onClick={() => setShowTicketModal(true)}
                className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] hover:bg-[#FCB400]/25 transition-all"
                title="Generar Ticket"
              >
                <TicketIcon className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setShowReportModal(true)}
                className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] hover:bg-[#FCB400]/25 transition-all"
                title="Hacer Reporte"
              >
                <ClipboardList className="w-6 h-6" />
              </button>
            </>
          )}

          {currentUser.role === 'educator' && (
            <>
              <button 
                className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] hover:bg-[#FCB400]/25 transition-all"
                title="Tickets Recibidos"
              >
                <TicketIcon className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setShowReportModal(true)}
                className="w-16 h-12 flex items-center justify-center rounded-[1.5rem] bg-[#FCB400]/10 text-[#FCB400] hover:bg-[#FCB400]/25 transition-all"
                title="Hacer Reporte"
              >
                <AlertTriangle className="w-6 h-6" />
              </button>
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

      {/* Modal Calendario */}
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

      {/* Modal Ticket */}
      <Dialog open={showTicketModal} onOpenChange={setShowTicketModal}>
        <DialogContent className="bg-white border-none rounded-[3rem] p-10 text-slate-900 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-[#FCB400] italic tracking-tighter">Generar Ticket de Soporte</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre del Asunto</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Falla en luminaria" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ubicación</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Pasillo Norte, Piso 2" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción del Problema</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Detalle el inconveniente técnico..." 
                className="rounded-2xl bg-slate-50 border-slate-200 min-h-[120px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleSubmit('TICKET')} className="w-full bg-slate-900 text-white font-black py-8 rounded-2xl hover:bg-[#FCB400] hover:text-black transition-all">
              <Send className="w-6 h-6 mr-3" /> ENVIAR TICKET
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Reporte */}
      <Dialog open={showReportModal} onOpenChange={setShowReportModal}>
        <DialogContent className="bg-white border-none rounded-[3rem] p-10 text-slate-900 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-red-600 italic tracking-tighter">Hacer Reporte de Incidencia</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre de la Incidencia</label>
              <Input 
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="Ej. Actividad sospechosa" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ubicación</label>
              <Input 
                value={form.location}
                onChange={(e) => setForm({...form, location: e.target.value})}
                placeholder="Ej. Estacionamiento Bloque C" 
                className="rounded-2xl bg-slate-50 border-slate-200 h-14"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Relevancia / Severidad</label>
              <Select value={form.severity} onValueChange={(v: Severity) => setForm({...form, severity: v})}>
                <SelectTrigger className="rounded-2xl bg-slate-50 border-slate-200 h-14">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALTO">ALTA - URGENTE</SelectItem>
                  <SelectItem value="MEDIO">MEDIA - PRECAUCIÓN</SelectItem>
                  <SelectItem value="BAJO">BAJA - INFORMATIVA</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción</label>
              <Textarea 
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder="Especifique los detalles de la incidencia..." 
                className="rounded-2xl bg-slate-50 border-slate-200 min-h-[120px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleSubmit('REPORTE')} className="w-full bg-red-600 text-white font-black py-8 rounded-2xl hover:bg-red-700 transition-all">
              <Send className="w-6 h-6 mr-3" /> DISTRIBUIR REPORTE
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
