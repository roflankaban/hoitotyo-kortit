import { CategoryId, CategoryMeta } from '../types/cards';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'peruskortti',
    badge: { fi: 'PERUSKORTTI', uk: 'БАЗОВА КАРТКА' },
    name: { fi: 'Peruskortit', uk: 'Базові основи' },
    icon: 'stethoscope',
    accent: '#E53935',
    cardType: 'core',
  },
  {
    id: 'hengitys',
    badge: { fi: 'HENGITYS', uk: 'ДИХАННЯ' },
    name: { fi: 'Keuhkosairaudet', uk: 'Хвороби легень' },
    icon: 'lungs',
    accent: '#0288D1',
    cardType: 'disease',
  },
  {
    id: 'verenkierto',
    badge: { fi: 'VERENKIERTO', uk: 'КРОВООБІГ' },
    name: { fi: 'Sydän- ja verisuoni', uk: 'Серце і судини' },
    icon: 'heart',
    accent: '#D32F2F',
    cardType: 'disease',
  },
  {
    id: 'neurologia',
    badge: { fi: 'NEUROLOGIA', uk: 'НЕВРОЛОГІЯ' },
    name: { fi: 'Neurologia', uk: 'Неврологія' },
    icon: 'brain',
    accent: '#7B1FA2',
    cardType: 'disease',
  },
  {
    id: 'umpieritys',
    badge: { fi: 'UMPIERITYS', uk: 'ЕНДОКРИНОЛОГІЯ' },
    name: { fi: 'Diabetes & kilpirauhanen', uk: 'Діабет і щитоподібна' },
    icon: 'pancreas',
    accent: '#EF6C00',
    cardType: 'disease',
  },
  {
    id: 'munuaiset',
    badge: { fi: 'MUNUAISET', uk: 'НИРКИ' },
    name: { fi: 'Munuaissairaudet', uk: 'Хвороби нирок' },
    icon: 'kidney',
    accent: '#C2185B',
    cardType: 'disease',
  },
  {
    id: 'reuma_allergia',
    badge: { fi: 'REUMA & ALLERGIA', uk: 'РЕВМА І АЛЕРГІЯ' },
    name: { fi: 'Reuma, allergia & iho', uk: 'Ревма, алергія, шкіра' },
    icon: 'joint',
    accent: '#00897B',
    cardType: 'disease',
  },
  {
    id: 'kirurgia',
    badge: { fi: 'KIRURGIA', uk: 'ХІРУРГІЯ' },
    name: { fi: 'Kirurginen hoitotyö', uk: 'Хірургічний догляд' },
    icon: 'bandage',
    accent: '#3949AB',
    cardType: 'disease',
  },
  {
    id: 'ruoansulatus',
    badge: { fi: 'RUOANSULATUS', uk: 'ТРАВЛЕННЯ' },
    name: { fi: 'Ruoansulatuselimistö', uk: 'Органи травлення' },
    icon: 'stomach',
    accent: '#558B2F',
    cardType: 'disease',
  },
  {
    id: 'tuki_liikunta',
    badge: { fi: 'TUKI & LIIKUNTA', uk: 'ОПОРНО-РУХОВА' },
    name: { fi: 'Tuki- ja liikuntaelin', uk: 'Кістки і суглоби' },
    icon: 'bone',
    accent: '#6D4C41',
    cardType: 'disease',
  },
  {
    id: 'syopataudit',
    badge: { fi: 'SYÖPÄTAUDIT', uk: 'ОНКОЛОГІЯ' },
    name: { fi: 'Syöpää sairastavan hoito', uk: 'Онкологічні хвороби' },
    icon: 'cancer',
    accent: '#AD1457',
    cardType: 'disease',
  },
  {
    id: 'verisairaudet',
    badge: { fi: 'VERISAIRAUDET', uk: 'ГЕМАТОЛОГІЯ' },
    name: { fi: 'Verisairaudet', uk: 'Хвороби крові' },
    icon: 'blood',
    accent: '#B71C1C',
    cardType: 'disease',
  },
  {
    id: 'farmakologia',
    badge: { fi: 'FARMAKOLOGIA', uk: 'ФАРМАКОЛОГІЯ' },
    name: { fi: 'Lääkekortit', uk: 'Картки ліків' },
    icon: 'pill',
    accent: '#1565C0',
    cardType: 'pharmacology',
  },
  {
    id: 'laskuesimerkki',
    badge: { fi: 'LASKUESIMERKKI', uk: 'РОЗРАХУНОК' },
    name: { fi: 'Lääkelaskut', uk: 'Клінічні розрахунки' },
    icon: 'calculator',
    accent: '#2E7D32',
    cardType: 'calculation',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);
