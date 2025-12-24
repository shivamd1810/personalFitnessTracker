
import React, { useState, useEffect, useRef } from 'react';
import { SprintData, DayData, WorkoutLog } from './types';
import { getSprintDates, SPRINT_START } from './constants';
import { DailyVitals } from './components/DailyVitals';
import { WorkoutTracker } from './components/WorkoutTracker';
import { ProgressSummary } from './components/ProgressSummary';
import { AICoach } from './components/AICoach';
import { Calendar, LayoutDashboard, Settings2, Trophy, ArrowLeft, ArrowRight, Save } from 'lucide-react';

const STORAGE_KEY = '80kg_sprint_v1';

const App: React.FC = () => {
  const [data, setData] = useState<SprintData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    
    const sprintDates = getSprintDates();
    const initialDays: Record<string, DayData> = {};
    sprintDates.forEach(date => {
      initialDays[date] = {
        date,
        weight: 0,
        proteinGoalMet: false,
        workout: { type: null, logs: {} }
      };
    });
    return { days: initialDays };
  });

  const [activeTab, setActiveTab] = useState<'daily' | 'stats'>('daily');
  const [isSaving, setIsSaving] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date().toISOString().split('T')[0];
    const sprintDates = getSprintDates();
    return sprintDates.includes(today) ? today : SPRINT_START;
  });

  // Persist data and show saving indicator
  useEffect(() => {
    setIsSaving(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    const timer = setTimeout(() => setIsSaving(false), 800);
    return () => clearTimeout(timer);
  }, [data]);

  const updateDayData = (date: string, updates: Partial<DayData>) => {
    setData(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [date]: { ...prev.days[date], ...updates }
      }
    }));
  };

  const updateWorkout = (date: string, updates: Partial<WorkoutLog>) => {
    setData(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [date]: {
          ...prev.days[date],
          workout: { ...prev.days[date].workout, ...updates }
        }
      }
    }));
  };

  const resetSprint = () => {
    if (confirm("This will erase all your logged progress. Start clean?")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  const currentDayData = data.days[selectedDate];
  const sprintDates = getSprintDates();
  const dateIndex = sprintDates.indexOf(selectedDate);

  return (
    <div className="min-h-screen pb-32 text-slate-100 max-w-2xl mx-auto px-4 safe-area-inset-top">
      {/* Header */}
      <header className="py-8 text-center space-y-2 relative">
        <div className={`absolute top-8 right-0 transition-opacity duration-300 ${isSaving ? 'opacity-100' : 'opacity-20'}`}>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
            <Save size={12} className={isSaving ? 'animate-pulse' : ''} />
            <span>{isSaving ? 'Saving...' : 'Stored'}</span>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mb-2">
          <Trophy className="text-blue-500" size={32} />
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">80KG Foundation</h1>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">Holiday Sprint 2024/25</p>
          <div className="mt-2 h-1 w-24 bg-blue-500 rounded-full"></div>
        </div>
      </header>

      {/* Tab Nav */}
      <div className="flex bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl mb-8 border border-slate-800 shadow-2xl sticky top-4 z-50">
        <button 
          onClick={() => setActiveTab('daily')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
            activeTab === 'daily' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar size={18} />
          <span>Daily Logs</span>
        </button>
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
            activeTab === 'stats' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <LayoutDashboard size={18} />
          <span>Performance</span>
        </button>
      </div>

      {activeTab === 'daily' ? (
        <main className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Date Selector */}
          <div className="flex items-center justify-between gap-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-700">
             <button 
                disabled={dateIndex === 0}
                onClick={() => setSelectedDate(sprintDates[dateIndex - 1])}
                className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all"
             >
                <ArrowLeft size={20} />
             </button>
             
             <div className="text-center">
                <span className="block text-[10px] text-blue-500 font-black uppercase tracking-widest mb-1">
                   Sprint Day {dateIndex + 1} of {sprintDates.length}
                </span>
                <span className="text-xl font-black font-mono">
                  {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
             </div>

             <button 
                disabled={dateIndex === sprintDates.length - 1}
                onClick={() => setSelectedDate(sprintDates[dateIndex + 1])}
                className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all"
             >
                <ArrowRight size={20} />
             </button>
          </div>

          <DailyVitals 
            dayData={currentDayData} 
            onUpdate={(updates) => updateDayData(selectedDate, updates)} 
          />
          
          <WorkoutTracker 
            workout={currentDayData.workout} 
            onUpdate={(updates) => updateWorkout(selectedDate, updates)} 
          />
        </main>
      ) : (
        <main className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <AICoach data={data} />
          <ProgressSummary data={data} />
          
          <div className="flex flex-col items-center gap-4 pt-8 pb-12">
            <button 
              onClick={resetSprint}
              className="flex items-center gap-2 text-slate-600 hover:text-red-500 text-xs font-bold uppercase transition-colors"
            >
              <Settings2 size={14} />
              Reset All Progress
            </button>
            <p className="text-[9px] text-slate-700 uppercase tracking-widest text-center max-w-[200px]">
              Data is saved locally to this device and will persist when added to your home screen.
            </p>
          </div>
        </main>
      )}

      {/* Floating Quote */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pointer-events-none z-40">
        <div className="max-w-2xl mx-auto flex justify-center">
          <div className="bg-slate-900 border border-slate-800 px-6 py-3 rounded-full shadow-2xl pointer-events-auto backdrop-blur-sm">
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">
                Foundations are built in silence
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
