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
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none italic neon-text-amber">SECURITY WATCH</h1>
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Consola de Supervisión Educativa
            </p>
          </div>
          
          <Button 
            onClick={() => setShowPostModal(true)}
            className="bg-[#FCB400] hover:bg-white text-black font-black px-10 py-7 rounded-[1.5rem] shadow-[0_0_30px_rgba(252,180,0,0.4)] transition-all hover:scale-105 border-none text-base italic uppercase"
          >
            <Newspaper className="w-6 h-6 mr-3" /> Publicar Novedad
          </Button>
        </div>

        <div className="flex-1 relative rounded-[3rem] overflow-hidden border-[12px] border-white/5 shadow-2xl bg-black">
          <CampusMap />
        </div>
      </div>

      <Dialog open={showPostModal} onOpenChange={setShowPostModal}>
        <DialogContent className="bg-slate-950 border-[#FCB400]/40 border-2 rounded-[2.5rem] text-white p-8 max-w-lg shadow-[0_0_50px_rgba(252,180,0,0.2)]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase text-[#FCB400] italic tracking-tighter neon-text-amber">Nueva Noticia Campus</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Encabezado de la noticia</label>
              <Input 
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                placeholder="Ej. Acceso restringido en pasillo sur"
                className="rounded-xl bg-white/5 border-white/10 h-12 focus:border-[#FCB400] font-bold text-white placeholder:text-white/20 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Contenido para los alumnos</label>
              <Textarea 
                value={newsForm.content}
                onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                placeholder="Detalle aquí las instrucciones o avisos..."
                className="rounded-xl bg-white/5 border-white/10 min-h-[100px] focus:border-[#FCB400] font-medium text-white placeholder:text-white/20 text-sm"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handlePostNews}
              className="w-full bg-[#FCB400] text-black font-black py-6 rounded-xl hover:bg-white transition-all shadow-2xl text-lg uppercase tracking-tight"
            >
              <Send className="w-6 h-6 mr-3" /> Distribuir Novedad
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
