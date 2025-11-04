import { useEffect, useState } from 'react';
import { supabase, Volunteer } from '../lib/supabase';
import { Users, Plus, Phone, Briefcase, Calendar, X } from 'lucide-react';

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    availability: '',
    phone: '',
  });

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const { data, error } = await supabase
        .from('volunteers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setVolunteers(data || []);
    } catch (error) {
      console.error('Error fetching volunteers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('volunteers').insert([formData]);

      if (error) throw error;

      setFormData({ name: '', skills: '', availability: '', phone: '' });
      setShowForm(false);
      fetchVolunteers();
    } catch (error) {
      console.error('Error adding volunteer:', error);
      alert('Error adding volunteer. Please try again.');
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
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-3 rounded-xl shadow-lg">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="ml-4">
            <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent">
              Volunteers Management
            </h1>
            <p className="text-slate-600 text-sm mt-1">Manage your dedicated volunteers</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Volunteer
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border-t-4 border-amber-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-serif font-bold text-blue-900">Add New Volunteer</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="Enter volunteer name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Skills</label>
                <input
                  type="text"
                  required
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="e.g., Teaching, Healthcare, IT"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Availability</label>
                <input
                  type="text"
                  required
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="e.g., Weekends, Evenings"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="Enter phone number"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-semibold shadow-lg"
                >
                  Add Volunteer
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
                <th className="text-left py-4 px-6 font-serif font-semibold">Skills</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Availability</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Phone</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {volunteers.length > 0 ? (
                volunteers.map((volunteer) => (
                  <tr key={volunteer.volunteer_id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-amber-50 transition-all duration-200">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-blue-900">{volunteer.name}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center text-slate-600">
                        <Briefcase className="w-4 h-4 mr-2 text-amber-600" />
                        {volunteer.skills}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center text-slate-600">
                        <Calendar className="w-4 h-4 mr-2 text-amber-600" />
                        {volunteer.availability}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center text-slate-600">
                        <Phone className="w-4 h-4 mr-2 text-amber-600" />
                        {volunteer.phone}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {new Date(volunteer.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-slate-500">
                    <Users className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <p className="text-lg font-semibold">No volunteers yet</p>
                    <p className="text-sm mt-2">Click "Add Volunteer" to get started</p>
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
