import { useEffect, useState } from 'react';
import { supabase, Donation, Donor, Campaign } from '../lib/supabase';
import { DollarSign, Plus, X } from 'lucide-react';

export default function Donations() {
  const [donations, setDonations] = useState<any[]>([]);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    donor_id: '',
    campaign_id: '',
    amount: '',
    mode: 'Online',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [donationsRes, donorsRes, campaignsRes] = await Promise.all([
        supabase
          .from('donations')
          .select(`
            *,
            donors(name, email),
            campaigns(title)
          `)
          .order('created_at', { ascending: false }),
        supabase.from('donors').select('*').order('name'),
        supabase.from('campaigns').select('*').order('title'),
      ]);

      if (donationsRes.error) throw donationsRes.error;
      if (donorsRes.error) throw donorsRes.error;
      if (campaignsRes.error) throw campaignsRes.error;

      setDonations(donationsRes.data || []);
      setDonors(donorsRes.data || []);
      setCampaigns(campaignsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('donations').insert([{
        ...formData,
        amount: parseFloat(formData.amount),
      }]);

      if (error) throw error;

      setFormData({
        donor_id: '',
        campaign_id: '',
        amount: '',
        mode: 'Online',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error recording donation:', error);
      alert('Error recording donation. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-3 rounded-xl shadow-lg">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <div className="ml-4">
            <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent">
              Donations Management
            </h1>
            <p className="text-slate-600 text-sm mt-1">Track all contributions and support</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Record Donation
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 max-h-[90vh] overflow-y-auto border-t-4 border-amber-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-serif font-bold text-blue-900">Record New Donation</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Donor</label>
                <select
                  required
                  value={formData.donor_id}
                  onChange={(e) => setFormData({ ...formData, donor_id: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a donor</option>
                  {donors.map((donor) => (
                    <option key={donor.donor_id} value={donor.donor_id}>
                      {donor.name} ({donor.email})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Campaign</label>
                <select
                  required
                  value={formData.campaign_id}
                  onChange={(e) => setFormData({ ...formData, campaign_id: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a campaign</option>
                  {campaigns.map((campaign) => (
                    <option key={campaign.campaign_id} value={campaign.campaign_id}>
                      {campaign.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Mode</label>
                <select
                  required
                  value={formData.mode}
                  onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                >
                  <option value="Online">Online</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="Additional notes"
                  rows={3}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-semibold shadow-lg"
                >
                  Record Donation
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-slate-200 text-slate-700 py-3 rounded-lg hover:bg-slate-300 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
              <tr>
                <th className="text-left py-4 px-6 font-serif font-semibold">Donor</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Campaign</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Amount</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Mode</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Date</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {donations.length > 0 ? (
                donations.map((donation) => (
                  <tr key={donation.donation_id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-amber-50 transition-all duration-200">
                    <td className="py-4 px-6 text-blue-900 font-semibold">
                      {donation.donors?.name || 'N/A'}
                    </td>
                    <td className="py-4 px-6 text-slate-700">
                      {donation.campaigns?.title || 'N/A'}
                    </td>
                    <td className="py-4 px-6 font-bold text-lg bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                      ₹{Number(donation.amount).toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                        {donation.mode}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {new Date(donation.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 text-slate-600 max-w-xs truncate">
                      {donation.notes || '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    No donations yet. Click "Record Donation" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
