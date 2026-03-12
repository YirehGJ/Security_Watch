'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Button } from '@/components/ui/button';
import { Newspaper, Send, ShieldCheck } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function EducatorDashboard() {
  const { addNews } = useStore();
  const [showPostModal, setShowPostModal] = useState(false);
  const [newsForm, setNewsForm] = useState({ title: '', content: '' });

  const handlePostNews = () => {
    if (!newsForm.title || !newsForm.content) return;
    addNews({
      id: Math.random().toString(36).substr(2, 9),
      ...newsForm,
      createdAt: new Date().toISOString()
    });
    setNewsForm({ title: '', content: '' });
    setShowPostModal(false);
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none italic">SECURITY WATCH</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Consola de Supervisión Educativa
            </p>
          </div>
          
          <Button 
            onClick={() => setShowPostModal(true)}
            className="bg-[#FCB400] hover:bg-[#D39200] text-black font-black px-10 py-7 rounded-[1.5rem] shadow-[0_15px_35px_rgba(252,180,0,0.3)] transition-all hover:scale-105 border-none text-base italic uppercase tracking-tighter"
          >
            <Newspaper className="w-6 h-6 mr-3" /> Publicar Novedad
          </Button>
        </div>

        <div className="flex-1 relative rounded-[3rem] overflow-hidden border-[12px] border-slate-100 shadow-2xl bg-slate-50">
          <CampusMap />
        </div>
      </div>

      <Dialog open={showPostModal} onOpenChange={setShowPostModal}>
        <DialogContent className="bg-white border-none rounded-[3rem] text-slate-900 p-10 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase text-[#FCB400] italic tracking-tighter">Nueva Noticia Campus</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Encabezado de la noticia</label>
              <Input 
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                placeholder="Ej. Acceso restringido en pasillo sur"
                className="rounded-2xl bg-slate-50 border-slate-200 h-14 focus:border-[#FCB400] font-bold"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contenido para los alumnos</label>
              <Textarea 
                value={newsForm.content}
                onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                placeholder="Detalle aquí las instrucciones o avisos..."
                className="rounded-2xl bg-slate-50 border-slate-200 min-h-[150px] focus:border-[#FCB400] font-medium"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handlePostNews}
              className="w-full bg-slate-900 text-white font-black py-8 rounded-2xl hover:bg-[#FCB400] hover:text-black transition-all shadow-2xl text-lg uppercase tracking-tight"
            >
              <Send className="w-6 h-6 mr-3" /> Distribuir a todos los Alumnos
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
