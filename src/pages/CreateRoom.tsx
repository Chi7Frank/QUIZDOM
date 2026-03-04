import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Users, UserCheck, Calendar, ChevronRight, Info } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Button } from '@/components/ui/Button';

export default function CreateRoom() {
  const navigate = useNavigate();
  const [unlimited, setUnlimited] = useState(true);
  const [takeAttendance, setTakeAttendance] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex justify-center">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col bg-background-light dark:bg-background-dark overflow-x-hidden shadow-xl sm:my-8 sm:rounded-xl sm:h-auto sm:border sm:border-slate-200 dark:sm:border-slate-800">
        <div className="sticky top-0 z-10 flex items-center bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 justify-between border-b border-slate-200/50 dark:border-slate-800/50">
          <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors" aria-label="Go back">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Create Room</h2>
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-2 py-6 px-4">
          <div className="flex flex-row items-center gap-3">
            <div className="h-2.5 w-8 rounded-full bg-primary shadow-sm shadow-primary/30"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Step 1 of 3</p>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-32">
          <h3 className="text-slate-900 dark:text-slate-100 tracking-tight text-2xl font-bold leading-tight text-left pb-6">Basic Settings</h3>
          
          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="room-name" className="text-slate-900 dark:text-slate-100 text-sm font-semibold">Room Name</label>
              <Input id="room-name" placeholder="e.g., Biology 101 Quiz" defaultValue="Advanced Mathematics Final" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-slate-900 dark:text-slate-100 text-sm font-semibold">Room Code</label>
              <div className="relative flex items-center">
                <div className="flex-1 flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 h-14 px-4 shadow-sm">
                  <span className="text-2xl font-mono font-bold tracking-widest text-slate-800 dark:text-slate-200">839 201</span>
                  <button type="button" className="group flex items-center justify-center p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Generate new code">
                    <RefreshCw className="w-5 h-5 text-slate-500 group-hover:text-primary transition-colors" />
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Share this code with your students to join.</p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4 shadow-sm">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Unlimited Participants</p>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs pl-[28px]">Allow any number of students to join</p>
                </div>
                <Switch checked={unlimited} onCheckedChange={setUnlimited} />
              </div>
              
              {!unlimited && (
                <div className="flex flex-col gap-2 p-4 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm transition-all">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Max Participants</label>
                  <Input type="number" placeholder="Enter number of students" />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4 shadow-sm">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-primary" />
                    <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Take Attendance</p>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs pl-[28px]">Collect student details before starting</p>
                </div>
                <Switch checked={takeAttendance} onCheckedChange={setTakeAttendance} />
              </div>
              
              {takeAttendance && (
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-primary/10 border border-blue-100 dark:border-primary/20 rounded-xl transition-all">
                  <Info className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-xs font-medium text-primary leading-relaxed">
                    Student Registration Form will be customized in the next step.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <h4 className="text-slate-900 dark:text-slate-100 text-sm font-bold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Schedule
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Starts</label>
                  <Input type="datetime-local" defaultValue="2023-10-24T09:00" className="text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">Ends</label>
                  <Input type="datetime-local" defaultValue="2023-10-24T11:00" className="text-sm" />
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="fixed bottom-0 left-0 right-0 sm:absolute bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 p-5 sm:rounded-b-xl z-20">
          <Button onClick={() => navigate('/room/create/form')} className="w-full h-14 rounded-2xl text-lg gap-3">
            Next Step
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
