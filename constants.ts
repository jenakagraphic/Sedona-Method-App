
import { EmotionalState, BasicWant, ReleaseStep, FAQItem } from './types';

export const AGFLAP_SCALE = [
  {
    state: EmotionalState.Peace,
    energy: 'Sangat Tinggi',
    description: 'Kesempurnaan, keesaan. "Saya utuh."',
    color: 'bg-blue-100 border-blue-300'
  },
  {
    state: EmotionalState.Acceptance,
    energy: 'Tinggi',
    description: 'Menikmati segalanya apa adanya. Tidak perlu mengubah apapun.',
    color: 'bg-teal-100 border-teal-300'
  },
  {
    state: EmotionalState.Courage,
    energy: 'Tinggi',
    description: 'Kemauan bertindak. "Saya bisa." Fleksibel.',
    color: 'bg-green-100 border-green-300'
  },
  {
    state: EmotionalState.Pride,
    energy: 'Sedang (Kaku)',
    description: 'Status quo. "Saya tahu lebih baik."',
    color: 'bg-orange-100 border-orange-300'
  },
  {
    state: EmotionalState.Anger,
    energy: 'Sedang (Meledak)',
    description: 'Ingin menyerang/menghancurkan. "Saya harus."',
    color: 'bg-red-100 border-red-300'
  },
  {
    state: EmotionalState.Lust,
    energy: 'Rendah (Obsesif)',
    description: 'Menginginkan kepemilikan. "Saya ingin."',
    color: 'bg-yellow-100 border-yellow-300'
  },
  {
    state: EmotionalState.Fear,
    energy: 'Rendah (Paralisis)',
    description: 'Ingin menyerang tapi takut. "Bagaimana jika?"',
    color: 'bg-purple-100 border-purple-300'
  },
  {
    state: EmotionalState.Grief,
    energy: 'Sangat Rendah',
    description: 'Minta tolong. "Saya tidak bisa." Kehilangan.',
    color: 'bg-indigo-100 border-indigo-300'
  },
  {
    state: EmotionalState.Apathy,
    energy: 'Mati/Hampir Nol',
    description: 'Keinginan mati. "Apa gunanya?"',
    color: 'bg-gray-200 border-gray-400'
  }
];

export const BASIC_RELEASE_STEPS: ReleaseStep[] = [
  {
    id: 'step1',
    question: 'Fokus pada masalah Anda, apa yang Anda rasakan?',
    type: 'reflection'
  },
  {
    id: 'step2',
    question: 'Bisakah Anda menyambut perasaan ini?',
    type: 'decision'
  },
  {
    id: 'step3',
    question: 'Bisakah Anda melepaskannya?',
    type: 'decision'
  },
  {
    id: 'step4',
    question: 'Maukah Anda?',
    type: 'decision'
  },
  {
    id: 'step5',
    question: 'Kapan?',
    type: 'action'
  }
];

export const LEARN_FAQS: FAQItem[] = [
  {
    question: "Apakah 'melepaskan' berarti saya pasrah/menyerah?",
    answer: "Tidak. Melepaskan (Releasing) berbeda dengan menyerah (Giving up). Menyerah adalah emosi Apatis (energi rendah). Melepaskan adalah membuang beban emosi negatif sehingga Anda bisa bertindak dengan Keberanian (energi tinggi) dan pikiran jernih. Anda tetap bertindak, tapi tanpa kecemasan."
  },
  {
    question: "Bagaimana jika perasaan itu kembali lagi?",
    answer: "Itu wajar. Kita memiliki lapisan emosi seperti bawang. Setiap kali Anda melepaskan, Anda membuang satu lapisan. Jika perasaan kembali, itu hanyalah sisa-sisanya. Cukup lepaskan lagi. Jangan menghukum diri sendiri."
  },
  {
    question: "Saya tidak merasakan apa-apa / Saya merasa datar.",
    answer: "Rasa 'datar' atau 'kosong' seringkali adalah Apatis (Apathy) atau penekanan (suppression). Cobalah bertanya: 'Bisakah saya melepaskan perasaan kosong/datar ini?' Jika Anda merasa buntu, tanyakan: 'Apakah saya ingin mengubah situasi ini?' lalu lepaskan keinginan untuk mengubahnya."
  },
  {
    question: "Apakah saya harus tahu 'kenapa' saya merasakan ini?",
    answer: "Tidak. Menganalisis 'kenapa' seringkali justru menahan perasaan itu lebih lama (Holding On). Metode Sedona berfokus pada 'bagaimana' membuangnya SEKARANG, bukan menganalisis masa lalu."
  }
];

export const AI_SYSTEM_INSTRUCTION = `
Anda adalah fasilitator ahli Metode Sedona. Tugas Anda membimbing pengguna melalui proses "Releasing".
Gaya: Tenang, mendukung, langsung. JANGAN beri nasihat medis/psikologis.
Proses:
1. Identifikasi perasaan pengguna SEKARANG.
2. Tanya pertanyaan dasar: "Bisakah menyambut?", "Bisakah melepas?", "Maukah?", "Kapan?".
3. Jika macet, tanya: "Apakah ingin mengubah perasaan ini?".
4. Gali ke 4 Keinginan Dasar (Approval, Control, Security, Separation).
5. Arahkan kembali ke momen SEKARANG.
`;
