import React from 'react';
import { Edit2, Trash2, Calendar, AlertCircle } from 'lucide-react';

const SubscriptionTable = ({ subscriptions, onEdit, onDelete }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Service</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Cost</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Billing cycle</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Next Renewal</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {subscriptions.map((sub) => (
            <tr key={sub.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {sub.name.charAt(0)}
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white text-sm">{sub.name}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  {sub.category}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">₹{sub.cost}</td>
              <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{sub.billing_cycle}</td>
              <td className="px-6 py-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar size={14} className="text-gray-400" />
                  <span>{new Date(sub.renewal_date).toLocaleDateString()}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end space-x-2">
                  <button onClick={() => onEdit(sub)} className="p-1.5 text-gray-400 hover:text-indigo-600 transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => onDelete(sub.id)} className="p-1.5 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubscriptionTable;
