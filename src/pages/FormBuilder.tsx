import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, GripVertical, PlusCircle, Type, Hash, ChevronDownCircle, AtSign } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';

export default function FormBuilder() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex justify-center">
      <div className="relative flex h-full min-h-screen w-full max-w-[430px] flex-col bg-background-light dark:bg-background-dark overflow-hidden shadow-2xl sm:my-8 sm:rounded-xl sm:h-auto sm:border sm:border-slate-200 dark:sm:border-slate-800">
        <header className="sticky top-0 z-10 flex items-center bg-background-light/80 backdrop-blur-md dark:bg-background-dark/80 p-4 border-b border-slate-200 dark:border-slate-800 justify-between">
          <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors" aria-label="Go back">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Form Builder</h2>
        </header>

        <div className="flex-1 overflow-y-auto pb-24">
          <div className="flex w-full flex-row items-center justify-center gap-3 py-6">
            <div className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            <div className="h-2.5 w-6 rounded-full bg-primary"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          </div>

          <div className="px-5">
            <h3 className="text-slate-900 dark:text-slate-100 tracking-tight text-2xl font-bold leading-tight">Registration Form</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal mt-1">Step 2: Customize the fields for your attendance sheet.</p>
          </div>

          <div className="mt-8 px-5 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center gap-4">
              <div className="text-slate-400 dark:text-slate-600 cursor-grab">
                <GripVertical className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">Required Field</p>
                <p className="text-slate-900 dark:text-slate-100 font-medium">Full Name</p>
                <p className="text-slate-500 text-xs mt-1">Text Field</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Switch checked disabled />
                <span className="text-[10px] text-slate-400 font-medium uppercase">Locked</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center gap-4">
              <div className="text-slate-400 dark:text-slate-600 cursor-grab">
                <GripVertical className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">Required Field</p>
                <p className="text-slate-900 dark:text-slate-100 font-medium">Email Address</p>
                <p className="text-slate-500 text-xs mt-1">Email Field</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Switch checked disabled />
                <span className="text-[10px] text-slate-400 font-medium uppercase">Locked</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center justify-center gap-3">
              <p className="text-slate-400 text-sm">Add custom fields for your students</p>
              <button className="bg-primary/10 text-primary px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors">
                <PlusCircle className="w-5 h-5" />
                Add Field
              </button>
            </div>

            <div className="mt-6">
              <h4 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest px-1 mb-3">Field Selection</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded text-primary">
                    <Type className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium dark:text-slate-200">Short Text</span>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
                  <div className="bg-green-50 dark:bg-green-900/30 p-2 rounded text-green-600">
                    <Hash className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium dark:text-slate-200">Number</span>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
                  <div className="bg-purple-50 dark:bg-purple-900/30 p-2 rounded text-purple-600">
                    <ChevronDownCircle className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium dark:text-slate-200">Dropdown</span>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
                  <div className="bg-orange-50 dark:bg-orange-900/30 p-2 rounded text-orange-600">
                    <AtSign className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium dark:text-slate-200">Email</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 w-full max-w-[430px] bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 p-5 z-20">
          <Button onClick={() => navigate('/room/create/questions')} className="w-full h-14 rounded-2xl text-lg">
            Next: Review Form
          </Button>
        </div>
      </div>
    </div>
  );
}
