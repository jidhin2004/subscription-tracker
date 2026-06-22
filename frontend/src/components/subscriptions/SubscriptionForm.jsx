import React, { useState, useEffect } from 'react';
import { X, Sparkles, Loader2, Save } from 'lucide-react';
import api from '../../services/api';

const SubscriptionForm = ({ subscription, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    billing_cycle: 'Monthly',
    renewal_date: '',
    category: 'Entertainment',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);

  useEffect(() => {
    if (subscription) {
      setFormData({
        ...subscription,
        cost: subscription.cost.toString(),
      });
    }
  }, [subscription]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // AI Categorization Suggestion
    if (name === 'name' && value.length > 2) {
      suggestCategory(value);
    }
  };

  const suggestCategory = async (name) => {
    setIsSuggesting(true);
    try {
      const response = await api.post('/ai-category/', { name });
      if (response.data.suggested_category !== 'Other') {
        setFormData(prev => ({ ...prev, category: response.data.suggested_category }));
      }
    } catch (err) {
      console.error('AI suggestion failed');
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (subscription) {
        await api.put(`/subscriptions/${subscription.id}/`, formData);
      } else {
        await api.post('/subscriptions/', formData);
      }
      onSuccess();
    } catch (err) {
      console.error('Failed to save subscription', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {subscription ? 'Edit Subscription' : 'Add New Subscription'}
          </h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Subscription Name</label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm dark:text-white"
                  placeholder="e.g. Netflix, Spotify"
                />
                {isSuggesting && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Sparkles size={16} className="text-indigo-500 animate-pulse" />
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Cost (₹)</label>
                <input
                  type="number"
                  name="cost"
                  required
                  value={formData.cost}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm dark:text-white"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Billing Cycle</label>
                <div className="relative">
                  <select
                    name="billing_cycle"
                    value={formData.billing_cycle}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm font-medium dark:text-white appearance-none"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm font-medium dark:text-white appearance-none"
                >
                  {['Entertainment', 'Productivity', 'Shopping', 'Education', 'Gaming', 'Music', 'Other'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Next Renewal</label>
                <input
                  type="date"
                  name="renewal_date"
                  required
                  value={formData.renewal_date}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Description (Optional)</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-xl outline-none transition-all text-sm dark:text-white resize-none"
                placeholder="Brief notes about this service..."
              ></textarea>
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-bold transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 dark:shadow-none transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <Save size={20} />
                  <span>{subscription ? 'Update Service' : 'Add Subscription'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionForm;
