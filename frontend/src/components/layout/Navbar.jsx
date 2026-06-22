import React from 'react';
import { Menu, Moon, Sun, Bell } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ toggleSidebar }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 glass border-b border-gray-200 dark:border-gray-800 lg:pl-64 transition-all duration-300">
      <div className="h-full px-4 flex items-center justify-between">
        {/* Toggle Mobile Menu */}
        <button onClick={() => toggleSidebar(true)} className="lg:hidden p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
          <Menu size={24} />
        </button>

        {/* Search Bar (Optional) */}
        <div className="hidden md:flex flex-1 max-w-md ml-4">
           {/* Can add search here later */}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
          </button>

          {/* Theme Toggle */}
          <button onClick={toggleDarkMode} className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 ml-2 border-l border-gray-100 dark:border-gray-800/50 pl-6 h-10">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-tight">{user?.username?.split('@')[0] || 'Member'}</p>
              <p className="text-[10px] font-bold text-indigo-500 uppercase">Premium Plan</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-200 dark:shadow-none transition-transform hover:scale-110 cursor-pointer">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
