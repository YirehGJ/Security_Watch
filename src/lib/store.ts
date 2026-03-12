import { create } from 'zustand';

export type Role = 'student' | 'educator' | 'emergency';
export type Severity = 'ALTO' | 'MEDIO' | 'BAJO';
export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  bloodType?: BloodType;
  contact?: string;
}

export interface Ticket {
  id: string;
  userId: string;
  userName: string;
  title: string;
  description: string;
  type: 'educational' | 'emergency';
  severity: Severity;
  location?: string;
  status: 'pending' | 'resolved' | 'archived';
  createdAt: string;
}

export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

export interface Alert {
  id: string;
  title: string;
  body: string;
  severity: Severity;
  target: string;
  createdAt: string;
}

interface AppStore {
  currentUser: User | null;
  users: User[];
  tickets: Ticket[];
  news: News[];
  alerts: Alert[];
  setCurrentUser: (user: User | null) => void;
  addTicket: (ticket: Ticket) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  addNews: (news: News) => void;
  addAlert: (alert: Alert) => void;
}

export const useStore = create<AppStore>((set) => ({
  currentUser: null,
  users: [
    { id: '1', name: 'Admin', email: 'admin@sentinel.edu', role: 'emergency' },
    { id: '2', name: 'Dr. Smith', email: 'smith@sentinel.edu', role: 'educator' },
    { id: '3', name: 'Jane Doe', email: 'jane@sentinel.edu', role: 'student', bloodType: 'O+' },
  ],
  tickets: [
    {
      id: 't1',
      userId: '3',
      userName: 'Jane Doe',
      title: 'Actividad Sospechosa',
      description: 'Se encontró una puerta sin llave en el edificio de laboratorios fuera de horario.',
      type: 'emergency',
      severity: 'MEDIO',
      location: 'Bloque de Ciencias B',
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
  ],
  news: [
    { id: 'n1', title: 'Nueva Ala de Ciencias', content: 'Acompáñanos en la inauguración de nuestras nuevas instalaciones el próximo lunes.', date: '2024-05-20', author: 'Dr. Smith' }
  ],
  alerts: [
    { id: 'a1', title: 'Incendio en Laboratorio', body: 'Evacuen inmediatamente el Bloque C.', severity: 'ALTO', target: 'Todo el Campus', createdAt: new Date().toISOString() }
  ],
  setCurrentUser: (user) => set({ currentUser: user }),
  addTicket: (ticket) => set((state) => ({ tickets: [ticket, ...state.tickets] })),
  updateTicket: (id, updates) => set((state) => ({
    tickets: state.tickets.map((t) => t.id === id ? { ...t, ...updates } : t)
  })),
  addNews: (news) => set((state) => ({ news: [news, ...state.news] })),
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts] })),
}));
