import React, { useState, useEffect } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  Lightbulb, 
  TrendingDown, 
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';
import api from '../services/api';

const AIInsights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const generateInsights = async () => {
    setLoading(true);
    try {
      const response = await api.post('/ai-insights/');
      setInsights(response.data.insights);
      setHasGenerated(true);
    } catch (err) {
      console.error('Failed to generate insights', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header Section */}
      <div className="glass p-10 rounded-[3rem] border border-indigo-100 dark:border-indigo-900/30 overflow-hidden relative shadow-2xl shadow-indigo-500/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-200/30 dark:bg-indigo-900/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            <span>AI Spending Advisor</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leadng-tight">Smart Insights <br/>& Savings Analysis</h1>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl text-lg font-medium">
            Our AI engine analyzes your behavior to help you uncover hidden costs and maximize every rupee.
          </p>
          <button
            onClick={generateInsights}
            disabled={loading}
            className="mt-8 inline-flex items-center space-x-3 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 dark:shadow-none transition-all active:scale-95 disabled:opacity-70 group"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={22} />
            ) : (
              <>
                <RefreshCw size={22} className="group-hover:rotate-180 transition-transform duration-700" />
                <span>{hasGenerated ? 'Recalculate Analysis' : 'Analyze My Spending'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Insights Content */}
      {!hasGenerated && !loading ? (
        <div className="text-center py-24 glass rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center">
          <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 text-gray-300">
             <BrainCircuit size={40} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-bold text-lg">Ready to optimize. Hit the button to begin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="h-44 glass rounded-[2.5rem] animate-pulse"></div>
            ))
          ) : (
            insights.map((insight, idx) => (
              <div 
                key={idx} 
                className="glass p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800/50 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500 group flex flex-col"
              >
                <div className={`p-4 rounded-2xl shrink-0 w-fit mb-6 ${
                  idx % 3 === 0 ? 'bg-indigo-50 text-indigo-600' :
                  idx % 3 === 1 ? 'bg-purple-50 text-purple-600' :
                  'bg-amber-50 text-amber-600'
                }`}>
                  {idx % 3 === 0 ? <Lightbulb size={28} /> :
                   idx % 3 === 1 ? <TrendingDown size={28} /> :
                   <AlertCircle size={28} />}
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                    {idx % 3 === 0 ? 'Strategic Observation' :
                     idx % 3 === 1 ? 'Savings Opportunity' :
                     'Action Required'}
                  </h3>
                  <p className="text-gray-900 dark:text-white text-lg font-bold leading-snug">
                    {insight}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Additional Recommendation Card */}
      {hasGenerated && !loading && (
        <div className="glass p-10 rounded-[3rem] border border-indigo-200 dark:border-indigo-800 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/10 dark:to-purple-900/10 shadow-inner">
          <div className="flex items-center space-x-4 mb-6">
             <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Sparkles size={24} />
             </div>
             <div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Smart Bundle Alert</h2>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Recommended Action</p>
             </div>
          </div>
          <div className="space-y-6">
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed font-semibold">
               "We noticed you're paying for both Spotify and YouTube Premium. <br className="hidden md:block"/> 
               Switching to a <span className="text-indigo-600 font-black underline underline-offset-4">Family Plan</span> could save you over <span className="font-black text-gray-900 dark:text-white">₹1,500 annually</span>."
            </p>
            <div className="flex space-x-3 pt-4">
               <button className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl text-sm font-black shadow-sm hover:shadow-md transition-all">
                  Apply Suggestion
               </button>
               <button className="px-8 py-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm font-bold transition-all">
                  Dismiss
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
