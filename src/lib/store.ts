import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Role = 'student' | 'educator' | 'emergency';
export type Severity = 'ALTO' | 'MEDIO' | 'BAJO';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  bloodType?: string;
}

export interface Ticket {
  id: string;
  userId: string;
  userName: string;
  title: string;
  description: string;
  severity: Severity;
  location?: string;
  status: 'pending' | 'resolved';
  createdAt: string;
  type: 'TICKET' | 'REPORTE';
}

export interface News {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface AppStore {
  currentUser: User | null;
  users: User[];
  tickets: Ticket[];
  news: News[];
  activeAlert: { title: string; body: string; severity: Severity } | null;
  filterSeverity: Severity | 'ALL';
  setCurrentUser: (user: User | null) => void;
  addTicket: (ticket: Ticket) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  addNews: (news: News) => void;
  setActiveAlert: (alert: { title: string; body: string; severity: Severity } | null) => void;
  setFilterSeverity: (severity: Severity | 'ALL') => void;
}

// Datos iniciales para que la plataforma no empiece vacía
const initialTickets: Ticket[] = [
  {
    id: 't1',
    userId: '3',
    userName: 'Carlos Estudiante',
    title: 'Puerta bloqueada',
    description: 'La salida de emergencia del Bloque A no abre.',
    severity: 'ALTO',
    location: 'Bloque A',
    status: 'pending',
    createdAt: new Date().toISOString(),
    type: 'TICKET',
  },
  {
    id: 't2',
    userId: '2',
    userName: 'Prof. Garcia',
    title: 'Amago de Incendio',
    description: 'Humo detectado en el laboratorio de química. Protocolo de evacuación parcial iniciado.',
    severity: 'ALTO',
    location: 'Laboratorio B-02',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    type: 'REPORTE',
  },
  {
    id: 't3',
    userId: '3',
    userName: 'Carlos Estudiante',
    title: 'Falla Aire Acondicionado',
    description: 'El sistema de climatización hace un ruido extraño y no enfría.',
    severity: 'MEDIO',
    location: 'Biblioteca - Piso 2',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    type: 'TICKET',
  },
  {
    id: 't4',
    userId: '2',
    userName: 'Prof. Garcia',
    title: 'Derrame de Químicos',
    description: 'Sustancia desconocida derramada en el pasillo central. Requiere limpieza especializada.',
    severity: 'MEDIO',
    location: 'Pasillo Central',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    type: 'REPORTE',
  },
  {
    id: 't5',
    userId: '3',
    userName: 'Carlos Estudiante',
    title: 'Luz Fundida',
    description: 'La luminaria 45 está apagada desde ayer.',
    severity: 'BAJO',
    location: 'Estacionamiento C',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    type: 'TICKET',
  },
  {
    id: 't6',
    userId: '2',
    userName: 'Prof. Garcia',
    title: 'Basura Acumulada',
    description: 'Exceso de residuos en la zona de picnic. Posible foco de plagas.',
    severity: 'BAJO',
    location: 'Área Verde Norte',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    type: 'REPORTE',
  }
];

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      currentUser: null,
      users: [
        { id: '1', name: 'Admin Central', email: 'admin@securitywatch.com', role: 'emergency' },
        { id: '2', name: 'Prof. Garcia', email: 'garcia@securitywatch.com', role: 'educator' },
        { id: '3', name: 'Carlos Estudiante', email: 'carlos@securitywatch.com', role: 'student', bloodType: 'O+' },
      ],
      tickets: initialTickets,
      news: [
        { id: 'n1', title: 'Mantenimiento Red', content: 'Habrá cortes de red este fin de semana.', createdAt: new Date().toISOString() }
      ],
      activeAlert: null,
      filterSeverity: 'ALL',
      setCurrentUser: (user) => set({ currentUser: user }),
      addTicket: (ticket) => set((state) => ({ tickets: [ticket, ...state.tickets] })),
      updateTicket: (id, updates) => set((state) => ({
        tickets: state.tickets.map((t) => t.id === id ? { ...t, ...updates } : t)
      })),
      addNews: (news) => set((state) => ({ news: [news, ...state.news] })),
      setActiveAlert: (alert) => set({ activeAlert: alert }),
      setFilterSeverity: (severity) => set({ filterSeverity: severity }),
    }),
    {
      name: 'security-watch-persistent-storage',
      storage: createJSONStorage(() => localStorage),
      // Solo persistimos lo que queremos que se mantenga tras recargar
      partialize: (state) => ({ 
        tickets: state.tickets, 
        news: state.news,
        currentUser: state.currentUser 
      }),
    }
  )
);
