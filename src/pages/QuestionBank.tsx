import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckSquare, ToggleLeft, Type, FileText, Copy, Trash2, Image as ImageIcon, PlusCircle, Plus, Home, Edit3, ClipboardList, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function QuestionBank() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col bg-background-light dark:bg-background-dark overflow-x-hidden shadow-xl sm:my-8 sm:rounded-xl sm:h-auto sm:border sm:border-slate-200 dark:sm:border-slate-800">
        <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
          <div className="flex items-center p-4 justify-between w-full">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate(-1)} className="text-primary cursor-pointer hover:bg-primary/10 p-2 rounded-full transition-colors" aria-label="Go back">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-lg font-bold leading-tight">Add Questions</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Assessment: Unit 3 Biology</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-primary text-sm font-bold">0 questions added</span>
              <div className="w-16 h-1.5 bg-primary/10 rounded-full mt-1">
                <div className="w-0 h-full bg-primary rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar w-full">
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-4 text-sm font-medium">
              <CheckSquare className="w-4 h-4" />
              Multiple Choice
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/10 text-primary px-4 text-sm font-medium border border-primary/20">
              <ToggleLeft className="w-4 h-4" />
              True/False
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/10 text-primary px-4 text-sm font-medium border border-primary/20">
              <Type className="w-4 h-4" />
              Short Answer
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/10 text-primary px-4 text-sm font-medium border border-primary/20">
              <FileText className="w-4 h-4" />
              Essay
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 w-full space-y-6 pb-32">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-primary/5">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Question 1</span>
              <div className="flex gap-2">
                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" aria-label="Duplicate question">
                  <Copy className="w-5 h-5" />
                </button>
                <button className="text-slate-400 hover:text-red-500 transition-colors" aria-label="Delete question">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Question Text</label>
                <textarea className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm focus:ring-primary focus:border-primary transition-all min-h-[100px] text-slate-900 dark:text-slate-100" placeholder="e.g. Which organelle is known as the powerhouse of the cell?"></textarea>
                <button className="absolute bottom-3 right-3 p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors" aria-label="Add image">
                  <ImageIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Points</label>
                  <div className="flex items-center gap-2">
                    <Input type="number" defaultValue="1" className="w-20 h-10" />
                    <span className="text-xs text-slate-500">pts</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Options</label>
                
                <div className="flex items-center gap-3 group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="correct" defaultChecked className="w-5 h-5 text-primary border-slate-300 focus:ring-primary cursor-pointer" />
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800 p-1 pr-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <span className="pl-2 font-bold text-primary text-xs">A</span>
                    <input type="text" placeholder="Mitochondria" className="bg-transparent border-none focus:ring-0 text-sm w-full py-2 text-slate-900 dark:text-slate-100 outline-none" />
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="correct" className="w-5 h-5 text-primary border-slate-300 focus:ring-primary cursor-pointer" />
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800 p-1 pr-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <span className="pl-2 font-bold text-slate-400 text-xs">B</span>
                    <input type="text" placeholder="Nucleus" className="bg-transparent border-none focus:ring-0 text-sm w-full py-2 text-slate-900 dark:text-slate-100 outline-none" />
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="correct" className="w-5 h-5 text-primary border-slate-300 focus:ring-primary cursor-pointer" />
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800 p-1 pr-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <span className="pl-2 font-bold text-slate-400 text-xs">C</span>
                    <input type="text" placeholder="Ribosome" className="bg-transparent border-none focus:ring-0 text-sm w-full py-2 text-slate-900 dark:text-slate-100 outline-none" />
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="correct" className="w-5 h-5 text-primary border-slate-300 focus:ring-primary cursor-pointer" />
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800 p-1 pr-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <span className="pl-2 font-bold text-slate-400 text-xs">D</span>
                    <input type="text" placeholder="Chloroplast" className="bg-transparent border-none focus:ring-0 text-sm w-full py-2 text-slate-900 dark:text-slate-100 outline-none" />
                  </div>
                </div>
              </div>

              <button className="w-full mt-4 py-2 border-2 border-dashed border-primary/20 rounded-lg text-primary text-sm font-medium hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
                <PlusCircle className="w-5 h-5" />
                Add Option
              </button>
            </div>
          </div>
        </main>

        <div className="fixed bottom-24 right-6 sm:absolute sm:bottom-24 sm:right-6">
          <button className="w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center active:scale-95 transition-transform hover:bg-blue-700" aria-label="Add new question">
            <Plus className="w-8 h-8" />
          </button>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 sm:absolute bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-8 z-50">
          <div className="flex justify-between items-center w-full">
            <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" aria-label="Home">
              <Home className="w-6 h-6" />
              <span className="text-[10px] font-medium">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-primary" aria-label="Library">
              <Edit3 className="w-6 h-6" />
              <span className="text-[10px] font-medium">Library</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" aria-label="Results">
              <ClipboardList className="w-6 h-6" />
              <span className="text-[10px] font-medium">Results</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" aria-label="Profile">
              <User className="w-6 h-6" />
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
