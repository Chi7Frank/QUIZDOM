import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, TrendingUp, PieChart, Search, Filter, Download, Home, FileText, BarChart2, User } from 'lucide-react';

export default function Results() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col antialiased">
      <header className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-4 h-16 max-w-md mx-auto w-full">
          <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Go back">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-center flex-1 truncate px-2">Math 101 Midterm</h1>
          <button className="text-primary font-semibold text-sm px-2 py-1 rounded hover:bg-primary/10 transition-colors">Help</button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto flex flex-col pb-24">
        <section className="p-4 grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Avg. Score</span>
              <BarChart2 className="w-5 h-5 text-primary" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
              <span className="text-3xl font-bold tracking-tight">82%</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 px-1.5 py-0.5 rounded-full flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />5%
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Completion</span>
              <PieChart className="w-5 h-5 text-primary" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
              <span className="text-3xl font-bold tracking-tight">95%</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 px-1.5 py-0.5 rounded-full flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />2%
              </span>
            </div>
          </div>
        </section>

        <section className="px-4 pb-2 space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input type="text" className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all text-base outline-none" placeholder="Search student name..." />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium shadow-sm shadow-primary/30">
              All Students
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              Completed
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              In Progress
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              Missed
            </button>
          </div>
        </section>

        <div className="px-4 py-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Students (24)</h3>
          <button className="text-primary text-sm font-medium flex items-center gap-1 hover:text-primary/80">
            <Filter className="w-4 h-4" /> Sort
          </button>
        </div>

        <div className="flex flex-col px-4 gap-3">
          {[
            { name: 'Sarah Johnson', status: 'Submitted 2h ago', score: '92%', tag: 'Passed', tagColor: 'green', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC38rhgOiewEoQqLdzJbC_P6b6WUiBeSOnfmJkViPyKPXHxw69-0_L3lN35SKYUY1F3XnIh5nChj1fo6KRDB0qsRkfC0SaoyUsta7SBHbnF8ewt1cqPM0tiDzf-SWK0QG6WVzsgFV6ku-KqpgzfidvDhFHTNojkBMq-WZvKVxeBCucw0qbsNyAxt6F_emsO3ULokI5gRb25qxtfdDEPUTHVMp2E3SOV_IGUrf4u3aleFoKXUThOXStkAo3J1l70jrrVkYqxWt7mJEQ' },
            { name: 'Michael Kim', status: 'In Progress • 45m left', score: '--', tag: 'Active', tagColor: 'blue', initials: 'MK' },
            { name: 'David Chen', status: 'Submitted yesterday', score: '78%', tag: 'Passed', tagColor: 'green', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBor0IZi5O1A3QLt80tsQEQw_IGiQvIIl4v4UQHLp9D_YKSGLD73o0DPmm5gn5hLpOWyn_oYS48juZxMcs_1ljbIYBy-G4VDdtTOLlx1xNZ75M0XtNsp7fF3lD4UbJh4IJ0ONbHMqDdBJBImOk1kJBb30hHobuTsyyTeiT4AzKIFXByM01EcLn4GYMzgx4LMc6ADEVQp86m120mxSWkGxlOyK8L18XABzFw20Y4sG0i1GWVyyf7aWPLNM6ew0mm7kNPPfOFE-s8inQ' },
            { name: 'Emily Adams', status: 'Submitted 3h ago', score: '45%', tag: 'Failed', tagColor: 'red', initials: 'EA' },
            { name: 'James Wilson', status: 'Submitted 1d ago', score: '88%', tag: 'Passed', tagColor: 'green', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-LbZFRKDCWBvMUnqppcAyV-tvA1dIbxq_4mSS3jEAobTED--2WT1WcrKNnTxsVBRSrmGaNf09mQYkjp-1grNB7cJNggdGtdhdQCEDnbRcnkmts8PTMit1Id5LUyi1YusH00KPKzLrjndQ0hx5vPpyFiVVmAvJbdggR1xThy3a3An1I6HTeoaSc0rm_m5L1XsUr8BGORkEJUi9Y8Dw7KVgGr2Mg98YQ_WWPlXTi1CeWXVKEEQcplNCVUo6FrHmHjSVxfyTH97toKg' }
          ].map((student, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-between group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3">
                {student.img ? (
                  <img src={student.img} alt={`Portrait of ${student.name}`} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-600" />
                ) : (
                  <div className={`w-10 h-10 rounded-full bg-${student.tagColor}-100 dark:bg-${student.tagColor}-900/30 flex items-center justify-center text-${student.tagColor}-600 dark:text-${student.tagColor}-400 font-bold border border-${student.tagColor}-200 dark:border-${student.tagColor}-800`}>
                    {student.initials}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{student.status}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${student.score === '--' ? 'text-slate-400 dark:text-slate-500' : student.tagColor === 'red' ? 'text-red-500 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'}`}>{student.score}</p>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-${student.tagColor}-100 text-${student.tagColor}-800 dark:bg-${student.tagColor}-900/40 dark:text-${student.tagColor}-300`}>
                  {student.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 mt-6 mb-4">
          <button className="w-full flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-3.5 px-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all active:scale-[0.98]">
            <Download className="w-5 h-5" />
            Export Full Report
          </button>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-safe z-50">
        <div className="flex justify-around items-center h-16 max-w-md mx-auto">
          <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1" aria-label="Home">
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1" aria-label="Exams">
            <FileText className="w-6 h-6" />
            <span className="text-[10px] font-medium">Exams</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-primary gap-1" aria-label="Results">
            <BarChart2 className="w-6 h-6" />
            <span className="text-[10px] font-medium">Results</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1" aria-label="Profile">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
