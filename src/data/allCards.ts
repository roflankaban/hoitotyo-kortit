import { StudyCard } from '../types/cards';
import { CORE_CARDS } from './decks/core';
import { RESPIRATORY_CARDS } from './decks/respiratory';
import { CARDIOVASCULAR_CARDS } from './decks/cardiovascular';
import { NEUROLOGY_CARDS } from './decks/neurology';
import { ENDOCRINE_RENAL_CARDS } from './decks/endocrineRenal';
import { RHEUMA_ALLERGY_SURGERY_CARDS } from './decks/rheumaAllergySurgery';
import { GASTRO_MSK_CARDS } from './decks/gastroMsk';
import { ONCOLOGY_HEMATOLOGY_CARDS } from './decks/oncologyHematology';
import { PHARMACOLOGY_CARDS } from './decks/pharmacology';
import { CALCULATION_CARDS } from './decks/calculations';

export const ALL_CARDS: StudyCard[] = [
  ...CORE_CARDS,
  ...RESPIRATORY_CARDS,
  ...CARDIOVASCULAR_CARDS,
  ...NEUROLOGY_CARDS,
  ...ENDOCRINE_RENAL_CARDS,
  ...RHEUMA_ALLERGY_SURGERY_CARDS,
  ...GASTRO_MSK_CARDS,
  ...ONCOLOGY_HEMATOLOGY_CARDS,
  ...PHARMACOLOGY_CARDS,
  ...CALCULATION_CARDS,
];

export const CARD_MAP: Record<string, StudyCard> = ALL_CARDS.reduce(
  (acc, card) => {
    acc[card.id] = card;
    return acc;
  },
  {} as Record<string, StudyCard>
);
