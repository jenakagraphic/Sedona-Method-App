import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Scale, Target } from 'lucide-react';

export const Techniques: React.FC = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const renderToolContent = () => {
    switch (activeTool) {
      case 'likes':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-fade-in">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <ThumbsUp size={20} className="text-blue-500"/> Suka & Tidak Suka
            </h3>
            <p className="text-slate-600 mb-4">
              Gunakan ini untuk melepaskan kemelekatan (attachment) dan keengganan (aversion).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <strong className="block text-blue-700 mb-2">Suka (Attachment)</strong>
                <p className="text-sm text-slate-600 mb-2">Apa yang Anda sukai dari topik ini?</p>
                <div className="text-xs text-slate-500 italic">
                  Tanya: "Apakah ini datang dari keinginan untuk Kontrol/Persetujuan/Keamanan?" -> Lepaskan.
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                <strong className="block text-red-700 mb-2">Tidak Suka (Aversion)</strong>
                <p className="text-sm text-slate-600 mb-2">Apa yang tidak Anda sukai dari topik ini?</p>
                <div className="text-xs text-slate-500 italic">
                  Tanya: "Apakah ini datang dari keinginan untuk Kontrol/Persetujuan/Keamanan?" -> Lepaskan.
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-slate-500">Lakukan bergantian (Suka -> Tidak Suka) sampai Anda merasa netral/bebas.</p>
            </div>
          </div>
        );
      case 'goals':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-fade-in">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Target size={20} className="text-emerald-500"/> Penetapan Tujuan
            </h3>
            <p className="text-slate-600 mb-4">
              Tulis tujuan Anda dalam bentuk "SEKARANG", seolah-olah sudah terjadi.
            </p>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 mb-4">
              <p className="italic text-emerald-800 mb-2">"Saya membiarkan diri saya dengan mudah memiliki..."</p>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
              <li>Tulis tujuan di kertas.</li>
              <li>Rasakan perasaan yang muncul saat membacanya (biasanya keraguan, takut, atau "tidak mungkin").</li>
              <li>Identifikasi keinginan di balik perasaan itu (Kontrol/Persetujuan/Keamanan).</li>
              <li>Lepaskan keinginan tersebut.</li>
              <li>Ulangi sampai Anda merasa "Hootless" (tidak peduli apakah itu terjadi atau tidak, tapi yakin itu bisa).</li>
            </ol>
          </div>
        );
      case 'advantages':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-fade-in">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Scale size={20} className="text-purple-500"/> Keuntungan & Kerugian
            </h3>
            <p className="text-slate-600 mb-4">
              Bagus untuk pengambilan keputusan atau memecahkan kebiasaan buruk.
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-purple-400 pl-4 py-2">
                <p className="font-medium text-slate-800">Apa untungnya bagi saya memiliki masalah/kebiasaan ini?</p>
                <p className="text-xs text-slate-500 mt-1">Seringkali kita "suka" masalah kita karena memberi kita perhatian atau rasa aman palsu.</p>
              </div>
              <div className="border-l-4 border-orange-400 pl-4 py-2">
                <p className="font-medium text-slate-800">Apa ruginya bagi saya?</p>
                <p className="text-xs text-slate-500 mt-1">Biarkan perasaan negatif muncul dan lepaskan.</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Alat Pendukung</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => setActiveTool('likes')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeTool === 'likes' ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-slate-700 mb-2">
            <ThumbsUp size={18} /> Suka/Tidak Suka
          </div>
          <p className="text-xs text-slate-500">Untuk hubungan & netralitas.</p>
        </button>

        <button
          onClick={() => setActiveTool('goals')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeTool === 'goals' ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500' : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-slate-700 mb-2">
            <Target size={18} /> Tujuan (Goals)
          </div>
          <p className="text-xs text-slate-500">Manifestasi tanpa hambatan.</p>
        </button>

        <button
          onClick={() => setActiveTool('advantages')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeTool === 'advantages' ? 'bg-purple-50 border-purple-500 ring-1 ring-purple-500' : 'bg-white border-slate-200 hover:border-purple-300'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-slate-700 mb-2">
            <Scale size={18} /> Untung/Rugi
          </div>
          <p className="text-xs text-slate-500">Untuk keputusan sulit.</p>
        </button>
      </div>

      <div className="min-h-[300px]">
        {activeTool ? renderToolContent() : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-8">
            <p>Pilih salah satu alat di atas untuk melihat panduannya.</p>
          </div>
        )}
      </div>
    </div>
  );
};
