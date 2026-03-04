import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Bell, Plus, LogIn, ArrowRight, Calendar, Users, Home, DoorOpen, BarChart2, User } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const rooms = useAppStore((state) => state.rooms);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden pb-20 max-w-md mx-auto relative">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 border-2 border-white dark:border-slate-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwgVcPsIaCQsZRv9Ov-RyA8fjB-m52dcOSnzz9zrwE_3oOCLcNbWK2lj0jupHK1ICdkvBmpPLtq7Iuc9iYF-ExLRRoWXsEvXyB2QeGWgJdJ-0InHx1SH6IztrMDsIQ6QAX_s1QwlNgqwEBPTmiFRuhNNaKjG-HtwTkNv_qeohWG7FqRRPYcMoOMCGtpjr-enKNwlKhdkU6eqtBhVPnBOLrvK55zdRt5OPucdeEratq9D1pWX6IeB8u40Ubs453cznUGnfi_xdeBZ8")' }}></div>
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></div>
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-tight">Good Morning,</h2>
              <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-tight">Ms. Sarah Smith</h1>
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400" aria-label="Notifications">
            <Bell className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="px-4 py-6 flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">Let's get started</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Create a new assessment room or join an existing one.</p>
        </section>

        <section className="grid grid-cols-1 gap-4">
          <button onClick={() => navigate('/room/create')} className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-primary p-5 shadow-lg shadow-primary/20 transition-transform active:scale-[0.98]">
            <div className="relative z-10 flex flex-col items-start gap-1">
              <span className="rounded-lg bg-white/20 p-2 text-white mb-2 group-hover:bg-white/30 transition-colors">
                <Plus className="w-6 h-6" />
              </span>
              <h3 className="text-lg font-bold text-white">Create New Room</h3>
              <p className="text-sm text-blue-100">Host a new quiz or exam</p>
            </div>
            <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
            <ArrowRight className="relative z-10 text-white opacity-60 group-hover:translate-x-1 transition-transform w-6 h-6" />
          </button>

          <button onClick={() => navigate('/room/join')} className="group flex w-full items-center justify-between rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a212e] p-5 transition-all hover:border-primary/50 active:scale-[0.98]">
            <div className="flex flex-col items-start gap-1">
              <span className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-900 dark:text-slate-100 mb-2">
                <LogIn className="w-6 h-6" />
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Join Room</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Enter a code to join</p>
            </div>
            <ArrowRight className="text-slate-400 group-hover:text-primary transition-colors w-6 h-6" />
          </button>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Rooms</h3>
            <a href="#" className="text-sm font-semibold text-primary hover:text-blue-600 dark:hover:text-blue-400">View All</a>
          </div>
          <div className="flex flex-col gap-3">
            {rooms.map((room) => (
              <div key={room.id} onClick={() => navigate(`/room/${room.id}/results`)} className={`flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1a212e] p-4 shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary/30 transition-colors ${room.status === 'finished' ? 'opacity-80' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${room.status === 'active' ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                      <DoorOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100">{room.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">ID: #{room.code}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${room.status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                    {room.status === 'active' ? 'Active' : 'Finished'}
                  </span>
                </div>
                <div className="h-px bg-slate-100 dark:bg-slate-800 w-full"></div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{room.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{room.participants} Students</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a212e] px-6 pb-6 pt-3 shadow-lg z-50 max-w-md mx-auto">
        <div className="flex justify-between items-end">
          <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-end gap-1 text-primary" aria-label="Home">
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium leading-none">Home</span>
          </button>
          <button className="flex flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="Rooms">
            <DoorOpen className="w-6 h-6" />
            <span className="text-[10px] font-medium leading-none">Rooms</span>
          </button>
          <div className="relative -top-5">
            <button onClick={() => navigate('/room/create')} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 active:scale-95 transition-transform" aria-label="Create Room">
              <Plus className="w-8 h-8" />
            </button>
          </div>
          <button className="flex flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="Reports">
            <BarChart2 className="w-6 h-6" />
            <span className="text-[10px] font-medium leading-none">Reports</span>
          </button>
          <button className="flex flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="Profile">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium leading-none">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
