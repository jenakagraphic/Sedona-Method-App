
import React, { useState } from 'react';
import { ArrowLeftRight, Play, RotateCcw } from 'lucide-react';

export const HolisticSession: React.FC = () => {
  const [poleA, setPoleA] = useState('');
  const [poleB, setPoleB] = useState('');
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [cycleStep, setCycleStep] = useState(0);

  const startSession = () => {
    if (poleA && poleB) setIsSessionActive(true);
  };

  const nextCycle = () => {
    // 0: Focus A -> 1: Release A -> 2: Focus B -> 3: Release B -> 4: Both -> 5: Release Both -> 0
    if (cycleStep < 5) {
      setCycleStep(prev => prev + 1);
    } else {
      setCycleStep(0);
    }
  };

  const getPrompt = () => {
    switch (cycleStep) {
      case 0: return `Fokus pada "${poleA}". Sambut perasaan yang muncul.`;
      case 1: return `Bisakah Anda melepaskan perasaan tentang "${poleA}" tersebut?`;
      case 2: return `Sekarang, fokus pada "${poleB}". Sambut perasaan yang muncul.`;
      case 3: return `Bisakah Anda melepaskan perasaan tentang "${poleB}" tersebut?`;
      case 4: return `Sekarang, fokus pada KEDUANYA: "${poleA}" dan "${poleB}" secara bersamaan.`;
      case 5: return `Bisakah Anda melepaskan segala ketegangan dari memegang kedua konsep tersebut?`;
      default: return '';
    }
  };

  if (!isSessionActive) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <ArrowLeftRight className="text-teal-500" />
          Pelepasan Holistik
        </h2>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Teknik ini melarutkan masalah dengan melepaskan kedua kutub yang berlawanan (Dualitas). 
          Sangat ampuh untuk masalah yang terasa "macet".
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Konsep Positif / Ingin</label>
            <input 
              value={poleA}
              onChange={(e) => setPoleA(e.target.value)}
              placeholder="Contoh: Sukses, Bahagia, Bertahan (Holding On)"
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            />
          </div>
          
          <div className="flex justify-center text-slate-400">
            <span className="text-xs uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">Lawan Kata (Polaritas)</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Konsep Negatif / Takut</label>
            <input 
              value={poleB}
              onChange={(e) => setPoleB(e.target.value)}
              placeholder="Contoh: Gagal, Sedih, Melepaskan (Letting Go)"
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            />
          </div>

          <button 
            onClick={startSession}
            disabled={!poleA || !poleB}
            className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white py-4 rounded-xl font-bold shadow-lg transition-all mt-4"
          >
            Mulai Penyelarasan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 text-center min-h-[400px] flex flex-col justify-center items-center relative">
        <div className="absolute top-6 right-6">
          <button onClick={() => setIsSessionActive(false)} className="text-slate-400 hover:text-red-500">
            Keluar
          </button>
        </div>

        <div className="mb-12">
          <p className="text-3xl font-serif text-slate-800 leading-snug animate-fade-in">
            {getPrompt()}
          </p>
        </div>

        <button 
          onClick={nextCycle}
          className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
        >
          {cycleStep === 5 ? <RotateCcw size={20} /> : <Play size={20} />}
          {cycleStep === 5 ? 'Ulangi Siklus' : 'Lanjut'}
        </button>

        <div className="mt-12 flex gap-2">
          {[0,1,2,3,4,5].map((s) => (
            <div 
              key={s} 
              className={`h-2 w-8 rounded-full transition-all ${s === cycleStep ? 'bg-teal-500' : 'bg-slate-200'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
