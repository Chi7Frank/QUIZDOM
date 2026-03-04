import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  role: 'teacher' | 'student';
  email: string;
}

interface Room {
  id: string;
  name: string;
  code: string;
  status: 'active' | 'finished' | 'draft';
  participants: number;
  date: string;
}

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  rooms: Room[];
  addRoom: (room: Room) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  rooms: [
    { id: '1', name: 'Physics 101 - Midterm', code: '839201', status: 'active', participants: 28, date: 'Today, 10:00 AM' },
    { id: '2', name: 'History - World War II', code: '1120XC', status: 'finished', participants: 32, date: 'Yesterday' },
    { id: '3', name: 'Calculus Quiz', code: '9921ZZ', status: 'finished', participants: 25, date: 'Oct 24' },
  ],
  addRoom: (room) => set((state) => ({ rooms: [...state.rooms, room] })),
}));
