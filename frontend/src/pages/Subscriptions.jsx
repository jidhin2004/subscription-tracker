import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  Plus, 
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import api from '../services/api';
import SubscriptionCard from '../components/subscriptions/SubscriptionCard';
import SubscriptionTable from '../components/subscriptions/SubscriptionTable';
import SubscriptionForm from '../components/subscriptions/SubscriptionForm';

const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const notifyDashboardUpdate = () => {
    const timestamp = Date.now().toString();
    localStorage.setItem('subscriptionsUpdatedAt', timestamp);
  };

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const response = await api.get('/subscriptions/');
      setSubscriptions(response.data);
    } catch (err) {
      console.error('Failed to fetch subscriptions', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingSub(null);
    setShowForm(true);
  };

  const handleEdit = (sub) => {
    setEditingSub(sub);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subscription?')) {
      try {
        await api.delete(`/subscriptions/${id}/`);
        setSubscriptions(subscriptions.filter(s => s.id !== id));
        notifyDashboardUpdate();
      } catch (err) {
        console.error('Failed to delete subscription', err);
      }
    }
  };

  const filteredSubs = subscriptions
    .filter(sub => 
      sub.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === 'All' || sub.category === filter)
    );

  const categories = ['All', 'Entertainment', 'Productivity', 'Shopping', 'Education', 'Gaming', 'Music', 'Other'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
            <SlidersHorizontal size={12} />
            <span>Subscription Manager</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Your Services</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400 font-medium">
            You have <span className="text-indigo-600 dark:text-indigo-400 font-bold">{subscriptions.length} active</span> subscriptions across {new Set(subscriptions.map(s => s.category)).size} categories.
          </p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center justify-center space-x-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 dark:shadow-none transition-all active:scale-95 group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 glass p-2 rounded-3xl border border-gray-100 dark:border-gray-800/50 shadow-sm">
        <div className="flex flex-1 items-center space-x-2 p-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by service name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50/50 dark:bg-gray-800/50 border border-transparent focus:bg-white dark:focus:bg-gray-700/50 focus:ring-2 focus:ring-indigo-500/50 rounded-2xl outline-none transition-all text-sm font-medium dark:text-white"
            />
          </div>
          <div className="relative">
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none pl-5 pr-12 py-3 bg-gray-50/50 dark:bg-gray-800/50 border border-transparent focus:bg-white dark:focus:bg-gray-700/50 rounded-2xl outline-none text-sm font-black text-gray-700 dark:text-gray-300 transition-all cursor-pointer min-w-[140px]"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500 pointer-events-none" size={16} />
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-gray-100/50 dark:bg-gray-800/50 p-1.5 rounded-2xl mr-1">
          {[
            { id: 'grid', icon: <LayoutGrid size={20} /> },
            { id: 'table', icon: <List size={20} /> }
          ].map(opt => (
            <button 
              key={opt.id}
              onClick={() => setView(opt.id)}
              className={`p-2.5 rounded-xl transition-all duration-300 ${view === opt.id ? 'bg-white dark:bg-gray-700 text-indigo-600 shadow-md scale-105' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {opt.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 glass rounded-[2.5rem] animate-pulse"></div>
          ))}
        </div>
      ) : filteredSubs.length === 0 ? (
        <div className="text-center py-24 glass rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center">
          <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-6 text-indigo-200">
            <Search size={48} />
          </div>
          <h3 className="text-2xl font-black text-gray-900 dark:text-white">Nothing matches your search</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mt-3 font-medium">
            We couldn't find any services matching <span className="text-indigo-600 font-bold">"{search}"</span> in the <span className="text-indigo-600 font-bold">{filter}</span> category.
          </p>
          <button 
             onClick={() => { setSearch(''); setFilter('All'); }}
             className="mt-8 text-sm font-bold text-indigo-600 hover:underline"
          >
             Clear all filters
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSubs.map(sub => (
            <SubscriptionCard 
              key={sub.id} 
              subscription={sub} 
              onEdit={() => handleEdit(sub)}
              onDelete={() => handleDelete(sub.id)}
            />
          ))}
        </div>
      ) : (
        <SubscriptionTable 
          subscriptions={filteredSubs} 
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Modal/Form Overlay */}
      {showForm && (
        <SubscriptionForm 
          subscription={editingSub}
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false);
            fetchSubscriptions();
            notifyDashboardUpdate();
          }}
        />
      )}
    </div>
  );
};

export default Subscriptions;
