
import React from 'react';
import { SprintData } from '../types';
import { getSprintDates } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface ProgressSummaryProps {
  data: SprintData;
}

export const ProgressSummary: React.FC<ProgressSummaryProps> = ({ data }) => {
  const dates = getSprintDates();
  
  const chartData = dates.map(date => {
    const day = data.days[date];
    return {
      name: date.split('-').slice(1).join('/'),
      weight: day?.weight || null,
      protein: day?.proteinGoalMet ? 1 : 0,
      fullDate: date
    };
  });

  const weightData = chartData.filter(d => d.weight !== null);
  const proteinStreak = chartData.filter(d => d.protein === 1).length;

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-6 flex justify-between items-center">
          <span>Weight Trajectory</span>
          <span className="text-[10px] bg-blue-600 px-2 py-0.5 rounded text-white font-mono uppercase">Sprint Only</span>
        </h3>
        <div className="h-64 w-full">
          {weightData.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  domain={['dataMin - 1', 'dataMax + 1']}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={{ fill: '#3b82f6', r: 4 }} 
                  activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-600 italic text-sm">
              Log weight for at least 2 days to see trend
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-2">Protein Consistency</h3>
        <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest font-mono">
          {proteinStreak} / {dates.length} Days Smashed
        </p>
        <div className="grid grid-cols-5 gap-2">
          {chartData.map((d, i) => (
            <div 
              key={i} 
              className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all ${
                d.protein === 1 
                ? 'bg-blue-600 border-blue-400 scale-105' 
                : 'bg-slate-900/50 border-slate-800'
              }`}
            >
               <span className={`text-[10px] font-bold ${d.protein === 1 ? 'text-white' : 'text-slate-700'}`}>
                 D{i+1}
               </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
