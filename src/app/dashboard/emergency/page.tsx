
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  Filter, 
  BrainCircuit, 
  Send, 
  Zap, 
  MapPin, 
  Users,
  CheckCircle2,
  AlertOctagon
} from 'lucide-react';
import { useStore, Ticket } from '@/lib/store';
import { analyzeIncidentSeverity, AnalyzeIncidentSeverityOutput } from '@/ai/flows/emergency-responder-incident-severity-analysis';
import { emergencyResponderCampusAlertDraft, EmergencyResponderCampusAlertDraftOutput } from '@/ai/flows/emergency-responder-campus-alert-draft';

export default function EmergencyDashboard() {
  const { tickets, updateTicket, addAlert } = useStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AnalyzeIncidentSeverityOutput | null>(null);
  const [alertDraft, setAlertDraft] = useState<EmergencyResponderCampusAlertDraftOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);

  const handleRunAnalysis = async (ticket: Ticket) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeIncidentSeverity({ incidentDescription: ticket.description });
      setAiAnalysis(result);
      updateTicket(ticket.id, { aiAnalysis: result.analysis });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateAlert = async (ticket: Ticket) => {
    setIsDrafting(true);
    try {
      const result = await emergencyResponderCampusAlertDraft({
        incidentId: ticket.id,
        incidentDescription: ticket.description,
        incidentLocation: ticket.location || 'Unknown',
        severity: ticket.severity,
        recommendedActions: ['Evacuate nearby buildings', 'Stay away from windows']
      });
      setAlertDraft(result);
    } finally {
      setIsDrafting(false);
    }
  };

  const publishAlert = () => {
    if (alertDraft) {
      addAlert({
        id: Math.random().toString(),
        title: alertDraft.alertSubject,
        body: alertDraft.alertBody,
        severity: alertDraft.severityLevel,
        target: alertDraft.targetAudience,
        createdAt: new Date().toISOString()
      });
      setAlertDraft(null);
      alert('Alert Published Globally');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">CONTROL DE INCIDENCIAS</h1>
            <p className="text-status-alto font-medium tracking-widest uppercase text-sm">Respuesta de Emergencia</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-destructive hover:bg-destructive/80 text-white font-bold px-8 glowing-purple">
              <AlertOctagon className="w-5 h-5 mr-2" /> ALERTA GLOBAL
            </Button>
          </div>
        </div>

        {/* Three Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)]">
          
          {/* Panel 1: Incident List (4 columns) */}
          <Card className="lg:col-span-4 bg-card/40 border-white/10 flex flex-col h-full overflow-hidden">
            <CardHeader className="border-b border-white/10 flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> ACTIVOS
              </CardTitle>
              <Button size="icon" variant="ghost" className="text-muted-foreground"><Filter className="w-4 h-4" /></Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20">
              {tickets.filter(t => t.status === 'pending').map(ticket => (
                <div 
                  key={ticket.id} 
                  onClick={() => { setSelectedTicket(ticket); setAiAnalysis(null); setAlertDraft(null); }}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    selectedTicket?.id === ticket.id 
                      ? 'bg-primary/10 border-primary glowing-amber' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      ticket.severity === 'ALTO' ? 'bg-status-alto/20 text-status-alto' : 'bg-status-medio/20 text-status-medio'
                    }`}>{ticket.severity}</span>
                    <span className="text-[10px] text-muted-foreground">{new Date(ticket.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{ticket.title}</h4>
                  <div className="flex items-center gap-3 mt-3 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ticket.location}</div>
                    <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {ticket.userName}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Panel 2: Incident Details & AI Analysis (5 columns) */}
          <Card className="lg:col-span-5 bg-card/60 border-white/10 flex flex-col h-full overflow-hidden">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <BrainCircuit className="w-5 h-5" /> ANÁLISIS ESTRATÉGICO
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {selectedTicket ? (
                <>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-white">{selectedTicket.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selectedTicket.description}</p>
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      onClick={() => handleRunAnalysis(selectedTicket)} 
                      disabled={isAnalyzing}
                      className="flex-1 bg-white/5 border border-primary/30 text-primary hover:bg-primary/10 h-12"
                    >
                      {isAnalyzing ? <Zap className="w-4 h-4 animate-spin mr-2" /> : <BrainCircuit className="w-4 h-4 mr-2" />}
                      Analizar con AI
                    </Button>
                    <Button 
                      onClick={() => handleGenerateAlert(selectedTicket)}
                      disabled={isDrafting}
                      className="flex-1 bg-white/5 border border-status-medio/30 text-status-medio hover:bg-status-medio/10 h-12"
                    >
                      {isDrafting ? <Zap className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                      Borrador Alerta
                    </Button>
                  </div>

                  {aiAnalysis && (
                    <div className="space-y-4 animate-in fade-in duration-700">
                      <div className={`p-4 rounded-lg border flex flex-col gap-2 ${
                        aiAnalysis.severity === 'Alto' ? 'border-status-alto bg-status-alto/5' : 'border-status-medio/20'
                      }`}>
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary" />
                          <span className="font-bold text-sm uppercase">Severidad Sugerida: {aiAnalysis.severity}</span>
                        </div>
                        <p className="text-xs text-white/80 leading-relaxed whitespace-pre-wrap">{aiAnalysis.analysis}</p>
                      </div>
                    </div>
                  )}

                  {alertDraft && (
                    <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500 bg-status-medio/5 border border-status-medio/30 p-4 rounded-lg">
                      <h4 className="text-sm font-bold text-status-medio uppercase">Borrador de Comunicación</h4>
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-white">ASUNTO: {alertDraft.alertSubject}</div>
                        <div className="text-xs text-muted-foreground italic">DIRIGIDO A: {alertDraft.targetAudience}</div>
                        <p className="text-xs text-white/80 leading-relaxed">{alertDraft.alertBody}</p>
                      </div>
                      <Button onClick={publishAlert} className="w-full h-10 bg-status-medio hover:bg-status-medio/80 text-black font-bold mt-4">
                        <Send className="w-4 h-4 mr-2" /> PUBLICAR AHORA
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-30 space-y-4">
                  <ShieldAlert className="w-16 h-16" />
                  <p className="font-bold tracking-widest uppercase">Seleccione una incidencia para analizar</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Panel 3: Tactical Actions (3 columns) */}
          <Card className="lg:col-span-3 bg-card/40 border-white/10 flex flex-col h-full overflow-hidden">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <Zap className="w-5 h-5" /> TÁCTICO
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Protocolos Rápidos</h4>
                <Button variant="outline" className="w-full justify-start border-white/5 hover:border-primary/40 bg-white/5 h-12 text-xs">
                  <CheckCircle2 className="w-4 h-4 mr-3 text-emerald-500" /> Cerrar Incidencia
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/5 hover:border-primary/40 bg-white/5 h-12 text-xs">
                  <ShieldAlert className="w-4 h-4 mr-3 text-amber-500" /> Escalar a Policía
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/5 hover:border-primary/40 bg-white/5 h-12 text-xs">
                  <Users className="w-4 h-4 mr-3 text-status-medio" /> Notificar Facultad
                </Button>
              </div>

              <div className="pt-6 border-t border-white/5 space-y-4">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Estado del Sistema</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-[10px] text-muted-foreground block">Respondedores</span>
                    <span className="text-emerald-500 font-bold">12 ACTIVOS</span>
                  </div>
                  <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                    <span className="text-[10px] text-muted-foreground block">Cámaras</span>
                    <span className="text-emerald-500 font-bold">98% ONLINE</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </DashboardLayout>
  );
}
