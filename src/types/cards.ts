export type LangMode = 'fi' | 'bilingual' | 'uk';
export type UiLang = 'uk' | 'fi';
export type CardType = 'disease' | 'pharmacology' | 'calculation' | 'core';
export type MasteryStatus = 'new' | 'hard' | 'review' | 'mastered';
export type AppTab = 'catalog' | 'flashcards' | 'quiz';
export type CardSectionKey = 'whatHappens' | 'middle' | 'actions' | 'alert';

export type CategoryId =
  | 'peruskortti'
  | 'hengitys'
  | 'verenkierto'
  | 'neurologia'
  | 'umpieritys'
  | 'munuaiset'
  | 'reuma_allergia'
  | 'kirurgia'
  | 'ruoansulatus'
  | 'tuki_liikunta'
  | 'syopataudit'
  | 'verisairaudet'
  | 'farmakologia'
  | 'laskuesimerkki';

export type IconKey =
  | 'heart'
  | 'heart-ecg'
  | 'lungs'
  | 'brain'
  | 'pancreas'
  | 'kidney'
  | 'stomach'
  | 'liver'
  | 'intestine'
  | 'bone'
  | 'joint'
  | 'skin'
  | 'blood'
  | 'cancer'
  | 'pill'
  | 'syringe'
  | 'iv-drip'
  | 'stethoscope'
  | 'clipboard'
  | 'water'
  | 'thermometer'
  | 'oximeter'
  | 'bp-cuff'
  | 'pulse'
  | 'dyspnea'
  | 'edema'
  | 'fatigue'
  | 'weight'
  | 'cough'
  | 'mucus'
  | 'thirst'
  | 'urination'
  | 'wound'
  | 'confusion'
  | 'restless'
  | 'sleep'
  | 'hallucination'
  | 'nausea'
  | 'constipation'
  | 'pain'
  | 'fever'
  | 'bleeding'
  | 'rash'
  | 'dizziness'
  | 'paralysis'
  | 'seizure'
  | 'calculator'
  | 'alert'
  | 'shield'
  | 'oxygen'
  | 'thyroid'
  | 'apple'
  | 'clock'
  | 'eye'
  | 'hands'
  | 'bandage'
  | 'bone-break'
  | 'cells';

export interface BilingualText {
  fi: string;
  uk: string;
}

export interface SymptomChip {
  icon: IconKey;
  label: BilingualText;
}

export interface CoreMetric {
  icon: IconKey;
  label: BilingualText;
  value: BilingualText;
}

export interface CalculationDetails {
  problem: BilingualText;
  formula: string;
  steps: BilingualText[];
  answerDisplay: string;
  numericAnswer: number;
  unit: string;
  tolerance?: number;
}

export interface StudyCard {
  id: string;
  number: number;
  categoryId: CategoryId;
  cardType: CardType;
  title: BilingualText;
  subtitle: BilingualText;
  mainIcon: IconKey;
  actionIcon: IconKey;
  whatHappens: {
    heading?: BilingualText;
    bullets: BilingualText[];
  };
  symptoms?: SymptomChip[];
  coreMetrics?: CoreMetric[];
  calculation?: CalculationDetails;
  nursingActions: BilingualText[];
  alert: BilingualText;
}

export interface CategoryMeta {
  id: CategoryId;
  badge: BilingualText;
  name: BilingualText;
  icon: IconKey;
  accent: string;
  cardType: CardType;
}

export interface CardProgress {
  status: MasteryStatus;
  reviewCount: number;
  lastReviewedAt: number;
  starred: boolean;
}

export interface StudyProgressState {
  cards: Record<string, CardProgress>;
  stats: {
    totalReviewed: number;
    quizBestScore: number;
    quizzesCompleted: number;
    streakDays: number;
    lastStudyDate: string;
  };
}
