import { create } from 'zustand';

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

export const useStore = create<AppStore>((set) => ({
  currentUser: null,
  users: [
    { id: '1', name: 'Admin Central', email: 'admin@securitywatch.com', role: 'emergency' },
    { id: '2', name: 'Prof. Garcia', email: 'garcia@securitywatch.com', role: 'educator' },
    { id: '3', name: 'Carlos Estudiante', email: 'carlos@securitywatch.com', role: 'student', bloodType: 'O+' },
  ],
  tickets: [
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
    }
  ],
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
}));
