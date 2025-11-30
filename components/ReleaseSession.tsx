
import React, { useState, useRef, useEffect } from 'react';
import { generateFacilitatorResponse } from '../services/gemini';
import { ChatMessage, BasicWant } from '../types';
import { Send, RefreshCw, Play, ArrowRight, CheckCircle2 } from 'lucide-react';

const DEEP_DIVE_STEPS = [
  {
    id: 'feel',
    question: 'Fokus pada masalah Anda. Apa yang Anda rasakan SAAT INI?',
    subText: 'Jangan masuk ke cerita masa lalu. Hanya rasakan energinya sekarang.',
    type: 'reflection'
  },
  {
    id: 'welcome',
    question: 'Bisakah Anda menyambut perasaan ini sepenuhnya?',
    subText: 'Berikan ruang. Jangan menekannya. Biarkan ia ada.',
    type: 'decision'
  },
  {
    id: 'root_cause',
    question: 'Gali lebih dalam. Apakah perasaan ini datang dari keinginan untuk:',
    subText: 'Pilih satu yang paling kuat.',
    type: 'deep_dive',
    options: [
      { label: 'Mengontrol (Control)', value: BasicWant.Control },
      { label: 'Persetujuan / Cinta (Approval)', value: BasicWant.Approval },
      { label: 'Keamanan (Security)', value: BasicWant.Security },
      { label: 'Terpisah / Menjadi Satu (Separation)', value: BasicWant.Separation }
    ]
  },
  {
    id: 'release_want',
    question: 'Bisakah Anda melepaskan keinginan untuk [WANT] tersebut?',
    subText: 'Bukan melepaskan orangnya atau situasinya, tapi melepaskan rasa "kekurangan" di batin Anda.',
    type: 'decision'
  },
  {
    id: 'would_when',
    question: 'Maukah Anda? Kapan?',
    subText: 'Ini hanya sebuah keputusan.',
    type: 'action'
  }
];

export const ReleaseSession: React.FC = () => {
  const [mode, setMode] = useState<'manual' | 'ai'>('manual');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedWant, setSelectedWant] = useState<string>('');
  
  // AI State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { role: 'model', text: 'Halo. Saya mode Deep Dive AI. Ceritakan apa yang mengganggu Anda, dan kita akan melacaknya hingga ke akar keinginan (Wants).' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleNext = () => {
    if (stepIndex < DEEP_DIVE_STEPS.length - 1) {
      setStepIndex(prev => prev + 1);
    } else {
      setStepIndex(0);
      setSelectedWant('');
    }
  };

  const handleWantSelect = (want: string) => {
    setSelectedWant(want);
    handleNext();
  };

  const renderCurrentStep = () => {
    const step = DEEP_DIVE_STEPS[stepIndex];
    let questionText = step.question;
    
    if (step.id === 'release_want') {
        questionText = questionText.replace('[WANT]', selectedWant || 'itu');
    }

    return (
      <div className="flex flex-col items-center w-full animate-fade-in">
        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6 bg-indigo-50 px-3 py-1 rounded-full">
          Langkah {stepIndex + 1}: {step.id.replace('_', ' ')}
        </h3>
        
        <p className="text-2xl md:text-3xl font-serif font-medium text-slate-800 leading-tight mb-4">
          {questionText}
        </p>
        
        {step.subText && (
          <p className="text-slate-500 text-sm mb-10 italic">
            "{step.subText}"
          </p>
        )}

        {step.type === 'deep_dive' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            {step.options?.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleWantSelect(opt.value)}
                className="p-4 border border-slate-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition-all text-left group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-indigo-700 block">{opt.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex gap-4">
             <button
              onClick={handleNext}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-10 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              {stepIndex === DEEP_DIVE_STEPS.length - 1 ? 'Selesai / Ulangi' : 'Ya / Lanjut'}
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    );
  };

  // AI Logic
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const newMessage: ChatMessage = { role: 'user', text: input };
    setChatHistory(prev => [...prev, newMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await generateFacilitatorResponse(chatHistory, input);
      setChatHistory(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'model', text: 'Koneksi terputus. Coba lagi.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Deep Dive Release</h2>
            <p className="text-slate-500 text-sm">Gali hingga ke akar keinginan (Basic Wants).</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
            onClick={() => setMode('manual')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'manual' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`}
            >
            Manual
            </button>
            <button
            onClick={() => setMode('ai')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'ai' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`}
            >
            AI Assistant
            </button>
        </div>
      </div>

      {mode === 'manual' ? (
        <div className="flex-1 flex flex-col justify-center items-center bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200 text-center min-h-[500px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          {renderCurrentStep()}
          
          <button
              onClick={() => setStepIndex(0)}
              className="absolute bottom-6 left-6 text-slate-400 hover:text-slate-600 text-xs flex items-center gap-1"
            >
              <RefreshCw size={12} /> Reset
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden h-[600px]">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
               <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100" />
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200" />
               </div>
             </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ketik perasaan Anda..."
                className="flex-1 p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              />
              <button onClick={handleSendMessage} disabled={isLoading} className="p-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
