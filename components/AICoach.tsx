
import React, { useState, useEffect } from 'react';
import { getCoachFeedback } from '../services/geminiService';
import { SprintData } from '../types';
import { Sparkles, MessageSquareQuote } from 'lucide-react';

interface AICoachProps {
  data: SprintData;
}

export const AICoach: React.FC<AICoachProps> = ({ data }) => {
  const [feedback, setFeedback] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchFeedback = async () => {
    setLoading(true);
    const result = await getCoachFeedback(data);
    setFeedback(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchFeedback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl mb-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={80} className="text-indigo-400" />
      </div>
      
      <div className="flex items-center gap-2 mb-4">
        <MessageSquareQuote className="text-indigo-400" />
        <h3 className="text-xl font-bold text-indigo-300">Coach AI Feedback</h3>
      </div>

      {loading ? (
        <div className="flex flex-col gap-2">
          <div className="h-4 bg-slate-800 animate-pulse rounded w-3/4"></div>
          <div className="h-4 bg-slate-800 animate-pulse rounded w-full"></div>
          <div className="h-4 bg-slate-800 animate-pulse rounded w-2/3"></div>
        </div>
      ) : (
        <div className="relative z-10">
          <p className="text-slate-300 italic leading-relaxed">
            "{feedback}"
          </p>
          <button 
            onClick={fetchFeedback}
            className="mt-4 text-xs font-bold text-indigo-400 uppercase tracking-widest hover:text-indigo-300 transition-colors"
          >
            Refresh Insights
          </button>
        </div>
      )}
    </div>
  );
};
