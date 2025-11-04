import { ReactNode } from 'react';
import { Users, Heart, Calendar, DollarSign, LayoutDashboard } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'donors', label: 'Donors', icon: Heart },
    { id: 'volunteers', label: 'Volunteers', icon: Users },
    { id: 'campaigns', label: 'Campaigns', icon: Calendar },
    { id: 'donations', label: 'Donations', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
      <nav className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 shadow-2xl border-b-2 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2.5 rounded-lg shadow-lg">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-serif font-bold text-white tracking-wide">
                  Noble Foundation
                </span>
                <p className="text-xs text-amber-200">Excellence in Giving</p>
              </div>
            </div>
            <div className="flex space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center px-5 py-2.5 rounded-lg transition-all duration-300 font-medium ${
                      currentPage === item.id
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg scale-105'
                        : 'text-slate-300 hover:bg-blue-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>
    </div>
  );
}
