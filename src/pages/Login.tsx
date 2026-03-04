import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Mail, Lock, Eye, ArrowRight, GraduationCap } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState<'Login' | 'Sign Up'>('Login');
  const navigate = useNavigate();
  const setUser = useAppStore((state) => state.setUser);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ id: '1', name: 'Ms. Sarah Smith', role: 'teacher', email: 'teacher@school.edu' });
    navigate('/dashboard');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display flex flex-col min-h-screen text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      <div className="flex-1 flex flex-col w-full max-w-md mx-auto bg-white dark:bg-[#1a2130] min-h-screen sm:min-h-0 sm:my-8 sm:rounded-xl sm:shadow-lg overflow-hidden">
      <header className="flex items-center justify-between p-4 pb-2">
        <button className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Go back">
          <ArrowRight className="w-6 h-6 rotate-180" />
        </button>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">
          QuizMaster Pro
        </h2>
      </header>

      <div className="flex flex-col items-center justify-center pt-6 pb-6 px-4">
        <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
          <GraduationCap className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Welcome Back</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm text-center">Enter your details to access your assessments.</p>
      </div>

      <div className="flex px-6 py-2">
        <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm text-slate-500 dark:text-slate-400 has-[:checked]:text-primary dark:has-[:checked]:text-primary text-sm font-semibold transition-all duration-200">
            <span className="truncate">Login</span>
            <input type="radio" name="auth_mode" value="Login" className="invisible w-0" checked={mode === 'Login'} onChange={() => setMode('Login')} />
          </label>
          <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm text-slate-500 dark:text-slate-400 has-[:checked]:text-primary dark:has-[:checked]:text-primary text-sm font-semibold transition-all duration-200">
            <span className="truncate">Sign Up</span>
            <input type="radio" name="auth_mode" value="Sign Up" className="invisible w-0" checked={mode === 'Sign Up'} onChange={() => setMode('Sign Up')} />
          </label>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-4 flex-1">
        <label className="flex flex-col gap-2">
          <span className="text-slate-900 dark:text-slate-100 text-sm font-medium leading-normal">Email Address</span>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-5 h-5" />
            </div>
            <Input type="email" placeholder="student@school.edu" required className="pl-10" />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-slate-900 dark:text-slate-100 text-sm font-medium leading-normal">Password</span>
          <div className="relative flex w-full items-stretch rounded-xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 z-10">
              <Lock className="w-5 h-5" />
            </div>
            <Input type="password" placeholder="••••••••" required className="pl-10 pr-12" />
            <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 focus:outline-none" aria-label="Toggle password visibility">
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between mt-1">
          <label className="flex gap-x-2 items-center cursor-pointer group">
            <input type="checkbox" className="h-5 w-5 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-primary checked:bg-primary checked:border-primary focus:ring-offset-0 focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer" />
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">Remember me</span>
          </label>
          <a href="#" className="text-primary text-sm font-semibold hover:text-blue-700 hover:underline transition-colors">Forgot Password?</a>
        </div>

        <Button type="submit" className="mt-2 w-full gap-2">
          <span>{mode}</span>
          <ArrowRight className="w-5 h-5" />
        </Button>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
          <span className="flex-shrink-0 mx-4 text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-wider">Or continue with</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button type="button" variant="outline" className="gap-2">
            Google
          </Button>
          <Button type="button" variant="outline" className="gap-2">
            Microsoft
          </Button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Don't have an account? <a href="#" className="text-primary font-bold hover:underline" onClick={(e) => { e.preventDefault(); setMode('Sign Up'); }}>Create Account</a>
          </p>
        </div>
      </form>
      </div>
    </div>
  );
}
