import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogIn, Hash } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function JoinRoom() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length === 6) {
      navigate('/exam/1');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display flex flex-col min-h-screen text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      <div className="flex-1 flex flex-col w-full max-w-md mx-auto bg-white dark:bg-[#1a2130] min-h-screen sm:min-h-0 sm:my-8 sm:rounded-xl sm:shadow-lg overflow-hidden">
      <header className="flex items-center justify-between p-4 pb-2">
        <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Go back">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">
          Join Room
        </h2>
      </header>

      <div className="flex flex-col items-center justify-center pt-10 pb-6 px-4">
        <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
          <LogIn className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Enter Room Code</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm text-center">Ask your teacher for the 6-digit room code.</p>
      </div>

      <form onSubmit={handleJoin} className="flex flex-col gap-6 px-6 py-4 flex-1">
        <label className="flex flex-col gap-2">
          <span className="text-slate-900 dark:text-slate-100 text-sm font-medium leading-normal">Room Code</span>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Hash className="w-5 h-5" />
            </div>
            <Input 
              type="text" 
              placeholder="e.g. 123456" 
              required 
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              className="pl-10 text-center tracking-[0.5em] text-2xl font-mono h-16" 
            />
          </div>
        </label>

        <Button type="submit" className="mt-4 w-full h-14 text-lg" disabled={code.length !== 6}>
          Join Assessment
        </Button>
      </form>
      </div>
    </div>
  );
}
