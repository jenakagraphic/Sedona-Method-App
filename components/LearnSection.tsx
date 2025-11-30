
import React, { useState } from 'react';
import { BookOpen, Hand, ArrowDown, Lightbulb, HelpCircle, GripHorizontal, Eye, Sun, Wind } from 'lucide-react';
import { LEARN_FAQS } from '../constants';

export const LearnSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'basics' | 'pen_analogy' | 'wants' | 'awareness' | 'faq'>('basics');

  // Pen Analogy State
  const [isHoldingPen, setIsHoldingPen] = useState(true);

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Pusat Pembelajaran Sedona</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Memahami fondasi adalah kunci. Jika Anda baru di sini, mulailah dari "Analogi Pena" untuk merasakan apa itu "Melepaskan" secara nyata.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <button
          onClick={() => setActiveTab('basics')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'basics' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          Konsep Dasar
        </button>
        <button
          onClick={() => setActiveTab('pen_analogy')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'pen_analogy' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          <Hand size={14} /> Simulasi Pena
        </button>
        <button
          onClick={() => setActiveTab('wants')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'wants' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          4 Keinginan Dasar
        </button>
        <button
          onClick={() => setActiveTab('awareness')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'awareness' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          <Eye size={14} /> Kesadaran (Inti)
        </button>
        <button
          onClick={() => setActiveTab('faq')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'faq' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          Tanya Jawab (FAQ)
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10 min-h-[400px]">
        
        {/* BASICS */}
        {activeTab === 'basics' && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-serif text-slate-800">Apa itu Metode Sedona?</h3>
            <p className="text-slate-600 leading-relaxed">
              Metode Sedona adalah teknik sederhana untuk melepaskan emosi negatif (seperti marah, takut, sedih) saat itu juga. 
              Ini bukan tentang "memperbaiki" diri Anda, tapi tentang <strong>membuang beban</strong> yang menutupi kebahagiaan alami Anda.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                  <GripHorizontal size={18}/> Holding On (Bertahan)
                </h4>
                <p className="text-sm text-slate-700">
                  Secara tidak sadar, kita menggenggam masalah kita. Kita pikir merenung dan khawatir akan menyelesaikan masalah. 
                  Ini seperti menahan napas; melelahkan dan menyakitkan.
                </p>
              </div>
              <div className="bg-teal-50 p-6 rounded-xl border border-teal-100">
                <h4 className="font-bold text-teal-800 mb-2 flex items-center gap-2">
                  <ArrowDown size={18}/> Letting Go (Melepaskan)
                </h4>
                <p className="text-sm text-slate-700">
                  Ini adalah kemampuan alami. Sama seperti Anda membuang sampah atau menghembuskan napas. 
                  Ketika Anda melepaskan perasaan, pikiran menjadi jernih dan solusi muncul.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PEN ANALOGY - INTERACTIVE */}
        {activeTab === 'pen_analogy' && (
          <div className="flex flex-col items-center text-center animate-fade-in space-y-8">
            <h3 className="text-2xl font-serif text-slate-800">Analogi Pena (The Pen Analogy)</h3>
            <p className="text-slate-600 max-w-lg">
              Bayangkan sebuah pena adalah "Masalah" atau "Emosi" Anda. 
              Tangan Anda adalah "Kesadaran" atau "Usus" Anda.
            </p>

            <div className="relative w-64 h-64 bg-slate-50 rounded-full border-4 border-slate-100 flex items-center justify-center overflow-hidden">
              <div className={`transition-all duration-500 transform ${isHoldingPen ? 'translate-y-0 scale-100' : 'translate-y-32 rotate-45 opacity-50'}`}>
                {/* Simple Pen Graphic */}
                <div className="w-4 h-32 bg-indigo-600 rounded-full shadow-lg relative mx-auto">
                  <div className="absolute top-0 w-full h-8 bg-indigo-800 rounded-t-full"></div>
                  <div className="absolute bottom-4 w-1 h-12 bg-white/20 left-1 rounded-full"></div>
                </div>
                {/* Hand Graphic Simplified */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-8 border-slate-800 rounded-full transition-all duration-300 ${isHoldingPen ? 'scale-75 border-slate-800' : 'scale-110 border-slate-300 opacity-50'}`}></div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-medium text-lg text-slate-800">
                {isHoldingPen 
                  ? "Anda sedang MENGGENGGAM (Holding On) pena itu dengan erat." 
                  : "Anda telah MELEPASKAN (Letting Go) pena itu."}
              </p>
              
              <button
                onClick={() => setIsHoldingPen(!isHoldingPen)}
                className={`px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 ${
                  isHoldingPen 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {isHoldingPen ? 'Lepaskan Pena!' : 'Ambil Pena Kembali'}
              </button>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg text-sm text-yellow-800 border border-yellow-200 max-w-xl">
              <strong>Pelajaran:</strong> Anda bukanlah pena itu. Pena itu hanya menempel pada Anda karena Anda memegangnya. 
              Begitu juga dengan emosi (marah, sedih). Anda bukan emosi itu. Anda hanya memegangnya. Anda bisa menjatuhkannya semudah menjatuhkan pena.
            </div>
          </div>
        )}

        {/* 4 WANTS */}
        {activeTab === 'wants' && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-serif text-slate-800 text-center mb-6">Di Balik Layar Emosi</h3>
            <p className="text-slate-600 text-center max-w-2xl mx-auto mb-8">
              Setiap emosi negatif sebenarnya didorong oleh salah satu dari 4 Keinginan Dasar (Basic Wants). 
              Jika Anda melepaskan akarnya, emosinya akan hilang.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-indigo-100 bg-indigo-50 hover:shadow-md transition-all">
                <div className="font-bold text-indigo-800 mb-2">1. Ingin Mengontrol (Control)</div>
                <p className="text-sm text-slate-600 mb-2">Ingin situasi berjalan sesuai keinginan kita. Ingin mengubah orang lain.</p>
                <div className="text-xs text-indigo-600 bg-white p-2 rounded border border-indigo-100 italic">
                  Contoh: Marah saat macet, frustrasi saat anak tidak menurut.
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-pink-100 bg-pink-50 hover:shadow-md transition-all">
                <div className="font-bold text-pink-800 mb-2">2. Ingin Persetujuan (Approval)</div>
                <p className="text-sm text-slate-600 mb-2">Ingin disukai, diperhatikan, atau dicintai. Takut ditolak.</p>
                <div className="text-xs text-pink-600 bg-white p-2 rounded border border-pink-100 italic">
                  Contoh: Sedih saat dikritik, "People pleasing", pamer prestasi.
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50 hover:shadow-md transition-all">
                <div className="font-bold text-blue-800 mb-2">3. Ingin Keamanan (Security)</div>
                <p className="text-sm text-slate-600 mb-2">Ingin bertahan hidup, aman, dan nyaman. Takut akan bahaya/masa depan.</p>
                <div className="text-xs text-blue-600 bg-white p-2 rounded border border-blue-100 italic">
                  Contoh: Cemas tentang uang, takut sakit, menghindari risiko.
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-purple-100 bg-purple-50 hover:shadow-md transition-all">
                <div className="font-bold text-purple-800 mb-2">4. Ingin Terpisah (Separation)</div>
                <p className="text-sm text-slate-600 mb-2">Ingin menjadi "spesial", lebih baik dari orang lain, atau menyendiri.</p>
                <div className="text-xs text-purple-600 bg-white p-2 rounded border border-purple-100 italic">
                  Contoh: Sombong, merasa "tidak ada yang mengerti saya", menarik diri.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* KESADARAN (AWARENESS) */}
        {activeTab === 'awareness' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center">
              <h3 className="text-2xl font-serif text-slate-800 mb-4">Siapa yang Merasakan?</h3>
              <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Puncak dari Metode Sedona adalah menyadari bahwa <strong>Anda bukanlah perasaan, pikiran, atau tubuh Anda.</strong> 
                Anda adalah Kesadaran (Awareness) yang mengamati semua itu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Konsep */}
              <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-sky-600 mb-4 shadow-sm">
                  <Sun size={20} />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Layar & Film</h4>
                <p className="text-sm text-slate-600">
                  Bayangkan bioskop. Film (emosi, drama hidup) terus berubah di layar. Terkadang filmnya sedih, kadang bahagia. 
                  Tapi <strong>Layar Putih</strong> (Kesadaran Anda) di belakangnya tidak pernah berubah, tidak pernah terluka, dan tidak pernah ternoda oleh film.
                  <br/><br/>
                  Anda adalah Layarnya, bukan Filmnya.
                </p>
              </div>

              {/* Card 2: Latihan */}
              <div className="bg-violet-50 p-6 rounded-2xl border border-violet-100">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-violet-600 mb-4 shadow-sm">
                  <Eye size={20} />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Latihan: "Apakah Saya Sadar?"</h4>
                <p className="text-sm text-slate-600 mb-2">
                  Coba latihan sederhana ini sekarang:
                </p>
                <ol className="list-decimal list-inside text-sm text-slate-700 space-y-2">
                  <li>Tarik napas. Sadari bahwa Anda sedang bernapas.</li>
                  <li>Tanya: "Siapa yang menyadari napas ini?" (Jawabannya: Saya).</li>
                  <li>Tanya: "Apakah 'Saya' ini sadar?"</li>
                  <li>Berhenti sejenak. Rasakan keberadaan "Sadar" itu sendiri. Itu hening dan damai.</li>
                </ol>
              </div>

              {/* Card 3: Maintenance */}
              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                  <Wind size={20} />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Menjaga Kesadaran</h4>
                <p className="text-sm text-slate-600">
                  Bagaimana menjaganya? <strong>Jangan berusaha menahannya.</strong> Kesadaran selalu ada, seperti langit selalu ada di balik awan.
                  <br/><br/>
                  Saat Anda stres, alih-alih fokus pada "Awan" (masalah), cukup "bersantai" kembali menjadi "Langit" (pengamat). 
                  Tanya: "Bisakah saya beristirahat sebagai kesadaran saat ini?"
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
              <p className="text-slate-700 italic font-medium">
                "Perasaan datang dan pergi. Tapi 'Anda' yang menyadari perasaan itu selalu tetap ada."
              </p>
              <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">— Lester Levenson</p>
            </div>
          </div>
        )}

        {/* FAQ */}
        {activeTab === 'faq' && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-2xl font-serif text-slate-800 text-center mb-6">Pertanyaan Umum</h3>
            
            {LEARN_FAQS.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 p-4 font-semibold text-slate-800 flex gap-3 items-start">
                  <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  {faq.question}
                </div>
                <div className="p-4 text-slate-600 text-sm leading-relaxed bg-white border-t border-slate-100">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
