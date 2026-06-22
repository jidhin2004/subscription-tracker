import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Smartphone, CreditCard, ChevronRight } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  const sections = [
    { name: 'Personal Information', icon: <User size={18} />, desc: 'Name, email, and location' },
    { name: 'Security', icon: <Shield size={18} />, desc: 'Password and 2FA' },
    { name: 'Devices', icon: <Smartphone size={18} />, desc: 'Active sessions' },
    { name: 'Billing', icon: <CreditCard size={18} />, desc: 'Payment methods' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-1 group-hover:rotate-12 transition-transform duration-500">
            <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-gray-900 dark:text-white text-4xl font-bold border-4 border-white dark:border-gray-800 overflow-hidden">
               {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>
          <button className="absolute bottom-1 right-1 p-2 bg-white dark:bg-gray-700 rounded-full shadow-lg border border-gray-100 dark:border-gray-600 hover:scale-110 transition-all">
            <User size={16} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.username}</h1>
          <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center space-x-1">
            <Mail size={14} />
            <span>{user?.email || 'user@example.com'}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sections.map((section) => (
          <button key={section.name} className="glass p-5 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center justify-between hover:shadow-md transition-all group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 group-hover:text-indigo-600 transition-colors">
                {section.icon}
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 dark:text-white text-sm">{section.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{section.desc}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Profile;
