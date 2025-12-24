
import React from 'react';
import { WorkoutLog, WorkoutType, ExerciseLog } from '../types';
import { WORKOUT_DEFS } from '../constants';
import { Plus, Trash2, Dumbbell } from 'lucide-react';

interface WorkoutTrackerProps {
  workout: WorkoutLog;
  onUpdate: (data: Partial<WorkoutLog>) => void;
}

export const WorkoutTracker: React.FC<WorkoutTrackerProps> = ({ workout, onUpdate }) => {
  const selectedWorkout = workout.type ? WORKOUT_DEFS[workout.type] : null;

  const updateExerciseLog = (exerciseName: string, index: number, field: keyof ExerciseLog, value: number) => {
    const currentLogs = { ...workout.logs };
    if (!currentLogs[exerciseName]) currentLogs[exerciseName] = [];
    
    currentLogs[exerciseName][index] = {
      ...currentLogs[exerciseName][index],
      [field]: value
    };
    
    onUpdate({ logs: currentLogs });
  };

  const addSet = (exerciseName: string) => {
    const currentLogs = { ...workout.logs };
    if (!currentLogs[exerciseName]) currentLogs[exerciseName] = [];
    currentLogs[exerciseName].push({ kg: 0, reps: 0 });
    onUpdate({ logs: currentLogs });
  };

  const removeSet = (exerciseName: string, index: number) => {
    const currentLogs = { ...workout.logs };
    currentLogs[exerciseName] = currentLogs[exerciseName].filter((_, i) => i !== index);
    onUpdate({ logs: currentLogs });
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => onUpdate({ type: 'A' })}
          className={`flex-1 py-4 rounded-xl border-2 font-bold transition-all ${
            workout.type === 'A' 
            ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/50' 
            : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
          }`}
        >
          Workout A: Legs/Back
        </button>
        <button
          onClick={() => onUpdate({ type: 'B' })}
          className={`flex-1 py-4 rounded-xl border-2 font-bold transition-all ${
            workout.type === 'B' 
            ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/50' 
            : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
          }`}
        >
          Workout B: Push/Shoulders
        </button>
      </div>

      {selectedWorkout && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Dumbbell className="text-blue-500" />
            <h3 className="text-lg font-bold text-white uppercase tracking-tighter">
              Routine: {selectedWorkout.name}
            </h3>
          </div>

          {selectedWorkout.exercises.map((ex) => (
            <div key={ex.name} className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-4 overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-bold text-blue-300">{ex.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">{ex.target}</p>
                </div>
                <button 
                  onClick={() => addSet(ex.name)}
                  className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded-full font-bold transition-colors"
                >
                  <Plus size={14} /> Add Set
                </button>
              </div>

              <div className="space-y-2">
                {(workout.logs[ex.name] || []).map((set, idx) => (
                  <div key={idx} className="flex gap-3 items-center group animate-in slide-in-from-left-2">
                    <span className="text-slate-600 text-[10px] font-mono w-4">#{idx + 1}</span>
                    <div className="flex-1">
                       <div className="relative">
                          <input
                            type="number"
                            placeholder="KG"
                            value={set.kg || ''}
                            onChange={(e) => updateExerciseLog(ex.name, idx, 'kg', parseFloat(e.target.value) || 0)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-3 text-white text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                          />
                          <span className="absolute right-3 top-2 text-[10px] text-slate-600 font-bold">KG</span>
                       </div>
                    </div>
                    <div className="flex-1">
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="REPS"
                          value={set.reps || ''}
                          onChange={(e) => updateExerciseLog(ex.name, idx, 'reps', parseInt(e.target.value) || 0)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-3 text-white text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                        <span className="absolute right-3 top-2 text-[10px] text-slate-600 font-bold">REPS</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeSet(ex.name, idx)}
                      className="text-slate-600 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}

                {(!workout.logs[ex.name] || workout.logs[ex.name].length === 0) && (
                   <div className="text-center py-4 border border-dashed border-slate-700 rounded-xl">
                      <p className="text-xs text-slate-600">No sets logged for this exercise</p>
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
