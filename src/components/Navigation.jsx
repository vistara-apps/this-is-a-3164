import React from 'react';
import { Search, TrendingUp, Star } from 'lucide-react';

export function Navigation({ currentView, setCurrentView }) {
  const navItems = [
    { id: 'checker', label: 'System Check', icon: Search },
    { id: 'upgrade', label: 'Upgrade Advisor', icon: TrendingUp },
    { id: 'recommendations', label: 'Recommendations', icon: Star },
  ];

  return (
    <nav className="mb-8">
      <div className="flex space-x-1 bg-surface rounded-lg p-1 max-w-md mx-auto">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setCurrentView(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all duration-150 flex-1 justify-center ${
              currentView === id
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-400 hover:text-text hover:bg-gray-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}