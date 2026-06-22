import React from 'react';
import { 
  Edit2, 
  Trash2, 
  Calendar, 
  Repeat,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

const categoryColors = {
  Entertainment: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
  Gaming: 'text-pink-600 bg-pink-50 dark:bg-pink-900/20',
  Music: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20',
  Shopping: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20',
  Productivity: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
  Education: 'text-green-600 bg-green-50 dark:bg-green-900/20',
  Other: 'text-gray-600 bg-gray-50 dark:bg-gray-900/20',
};

const SubscriptionCard = ({ subscription, onEdit, onDelete }) => {
  const isExpiringSoon = () => {
    const renewal = new Date(subscription.renewal_date);
    const today = new Date();
    const diffTime = renewal - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 7;
  };

  return (
    <div className={`glass p-7 rounded-[2.5rem] border ${isExpiringSoon() ? 'border-amber-400 shadow-xl shadow-amber-500/10' : 'border-gray-100 dark:border-gray-800/50'} transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 relative overflow-hidden group`}>
      {isExpiringSoon() && (
        <div className="absolute top-0 right-0 py-1.5 px-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[10px] font-black uppercase tracking-widest rounded-bl-2xl flex items-center space-x-1 shadow-lg">
          <AlertCircle size={12} />
          <span>Priority Renewal</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center space-x-5">
          <div className={`w-14 h-14 rounded-[1.25rem] shadow-sm flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform duration-500 ${categoryColors[subscription.category]}`}>
            {subscription.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-extrabold text-gray-900 dark:text-white text-xl tracking-tight">{subscription.name}</h3>
            <div className="flex items-center mt-2">
               <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${categoryColors[subscription.category]}`}>
                {subscription.category}
              </span>
            </div>
          </div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex space-x-2">
          <button onClick={onEdit} className="p-2.5 bg-white dark:bg-gray-800 text-gray-400 hover:text-indigo-600 rounded-xl shadow-sm hover:shadow-md transition-all">
            <Edit2 size={18} />
          </button>
          <button onClick={onDelete} className="p-2.5 bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 rounded-xl shadow-sm hover:shadow-md transition-all">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="p-4 bg-gray-50/50 dark:bg-gray-800/30 rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Plan Cost</p>
          <div className="flex items-baseline space-x-1">
             <span className="text-2xl font-black text-gray-900 dark:text-white">₹{subscription.cost}</span>
             <span className="text-[10px] font-bold text-gray-400">/mo</span>
          </div>
        </div>
        <div className="p-4 bg-gray-50/50 dark:bg-gray-800/30 rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Billing</p>
          <div className="flex items-center space-x-2 font-bold text-gray-700 dark:text-gray-300">
            <Repeat size={16} className="text-indigo-500" />
            <span className="text-sm">{subscription.billing_cycle}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-5 border-t border-gray-100 dark:border-gray-800/50">
        <div className="flex items-center space-x-2.5 text-[11px] text-gray-500 dark:text-gray-400 font-bold tracking-tight">
          <Calendar size={15} className="text-indigo-400" />
          <span>Renews {new Date(subscription.renewal_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
          <ExternalLink size={18} />
        </button>
      </div>
    </div>
  );
};

export default SubscriptionCard;
