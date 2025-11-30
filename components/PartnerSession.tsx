
import React, { useState } from 'react';
import { PartnerScript, ReleaseStep } from '../types';
import { ChevronRight, ArrowLeft, Users, Heart, Shield, RefreshCcw } from 'lucide-react';

const PARTNER_SCRIPTS: PartnerScript[] = [
  {
    id: 'cleanup',
    title: 'Prosedur Pembersihan (Relationship Cleanup)',
    description: 'Sangat ampuh untuk memperbaiki hubungan yang tegang atau konflik. Gunakan ini untuk membantu partner melepaskan beban terhadap orang tertentu.',
    steps: [
      { id: '1', question: 'Pikirkan orang tersebut. Apakah orang ini mencoba mengendalikan (control) Anda?', type: 'decision' },
      { id: '2', question: 'Jika ya, bisakah Anda melepaskan keinginan untuk mengendalikan mereka KEMBALI?', type: 'decision' },
      { id: '3', question: 'Apakah Anda mencoba mengendalikan orang ini?', type: 'decision' },
      { id: '4', question: 'Jika ya, bisakah Anda melepaskan keinginan untuk mengontrolnya?', type: 'decision' },
      { id: '5', question: 'Apakah Anda tidak menyukai atau tidak setuju (disapproval) dengan sesuatu pada orang ini?', type: 'decision' },
      { id: '6', question: 'Bisakah Anda melepaskan keinginan untuk tidak menyetujuinya?', type: 'decision' },
      { id: '7', question: 'Apakah orang ini menantang atau mengancam keamanan Anda?', type: 'decision' },
      { id: '8', question: 'Bisakah Anda melepaskan keinginan untuk merasa tidak aman?', type: 'decision' },
      { id: '9', question: 'Bisakah Anda memberikan orang ini hak untuk menjadi apa adanya (grant them the right to be as they are)?', type: 'decision' },
      { id: '10', question: 'Bisakah Anda hanya memiliki perasaan CINTA untuk orang ini?', type: 'decision' }
    ]
  },
  {
    id: 'goal',
    title: 'Fasilitasi Tujuan (Goal Setting)',
    description: 'Bantu partner melepaskan hambatan bawah sadar terhadap tujuan mereka.',
    steps: [
      { id: '1', question: 'Sebutkan tujuan Anda. Apa perasaan Anda SAAT INI tentang tujuan tersebut?', type: 'reflection' },
      { id: '2', question: 'Apakah perasaan itu datang dari keinginan untuk Kontrol, Persetujuan, atau Keamanan?', type: 'reflection' },
      { id: '3', question: 'Bisakah Anda melepaskan keinginan tersebut?', type: 'decision' },
      { id: '4', question: 'Bisakah Anda membiarkan diri Anda memiliki tujuan itu sekarang?', type: 'decision' },
      { id: '5', question: 'Bayangkan tujuan itu tercapai. Adakah penolakan (resistance) yang muncul?', type: 'reflection' },
      { id: '6', question: 'Bisakah Anda melepaskan penolakan itu?', type: 'decision' }
    ]
  },
  {
    id: 'general',
    title: 'Pelepasan Umum (General Release)',
    description: 'Untuk stres sehari-hari atau kecemasan umum.',
    steps: [
      { id: '1', question: 'Apa yang sedang Anda rasakan saat ini?', type: 'reflection' },
      { id: '2', question: 'Bisakah Anda menyambut perasaan itu?', type: 'decision' },
      { id: '3', question: 'Bisakah Anda membiarkannya pergi?', type: 'decision' },
      { id: '4', question: 'Maukah Anda?', type: 'decision' },
      { id: '5', question: 'Kapan?', type: 'action' }
    ]
  }
];

export const PartnerSession: React.FC = () => {
  const [selectedScript, setSelectedScript] = useState<PartnerScript | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const handleStart = (script: PartnerScript) => {
    setSelectedScript(script);
    setCurrentStep(0);
  };

  const handleBack = () => {
    setSelectedScript(null);
    setCurrentStep(0);
  };

  const handleNext = () => {
    if (selectedScript && currentStep < selectedScript.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Loop back to start of script for repetition (common in Sedona)
      setCurrentStep(0); 
    }
  };

  if (!selectedScript) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">Mode Fasilitator</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Gunakan mode ini untuk membantu teman, keluarga, atau klien Anda melakukan pelepasan. 
            Anda akan membacakan skrip, mereka yang menjawab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARTNER_SCRIPTS.map(script => (
            <button
              key={script.id}
              onClick={() => handleStart(script)}
              className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all text-left group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {script.id === 'cleanup' ? <Heart size={24} /> : script.id === 'goal' ? <Shield size={24} /> : <Users size={24} />}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{script.title}</h3>
              <p className="text-slate-500 text-sm flex-1">{script.description}</p>
              <div className="mt-4 flex items-center text-indigo-600 font-medium text-sm">
                Mulai Sesi <ChevronRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const step = selectedScript.steps[currentStep];
  const progress = ((currentStep + 1) / selectedScript.steps.length) * 100;

  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col">
      <button 
        onClick={handleBack}
        className="self-start flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-6 font-medium"
      >
        <ArrowLeft size={18} /> Kembali ke Menu
      </button>

      <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
        {/* Progress Bar */}
        <div className="h-2 bg-slate-100 w-full">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center items-center text-center">
          <div className="mb-8">
            <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
              Pertanyaan untuk Partner
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif text-slate-800 leading-tight mb-8">
            "{step.question}"
          </h2>

          <p className="text-slate-400 italic mb-12">
            (Tunggu jawaban partner. Jika mereka macet, minta mereka untuk sekadar "menyambut" apa pun yang muncul.)
          </p>

          <div className="w-full max-w-xs space-y-4">
            <button
              onClick={handleNext}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
            >
              Lanjut
            </button>
            {currentStep === selectedScript.steps.length - 1 && (
               <button
               onClick={() => setCurrentStep(0)}
               className="w-full text-slate-500 hover:text-indigo-600 py-2 text-sm flex items-center justify-center gap-2"
             >
               <RefreshCcw size={14} /> Ulangi Skrip dari Awal
             </button>
            )}
          </div>
        </div>

        <div className="bg-slate-50 p-4 text-center text-slate-400 text-xs border-t border-slate-100">
          Skrip: {selectedScript.title} • Langkah {currentStep + 1} dari {selectedScript.steps.length}
        </div>
      </div>
    </div>
  );
};
