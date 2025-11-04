import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Users, Heart, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalDonors: 0,
    totalVolunteers: 0,
    activeCampaigns: 0,
    totalDonations: 0,
    totalAmount: 0,
    recentDonations: [] as any[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [donorsRes, volunteersRes, campaignsRes, donationsRes] = await Promise.all([
        supabase.from('donors').select('donor_id', { count: 'exact', head: true }),
        supabase.from('volunteers').select('volunteer_id', { count: 'exact', head: true }),
        supabase.from('campaigns').select('campaign_id', { count: 'exact', head: true }).eq('status', 'Active'),
        supabase.from('donations').select('amount, date, donors(name), campaigns(title)').order('created_at', { ascending: false }).limit(5),
      ]);

      const totalAmountRes = await supabase.from('donations').select('amount');
      const totalAmount = totalAmountRes.data?.reduce((sum, d) => sum + Number(d.amount), 0) || 0;

      setStats({
        totalDonors: donorsRes.count || 0,
        totalVolunteers: volunteersRes.count || 0,
        activeCampaigns: campaignsRes.count || 0,
        totalDonations: donationsRes.data?.length || 0,
        totalAmount,
        recentDonations: donationsRes.data || [],
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Donors', value: stats.totalDonors, icon: Heart, color: 'from-rose-500 to-rose-600' },
    { label: 'Total Volunteers', value: stats.totalVolunteers, icon: Users, color: 'from-blue-600 to-blue-700' },
    { label: 'Active Campaigns', value: stats.activeCampaigns, icon: Calendar, color: 'from-amber-500 to-amber-600' },
    { label: 'Total Amount Raised', value: `₹${stats.totalAmount.toLocaleString('en-IN')}`, icon: DollarSign, color: 'from-amber-600 to-amber-700' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-serif font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 bg-clip-text text-transparent">Dashboard</h1>
          <p className="text-slate-600 mt-2">Overview of your philanthropic endeavors</p>
        </div>
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-4 rounded-xl shadow-lg">
          <TrendingUp className="w-10 h-10 text-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:scale-105"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-600 tracking-wide">{stat.label}</p>
                  <p className="text-3xl font-bold text-blue-900 mt-2">{stat.value}</p>
                </div>
                <div className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
        <div className="flex items-center mb-6">
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg mr-3">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-blue-900">Recent Donations</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
              <tr>
                <th className="text-left py-4 px-6 font-serif font-semibold">Donor</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Campaign</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Amount</th>
                <th className="text-left py-4 px-6 font-serif font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentDonations.length > 0 ? (
                stats.recentDonations.map((donation, index) => (
                  <tr key={index} className="border-b hover:bg-gradient-to-r hover:from-blue-50 hover:to-amber-50 transition-all">
                    <td className="py-4 px-6 text-blue-900 font-medium">{donation.donors?.name || 'N/A'}</td>
                    <td className="py-4 px-6 text-slate-700">{donation.campaigns?.title || 'N/A'}</td>
                    <td className="py-4 px-6 font-bold text-lg bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">₹{Number(donation.amount).toLocaleString('en-IN')}</td>
                    <td className="py-4 px-6 text-slate-600">{new Date(donation.date).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-500">
                    No donations yet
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
