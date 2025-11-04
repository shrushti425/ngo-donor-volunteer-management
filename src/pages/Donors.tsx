import { useEffect, useState } from 'react';
import { supabase, Donor } from '../lib/supabase';
import { Heart, Plus, Mail, Phone, MapPin, DollarSign, X } from 'lucide-react';

type DonorWithTotal = Donor & { total_donations: number };

export default function Donors() {
  const [donors, setDonors] = useState<DonorWithTotal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    pan: '',
  });

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const { data: donorsData, error: donorsError } = await supabase
        .from('donors')
        .select('*')
        .order('created_at', { ascending: false });

      if (donorsError) throw donorsError;

      const donorsWithTotals = await Promise.all(
        (donorsData || []).map(async (donor) => {
          const { data: donations } = await supabase
            .from('donations')
            .select('amount')
            .eq('donor_id', donor.donor_id);

          const total_donations = donations?.reduce((sum, d) => sum + Number(d.amount), 0) || 0;

          return { ...donor, total_donations };
        })
      );

      setDonors(donorsWithTotals);
    } catch (error) {
      console.error('Error fetching donors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('donors').insert([formData]);

      if (error) throw error;

      setFormData({ name: '', email: '', phone: '', address: '', pan: '' });
      setShowForm(false);
      fetchDonors();
    } catch (error) {
      console.error('Error adding donor:', error);
      alert('Error adding donor. Please check if the email is unique.');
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
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-3 rounded-xl shadow-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div className="ml-4">
            <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent">
              Donors Management
            </h1>
            <p className="text-slate-600 text-sm mt-1">Manage your valued contributors</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Donor
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 border-t-4 border-amber-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-serif font-bold text-blue-900">Add New Donor</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">PAN Number (Optional)</label>
                  <input
                    type="text"
                    value={formData.pan}
                    onChange={(e) => setFormData({ ...formData, pan: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="ABCDE1234F"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="Enter complete address"
                  rows={3}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-semibold shadow-lg"
                >
                  Add Donor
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
                <th className="text-left py-4 px-6 font-serif font-semibold">Name</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Email</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Phone</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Address</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Total Donations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {donors.length > 0 ? (
                donors.map((donor, index) => (
                  <tr
                    key={donor.donor_id}
                    className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-amber-50 transition-all duration-200"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="py-4 px-6">
                      <div className="font-semibold text-blue-900">{donor.name}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center text-slate-600">
                        <Mail className="w-4 h-4 mr-2 text-amber-600" />
                        {donor.email}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center text-slate-600">
                        <Phone className="w-4 h-4 mr-2 text-amber-600" />
                        {donor.phone}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-start text-slate-600 max-w-xs">
                        <MapPin className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{donor.address || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center font-bold text-lg">
                        <DollarSign className="w-5 h-5 text-amber-600" />
                        <span className="bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                          {donor.total_donations.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-slate-500">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <p className="text-lg font-semibold">No donors yet</p>
                    <p className="text-sm mt-2">Click "Add Donor" to get started</p>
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
