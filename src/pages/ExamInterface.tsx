import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Send, Timer, Flag, Edit3, ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';

export default function ExamInterface() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes
  const [selectedOption, setSelectedOption] = useState<string | null>('A');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synth = window.speechSynthesis;

  const questionText = "Which of the following literary devices is used primarily to create a rhythm in poetry?";
  const options = ['Alliteration', 'Metaphor', 'Simile', 'Hyperbole'];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return {
      h: h.toString().padStart(2, '0'),
      m: m.toString().padStart(2, '0'),
      s: s.toString().padStart(2, '0')
    };
  };

  const time = formatTime(timeLeft);

  const toggleSpeech = () => {
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
    } else {
      const textToSpeak = `Question 12. ${questionText}. Options are: A: ${options[0]}, B: ${options[1]}, C: ${options[2]}, D: ${options[3]}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onend = () => setIsSpeaking(false);
      synth.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (synth.speaking) {
        synth.cancel();
      }
    };
  }, [synth]);

  return (
    <div className="bg-[#f8f9fc] dark:bg-[#111621] font-display text-[#0e121b] dark:text-slate-100 antialiased overflow-x-hidden min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-[#1a202c] shadow-2xl overflow-hidden border-x border-gray-100 dark:border-gray-800">
        
        <header className="sticky top-0 z-50 flex flex-col bg-white dark:bg-[#1a202c] border-b border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex items-center justify-between p-4 pb-2">
            <div className="flex items-center gap-2">
              <button onClick={() => navigate(-1)} aria-label="Go back" className="text-[#4d6599] dark:text-slate-400 hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="text-[#0e121b] dark:text-white text-lg font-bold leading-tight tracking-tight">Exam in Progress</h2>
            </div>
            <button onClick={() => navigate('/dashboard')} aria-label="Submit Exam" className="flex items-center gap-1 text-primary text-sm font-bold bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors focus-visible:ring-2 focus-visible:ring-primary">
              <span>Submit</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center justify-between px-4 pb-3">
            <div className="flex items-center gap-2 text-sm font-medium text-[#4d6599] dark:text-slate-400">
              <Timer className="w-5 h-5" aria-hidden="true" />
              <span id="timer-label">Remaining Time:</span>
            </div>
            <div className="flex items-center gap-1" aria-live="polite" aria-atomic="true" aria-labelledby="timer-label">
              <div className="px-2 py-1 bg-[#e7ebf3] dark:bg-gray-800 rounded text-red-500 font-mono font-bold text-base">{time.h}</div>
              <span className="text-[#4d6599] dark:text-slate-500">:</span>
              <div className="px-2 py-1 bg-[#e7ebf3] dark:bg-gray-800 rounded text-red-500 font-mono font-bold text-base">{time.m}</div>
              <span className="text-[#4d6599] dark:text-slate-500">:</span>
              <div className="px-2 py-1 bg-[#e7ebf3] dark:bg-gray-800 rounded text-red-500 font-mono font-bold text-base">{time.s}</div>
            </div>
          </div>
          
          <div className="h-1 w-full bg-gray-200 dark:bg-gray-700" role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-primary transition-all duration-300 ease-out" style={{ width: '40%' }}></div>
          </div>
        </header>

        <main className="flex-1 flex flex-col p-4 gap-6 pb-32">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="text-[#4d6599] dark:text-slate-400 text-xs font-medium uppercase tracking-wider" aria-live="polite">Question 12 of 30</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true"></span>
                <p className="text-[#4d6599] dark:text-slate-500 text-xs font-normal">Auto-saved</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={toggleSpeech}
                className="p-2 text-[#4d6599] dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary" 
                aria-label={isSpeaking ? "Stop reading aloud" : "Read question aloud"}
                aria-pressed={isSpeaking}
              >
                {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <button className="p-2 text-[#4d6599] dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary" aria-label="Flag for review">
                <Flag className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-white dark:bg-[#252b36] shadow-md border border-gray-100 dark:border-gray-700">
            <div className="relative h-48 w-full bg-cover bg-center" role="img" aria-label="Open book with glasses on a wooden table" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_btp0NPVpTg9i9twIoEUNcJHvOzvDe1-mQerBo3Smgakr4_ypQQPf-mmghK0DaHKUMl2aB8_BwR-OcYKH2c31mWzO5D_owC1OTjFwDq125Jaib2vAIQ8G_gQ4cXYLML-TuzK4HgjkaTeus3W_zUtYmKIV8c2zZD2PeYQk1IsCzIqgPe6171m-1Zwx_BWEIXpuFVX2kAVZT6xWwz-HasYeKJlTAx1QyWwcpbpbKwD4e6R6upladhBKE9S2Na8Xxg1FDFSw1uK9fWM")' }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-2 py-1 mb-2 text-xs font-semibold text-white bg-primary/80 rounded backdrop-blur-sm">Poetry Analysis</span>
                <h3 className="text-white text-lg font-bold leading-snug drop-shadow-sm" id="question-text">{questionText}</h3>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-3" role="radiogroup" aria-labelledby="question-text">
              {options.map((option, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedOption === letter;
                return (
                  <label key={letter} className={`group relative flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-all hover:bg-primary/5 active:scale-[0.99] ${isSelected ? 'border-primary bg-primary/5 dark:bg-primary/20' : 'border-gray-200 dark:border-gray-600'}`}>
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="question_12" 
                        value={letter}
                        checked={isSelected}
                        onChange={() => setSelectedOption(letter)}
                        className="peer h-5 w-5 appearance-none rounded-full border-2 border-gray-300 dark:border-gray-500 checked:border-primary checked:bg-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" 
                        aria-label={`Option ${letter}: ${option}`}
                      />
                      <div className={`pointer-events-none absolute h-2 w-2 rounded-full bg-white transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'}`}></div>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#0e121b] dark:text-white text-sm">{option}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#e7ebf3] dark:bg-gray-800/50 p-4 border border-transparent focus-within:border-primary/50 focus-within:bg-white dark:focus-within:bg-gray-800 transition-all">
            <div className="flex items-center gap-2 mb-2 text-[#4d6599] dark:text-slate-400">
              <Edit3 className="w-5 h-5" aria-hidden="true" />
              <label htmlFor="scratchpad" className="text-xs font-semibold uppercase tracking-wider">Scratchpad</label>
            </div>
            <textarea id="scratchpad" className="w-full bg-transparent border-none p-0 text-sm text-[#0e121b] dark:text-slate-200 placeholder:text-[#4d6599]/50 focus:ring-0 resize-none h-16 outline-none" placeholder="Type any rough notes here..." aria-label="Scratchpad for notes"></textarea>
          </div>
        </main>

        <footer className="fixed bottom-0 left-0 right-0 sm:absolute z-50 bg-white dark:bg-[#1a202c] border-t border-gray-100 dark:border-gray-800 p-4 pb-8">
          <div className="flex items-center justify-between gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 text-[#0e121b] dark:text-slate-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus-visible:ring-2 focus-visible:ring-primary" aria-label="Previous Question">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Previous
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-white font-medium shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary" aria-label="Next Question">
              Next
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          
          <div className="flex justify-center gap-1.5 mt-6 overflow-x-auto pb-1 max-w-full no-scrollbar px-4" role="navigation" aria-label="Question navigation">
            <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" aria-label="Question 1, answered"></div>
            <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" aria-label="Question 2, answered"></div>
            <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" aria-label="Question 3, answered"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700 shrink-0" aria-label="Question 4, skipped"></div>
            <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" aria-label="Question 5, answered"></div>
            <div className="w-2.5 h-2.5 rounded-full border-2 border-primary bg-white dark:bg-[#1a202c] shrink-0" aria-label="Question 6, current" aria-current="step"></div>
            <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" aria-label="Question 7, unvisited"></div>
            <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" aria-label="Question 8, unvisited"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" aria-label="Question 9, flagged"></div>
            <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" aria-label="Question 10, unvisited"></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
