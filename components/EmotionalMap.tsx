import React from 'react';
import { AGFLAP_SCALE } from '../constants';
import { ArrowUp } from 'lucide-react';

export const EmotionalMap: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Peta Emosi (AGFLAP-CAP)</h2>
        <p className="text-slate-600">
          Identifikasi di mana Anda berada. Tujuannya adalah bergerak ke atas menuju keberanian, penerimaan, dan kedamaian.
        </p>
      </div>

      <div className="space-y-3 relative">
        {/* Gradient Line indicating energy flow */}
        <div className="absolute left-8 top-4 bottom-4 w-1 bg-gradient-to-t from-gray-300 via-red-300 to-blue-400 hidden sm:block rounded-full"></div>

        {AGFLAP_SCALE.map((item, index) => (
          <div 
            key={index}
            className={`relative ml-0 sm:ml-12 p-4 rounded-xl border transition-all hover:shadow-md ${item.color} flex flex-col sm:flex-row sm:items-center justify-between gap-2`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-xs font-bold text-slate-600 border border-slate-200">
                {9 - index}
              </span>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">{item.state}</h3>
                <p className="text-slate-700 text-sm">{item.description}</p>
              </div>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-white/40 px-2 py-1 rounded self-start sm:self-center">
              Energi: {item.energy}
            </div>
          </div>
        ))}
        
        <div className="flex justify-center mt-8">
            <div className="flex items-center gap-2 text-teal-600 font-medium bg-teal-50 px-4 py-2 rounded-full border border-teal-100">
                <ArrowUp size={20} />
                Arah Kebebasan
            </div>
        </div>
      </div>
    </div>
  );
};
