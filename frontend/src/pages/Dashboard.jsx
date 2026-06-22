import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  CheckCircle2, 
  Plus,
  ArrowUpRight,
  CreditCard,
  Package,
  Bell,
  MoreHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/dashboard/StatsCard';
import CategoryChart from '../components/dashboard/CategoryChart';
import RecentActivity from '../components/dashboard/RecentActivity';

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dashboardUpdateToken, setDashboardUpdateToken] = useState(localStorage.getItem('subscriptionsUpdatedAt') || '');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/dashboard/');
        setData(response.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      const token = localStorage.getItem('subscriptionsUpdatedAt');
      if (token && token !== dashboardUpdateToken) {
        setLoading(true);
        api.get('/dashboard/')
          .then((response) => {
            setData(response.data);
            setDashboardUpdateToken(token);
          })
          .catch((err) => console.error('Failed to refresh dashboard data', err))
          .finally(() => setLoading(false));
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [dashboardUpdateToken]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4"></div>
        <div className="h-4 w-32 bg-gray-100 dark:bg-gray-800 rounded"></div>
      </div>
    </div>
  );

  const { stats } = data || {};
  const displayName = data?.display_name || user?.username?.split('@')[0] || 'Member';

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="relative group overflow-hidden rounded-[2.5rem] bg-indigo-600 p-10 text-white shadow-2xl shadow-indigo-200 dark:shadow-none">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-white/10 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black tracking-tight text-white">Good Morning, {displayName}!</h1>
          <p className="mt-2 text-indigo-100 font-medium opacity-90">
            You have <span className="font-bold text-white">{stats?.upcoming_renewals?.length || 0} renewals</span> coming up this week.
          </p>
          <div className="mt-8 flex space-x-4">
             <Link to="/subscriptions" className="px-6 py-2.5 bg-white text-indigo-600 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-95">
                Manage Services
             </Link>
             <button className="px-6 py-2.5 bg-indigo-500/30 text-white border border-white/20 rounded-xl font-bold text-sm backdrop-blur-md hover:bg-indigo-500/40 transition-all">
                Analytics
             </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Monthly Spend" 
          value={`₹${stats?.monthly_spend || 0}`} 
          subtitle="Fixed recurring costs"
          icon={<CreditCard />} 
          color="indigo" 
        />
        <StatsCard 
          title="Yearly Estimate" 
          value={`₹${stats?.yearly_spend || 0}`} 
          subtitle="Projected annual total"
          icon={<TrendingUp />} 
          color="purple" 
        />
        <StatsCard 
          title="Total Services" 
          value={stats?.total_count || 0} 
          subtitle="Active subscriptions"
          icon={<Package />} 
          color="green" 
        />
        <StatsCard 
          title="Renewal Alert" 
          value={stats?.upcoming_renewals?.length || 0} 
          subtitle="Due in next 7 days"
          icon={<Bell />} 
          color="amber" 
          warning={stats?.upcoming_renewals?.length > 0}
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category Chart */}
        <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-black text-gray-900 dark:text-white">Spending by Category</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Monthly breakdown</p>
            </div>
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
               <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="h-64">
            <CategoryChart data={data?.category_data || stats?.category_data} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800/50 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-black text-gray-900 dark:text-white">Upcoming Renewals</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Next 7 days</p>
            </div>
            <span className="px-2.5 py-1 bg-amber-50 text-amber-600 dark:bg-amber-900/20 rounded-lg text-[10px] font-black uppercase">
              {stats?.upcoming_renewals?.length || 0} Alerts
            </span>
          </div>
          <div className="flex-1 overflow-y-auto pr-2">
            <RecentActivity activities={stats?.upcoming_renewals} />
          </div>
          <Link to="/subscriptions" className="mt-6 text-center text-sm font-bold text-indigo-600 hover:text-indigo-500 flex items-center justify-center space-x-1 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl transition-colors">
            <span>View All Subscriptions</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
