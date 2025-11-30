
import React, { ReactNode } from 'react';
import { Users, Activity, Layers, Map, Home, BookOpen, Wrench } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentTab: string;
  onTabChange: (tab: any) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Belajar', icon: BookOpen }, // New Tab
    { id: 'release', label: 'Sesi', icon: Activity },
    { id: 'partner', label: 'Fasilitator', icon: Users },
    { id: 'tools', label: 'Alat', icon: Wrench },
    { id: 'holistic', label: 'Holistic', icon: Layers },
    { id: 'map', label: 'Peta', icon: Map },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2" onClick={() => onTabChange('home')}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-md cursor-pointer">
                S
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-800 to-purple-800 hidden sm:block cursor-pointer">
                Sedona Pro
              </h1>
            </div>
            
            <nav className="flex space-x-1 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    currentTab === tab.id
                      ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-6">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Sedona Method Pro. Berdasarkan karya Hale Dwoskin & Lester Levenson.</p>
          <p className="mt-1 text-xs">Aplikasi Fasilitator Profesional.</p>
        </div>
      </footer>
    </div>
  );
};
