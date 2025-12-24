
import React from 'react';
import { DayData } from '../types';
import { Scale, Beef } from 'lucide-react';

interface DailyVitalsProps {
  dayData: DayData;
  onUpdate: (data: Partial<DayData>) => void;
}

export const DailyVitals: React.FC<DailyVitalsProps> = ({ dayData, onUpdate }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all shadow-lg flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2 text-slate-400">
          <Scale size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">Current Weight</span>
        </div>
        <div className="flex items-baseline gap-2">
          <input
            type="number"
            step="0.1"
            value={dayData.weight || ''}
            onChange={(e) => onUpdate({ weight: parseFloat(e.target.value) || 0 })}
            className="bg-transparent text-4xl font-black text-center text-white w-24 focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-lg"
            placeholder="0.0"
          />
          <span className="text-blue-500 font-bold">KG</span>
        </div>
      </div>

      <div 
        onClick={() => onUpdate({ proteinGoalMet: !dayData.proteinGoalMet })}
        className={`p-5 rounded-2xl border transition-all shadow-lg flex flex-col items-center cursor-pointer select-none ${
          dayData.proteinGoalMet 
            ? 'bg-blue-600/20 border-blue-500 shadow-blue-500/10' 
            : 'bg-slate-800/50 border-slate-700 hover:border-blue-500/50'
        }`}
      >
        <div className={`flex items-center gap-2 mb-2 ${dayData.proteinGoalMet ? 'text-blue-400' : 'text-slate-400'}`}>
          <Beef size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">150g Protein Goal</span>
        </div>
        <div className="flex items-center justify-center h-10">
           {dayData.proteinGoalMet ? (
             <span className="text-2xl font-black text-blue-400 animate-bounce">CRUSHED IT</span>
           ) : (
             <span className="text-2xl font-black text-slate-600 italic">PENDING...</span>
           )}
        </div>
      </div>
    </div>
  );
};
