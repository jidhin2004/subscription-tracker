import React from 'react';

const StatsCard = ({ title, value, subtitle, icon, color, warning }) => {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20',
    green: 'bg-green-50 text-green-600 dark:bg-green-900/20',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20',
  };

  return (
    <div className={`glass p-7 rounded-[2rem] border border-gray-100 dark:border-gray-800/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/5 group relative overflow-hidden ${warning ? 'ring-2 ring-amber-400/50' : ''}`}>
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 rounded-2xl shadow-sm group-hover:scale-110 transition-transform duration-500 ${colorMap[color] || colorMap.indigo}`}>
          {React.cloneElement(icon, { size: 24 })}
        </div>
        {warning && (
          <span className="flex h-3 w-3 rounded-full bg-amber-500 animate-ping absolute top-6 right-6"></span>
        )}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-black text-gray-900 dark:text-white mt-1.5 tabular-nums tracking-tight">{value}</h3>
        <p className={`text-xs mt-3 font-semibold flex items-center space-x-1 ${warning ? 'text-amber-600' : 'text-gray-400 dark:text-gray-500'}`}>
          <span>{subtitle}</span>
        </p>
      </div>
    </div>
  );
};

export default StatsCard;
