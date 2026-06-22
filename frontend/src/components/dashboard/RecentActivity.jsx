import React from 'react';
import { 
  Film, 
  Gamepad2, 
  Music, 
  ShoppingBag, 
  Briefcase, 
  GraduationCap, 
  MoreHorizontal,
  Plus
} from 'lucide-react';

const categoryIcons = {
  Entertainment: <Film size={18} className="text-purple-600" />,
  Gaming: <Gamepad2 size={18} className="text-pink-600" />,
  Music: <Music size={18} className="text-indigo-600" />,
  Shopping: <ShoppingBag size={18} className="text-amber-600" />,
  Productivity: <Briefcase size={18} className="text-blue-600" />,
  Education: <GraduationCap size={18} className="text-green-600" />,
  Other: <MoreHorizontal size={18} className="text-gray-600" />,
};

const RecentActivity = ({ activities }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 space-y-2">
        <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center">
           <Plus size={24} />
        </div>
        <p className="text-sm">No activity yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((sub) => (
        <div key={sub.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
          <div className="flex items-center space-x-4">
            <div className={`p-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 group-hover:scale-110 transition-transform`}>
              {categoryIcons[sub.category] || categoryIcons.Other}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{sub.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{sub.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">₹{sub.cost}</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider">{sub.billing_cycle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;
