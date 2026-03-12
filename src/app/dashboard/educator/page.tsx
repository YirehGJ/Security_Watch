'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { CampusMap } from '@/components/shared/CampusMap';
import { Button } from '@/components/ui/button';
import { Newspaper, Send, X } from 'lucide-react';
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
            <p className="text-[#FCB400] font-bold tracking-[0.2em] uppercase text-xs mt-1">Consola de Educador</p>
          </div>
          
          <Button 
            onClick={() => setShowPostModal(true)}
            className="bg-[#FCB400] hover:bg-[#D39200] text-black font-black px-8 py-6 rounded-2xl shadow-[0_10px_25px_rgba(252,180,0,0.3)] transition-all hover:scale-105 border-none"
          >
            <Newspaper className="w-5 h-5 mr-2" /> PUBLICAR NOTICIA
          </Button>
        </div>

        <div className="flex-1 relative rounded-[3rem] overflow-hidden border-[12px] border-slate-100 shadow-2xl">
          <CampusMap />
        </div>
      </div>

      <Dialog open={showPostModal} onOpenChange={setShowPostModal}>
        <DialogContent className="bg-white border-none rounded-[2rem] text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase text-primary italic">Nueva Noticia Campus</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Título de la noticia</label>
              <Input 
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                placeholder="Ej. Mantenimiento de Biblioteca"
                className="rounded-xl bg-slate-50 border-slate-100 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Contenido detallado</label>
              <Textarea 
                value={newsForm.content}
                onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                placeholder="Escribe el mensaje para los alumnos..."
                className="rounded-xl bg-slate-50 border-slate-100 min-h-[120px] focus:border-primary"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              onClick={handlePostNews}
              className="w-full bg-[#FCB400] text-black font-black py-6 rounded-xl hover:bg-black hover:text-white transition-all shadow-lg"
            >
              <Send className="w-5 h-5 mr-2" /> ENVIAR A TODOS LOS ALUMNOS
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
