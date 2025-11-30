
export enum EmotionalState {
  Apathy = 'Apathy (Apatis)',
  Grief = 'Grief (Kesedihan)',
  Fear = 'Fear (Ketakutan)',
  Lust = 'Lust (Nafsu/Keinginan)',
  Anger = 'Anger (Kemarahan)',
  Pride = 'Pride (Kebanggaan/Sombong)',
  Courage = 'Courage (Keberanian)',
  Acceptance = 'Acceptance (Penerimaan)',
  Peace = 'Peace (Kedamaian)'
}

export enum BasicWant {
  Approval = 'Ingin Persetujuan/Cinta',
  Control = 'Ingin Mengontrol',
  Security = 'Ingin Keamanan/Bertahan Hidup',
  Separation = 'Ingin Terpisah/Menjadi Satu'
}

export interface ReleaseStep {
  id: string;
  question: string;
  subText?: string;
  type: 'reflection' | 'decision' | 'action' | 'deep_dive';
  options?: { label: string; value: string }[];
}

export type TabView = 'home' | 'learn' | 'release' | 'partner' | 'holistic' | 'map' | 'tools';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface PartnerScript {
  id: string;
  title: string;
  description: string;
  steps: ReleaseStep[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
