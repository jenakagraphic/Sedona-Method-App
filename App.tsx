
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ReleaseSession } from './components/ReleaseSession';
import { PartnerSession } from './components/PartnerSession';
import { HolisticSession } from './components/HolisticSession';
import { EmotionalMap } from './components/EmotionalMap';
import { Techniques } from './components/Techniques';
import { LearnSection } from './components/LearnSection';
import { TabView } from './types';
import { Sparkles, ArrowRight, BookOpen, Users, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabView>('home');

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <div className="space-y-12 animate-fade-in pb-12">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
              
              <div className="relative z-10 max-w-2xl">
                <div className="inline-block bg-indigo-800/50 backdrop-blur-sm px-4 py-1 rounded-full text-indigo-200 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-700">
                  Edisi Lengkap (Pemula - Ahli)
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Kebebasan Emosi <br/>
                  <span className="text-indigo-300">Dimulai Di Sini.</span>
                </h2>
                <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
                  Dari memahami konsep dasar hingga teknik "Deep Dive" tingkat lanjut. 
                  Aplikasi ini dirancang untuk memandu Anda, apakah Anda baru mengenal Sedona atau sudah menjadi praktisi.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setCurrentTab('learn')}
                    className="bg-teal-500 text-white border-2 border-teal-500 px-6 py-3 rounded-xl font-bold hover:bg-teal-600 hover:border-teal-600 transition-colors shadow-lg flex items-center gap-2"
                  >
                    <BookOpen size={18} /> Saya Pemula
                  </button>
                  <button 
                    onClick={() => setCurrentTab('release')}
                    className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 px-6 py-3 rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
                  >
                    <Activity size={18} /> Saya Sudah Paham
                  </button>
                </div>
              </div>
            </div>

            {/* Path Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div 
                onClick={() => setCurrentTab('learn')}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <BookOpen size={24} />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Belajar Dasar</h3>
                <p className="text-slate-600 text-sm">
                  Pahami analogi "Pena", mitos tentang emosi, dan kenapa kita menahan perasaan (Holding On).
                </p>
              </div>

              <div 
                onClick={() => setCurrentTab('partner')}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Users size={24} />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Bantu Orang Lain</h3>
                <p className="text-slate-600 text-sm">
                  Mode Fasilitator: Skrip panduan untuk membimbing teman atau klien melakukan pelepasan.
                </p>
              </div>

              <div 
                onClick={() => setCurrentTab('holistic')}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-purple-400 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Sparkles size={24} />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Tingkat Lanjut</h3>
                <p className="text-slate-600 text-sm">
                  Holistic Releasing untuk menyatukan dualitas dan teknik untuk masalah yang membandel.
                </p>
              </div>
            </div>
          </div>
        );
      case 'learn':
        return <LearnSection />;
      case 'release':
        return <ReleaseSession />;
      case 'partner':
        return <PartnerSession />;
      case 'holistic':
        return <HolisticSession />;
      case 'map':
        return <EmotionalMap />;
      case 'tools':
        return <Techniques />;
      default:
        return null;
    }
  };

  return (
    <Layout currentTab={currentTab} onTabChange={setCurrentTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
