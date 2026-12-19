import React from 'react';
import { IconKey } from '../types/cards';

interface MedicalIconProps {
  name: IconKey;
  size?: number;
  className?: string;
}

const S = '#243447'; // crisp outline stroke matching card illustrations

const renderIcon = (name: IconKey): React.ReactNode => {
  switch (name) {
    case 'heart':
      return (
        <g stroke={S} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 14 C20 6 26 4 27 12" fill="#42A5F5" />
          <path d="M32 13 C33 5 40 6 39 14" fill="#EF5350" />
          <path d="M19 18 C13 18 11 26 15 33 C18 39 27 49 32 52 C37 49 46 39 49 33 C53 26 51 18 45 18 C40 18 37 21 32 25 C27 21 24 18 19 18 Z" fill="#EF5350" />
          <path d="M32 25 C28 31 28 43 32 52 C37 49 46 39 49 33 C53 26 51 18 45 18 C40 18 37 21 32 25 Z" fill="#E53935" />
          <path d="M18 26 C18 22 21 21 23 22" stroke="#FFCDD2" fill="none" strokeWidth="2.2" />
          <path d="M15 31 L22 31 L26 25 L31 39 L36 29 L40 31 L48 31" stroke="#FFFFFF" fill="none" strokeWidth="2.4" />
        </g>
      );

    case 'heart-ecg':
      return (
        <g stroke={S} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="13" width="48" height="36" rx="7" fill="#1E293B" />
          <rect x="13" y="18" width="38" height="24" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <path d="M14 31 L22 31 L25 23 L29 38 L34 20 L38 34 L41 31 L50 31" stroke="#4ADE80" fill="none" strokeWidth="2.6" />
          <circle cx="20" cy="45" r="2" fill="#EF5350" stroke="none" />
          <circle cx="27" cy="45" r="2" fill="#FACC15" stroke="none" />
          <circle cx="34" cy="45" r="2" fill="#4ADE80" stroke="none" />
        </g>
      );

    case 'lungs':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M29 10 L35 10 L35 24 L32 26 L29 24 Z" fill="#90CAF9" />
          <path d="M29 14 H35 M29 18 H35 M29 22 H35" stroke={S} strokeWidth="1.8" />
          <path d="M29 25 C22 20 12 24 11 36 C10 47 16 53 23 50 C28 48 29 41 29 32 Z" fill="#F48FB1" />
          <path d="M35 25 C42 20 52 24 53 36 C54 47 48 53 41 50 C36 48 35 41 35 32 Z" fill="#EC407A" />
          <path d="M29 27 C24 30 21 35 19 41 M23 33 L18 33" stroke="#FCE4EC" fill="none" strokeWidth="2" />
          <path d="M35 27 C40 30 43 35 45 41 M41 33 L46 33" stroke="#FCE4EC" fill="none" strokeWidth="2" />
        </g>
      );

    case 'brain':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 14 C23 12 15 17 15 26 C11 29 12 38 18 41 C20 47 28 48 32 45 Z" fill="#CE93D8" />
          <path d="M32 14 C41 12 49 17 49 26 C53 29 52 38 46 41 C44 47 36 48 32 45 Z" fill="#AB47BC" />
          <path d="M22 22 C25 20 28 24 25 27 M20 31 C24 29 27 33 24 36 M22 39 C26 39 28 42 27 44" stroke="#F3E5F5" fill="none" strokeWidth="2" />
          <path d="M42 22 C39 20 36 24 39 27 M44 31 C40 29 37 33 40 36 M42 39 C38 39 36 42 37 44" stroke="#F3E5F5" fill="none" strokeWidth="2" />
          <rect x="29" y="44" width="6" height="9" rx="2" fill="#E1BEE7" />
        </g>
      );

    case 'pancreas':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 36 C11 28 19 23 29 24 C39 25 48 21 53 26 C56 30 50 35 42 36 C33 37 22 44 15 41 Z" fill="#FFB74D" />
          <path d="M18 35 C27 33 38 31 48 28" stroke="#FFF3E0" fill="none" strokeWidth="2.5" strokeDasharray="3 3" />
          <circle cx="24" cy="30" r="2.2" fill="#FFF8E1" stroke="none" />
          <circle cx="34" cy="29" r="2" fill="#FFF8E1" stroke="none" />
          <circle cx="43" cy="26" r="2" fill="#FFF8E1" stroke="none" />
          <circle cx="20" cy="48" r="4" fill="#42A5F5" />
          <circle cx="32" cy="49" r="3" fill="#29B6F6" />
          <circle cx="44" cy="47" r="4" fill="#EF5350" />
        </g>
      );

    case 'kidney':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 24 C20 12 10 18 11 33 C12 46 21 51 26 42 C28 38 25 36 25 32 C25 29 28 28 26 24 Z" fill="#EC407A" />
          <path d="M38 24 C44 12 54 18 53 33 C52 46 43 51 38 42 C36 38 39 36 39 32 C39 29 36 28 38 24 Z" fill="#D81B60" />
          <path d="M25 33 H39" stroke="#42A5F5" strokeWidth="3" />
          <path d="M25 36 C28 40 28 46 28 53" stroke="#FFD54F" fill="none" strokeWidth="2.6" />
          <path d="M39 36 C36 40 36 46 36 53" stroke="#FFD54F" fill="none" strokeWidth="2.6" />
        </g>
      );

    case 'stomach':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 9 L31 9 L31 20 C39 18 48 25 47 36 C46 47 34 52 24 47 C15 43 14 33 21 29 C25 27 26 23 26 20 Z" fill="#FFAB91" />
          <path d="M23 47 C18 49 16 53 19 55" fill="none" stroke={S} strokeWidth="3" />
          <path d="M28 33 C33 31 38 34 38 39 C38 43 32 45 27 42" stroke="#FFE0B2" fill="none" strokeWidth="2.4" />
        </g>
      );

    case 'liver':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 24 C14 15 32 13 44 16 C52 18 55 24 51 30 C46 36 35 37 29 41 C21 46 11 42 11 33 Z" fill="#A1887F" />
          <path d="M36 16 C34 24 31 31 28 41" stroke={S} fill="none" strokeWidth="2" />
          <path d="M29 39 C33 42 36 46 34 49 C31 51 27 48 28 43 Z" fill="#66BB6A" />
          <path d="M18 24 C22 21 27 21 31 22" stroke="#D7CCC8" fill="none" strokeWidth="2" />
        </g>
      );

    case 'intestine':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="13" y="13" width="38" height="34" rx="12" fill="#FFCCBC" />
          <path d="M22 23 H42 C45 23 45 29 42 29 H22 C19 29 19 35 22 35 H40 C43 35 43 41 37 41 H32 V52" fill="none" stroke="#E64A19" strokeWidth="4.2" />
          <path d="M22 23 H42 C45 23 45 29 42 29 H22 C19 29 19 35 22 35 H40 C43 35 43 41 37 41 H32 V52" fill="none" stroke="#FF8A65" strokeWidth="2" />
        </g>
      );

    case 'bone':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35 32 32)">
            <path d="M14 26 C8 24 8 31 12 32 C8 33 8 40 14 38 L50 38 C56 40 56 33 52 32 C56 31 56 24 50 26 Z" fill="#F5F5DC" />
            <path d="M20 30 H44" stroke="#E0D8B0" strokeWidth="2" />
          </g>
        </g>
      );

    case 'bone-break':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22 C8 18 13 12 18 16 L28 26 L25 32 L15 24 Z" fill="#FFF8E1" />
          <path d="M52 42 C56 46 51 52 46 48 L36 38 L39 32 L49 40 Z" fill="#FFF8E1" />
          <path d="M30 16 L33 25 L41 21 M23 41 L31 37 L34 46" stroke="#EF5350" fill="none" strokeWidth="2.6" />
          <circle cx="32" cy="32" r="5" fill="#FFCA28" stroke="#EF5350" strokeWidth="2" />
        </g>
      );

    case 'joint':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 10 L40 10 L38 24 C42 26 42 31 32 31 C22 31 22 26 26 24 Z" fill="#FFF8E1" />
          <path d="M26 41 C22 39 22 34 32 34 C42 34 42 39 38 41 L40 54 L24 54 Z" fill="#FFF8E1" />
          <rect x="21" y="29" width="22" height="6" rx="3" fill="#EF5350" opacity="0.85" />
          <path d="M12 32 L18 32 M46 32 L52 32" stroke="#EF5350" strokeWidth="2.8" />
        </g>
      );

    case 'skin':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="18" width="44" height="28" rx="6" fill="#FFCCBC" />
          <rect x="10" y="34" width="44" height="12" rx="4" fill="#F48FB1" />
          <circle cx="24" cy="25" r="4" fill="#EF5350" />
          <circle cx="36" cy="22" r="3" fill="#EF5350" />
          <circle cx="43" cy="28" r="3.5" fill="#EF5350" />
          <circle cx="29" cy="29" r="2.2" fill="#E53935" />
        </g>
      );

    case 'blood':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 9 C32 9 14 29 14 40 C14 50 22 56 32 56 C42 56 50 50 50 40 C50 29 32 9 32 9 Z" fill="#E53935" />
          <path d="M23 39 C23 44 26 48 30 49" stroke="#FFCDD2" fill="none" strokeWidth="3" />
          <circle cx="39" cy="36" r="4" fill="#EF9A9A" opacity="0.6" stroke="none" />
        </g>
      );

    case 'cancer':
    case 'cells':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="15" fill="#EC407A" />
          <circle cx="32" cy="32" r="6" fill="#880E4F" stroke="none" />
          <circle cx="15" cy="20" r="6" fill="#F48FB1" />
          <circle cx="49" cy="20" r="5" fill="#AB47BC" />
          <circle cx="16" cy="46" r="5" fill="#AB47BC" />
          <circle cx="49" cy="45" r="7" fill="#F06292" />
          <path d="M21 23 L18 22 M43 23 L46 22 M21 41 L18 43 M43 41 L45 43" stroke={S} strokeWidth="2.2" />
        </g>
      );

    case 'pill':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35 28 30)">
            <rect x="11" y="21" width="34" height="16" rx="8" fill="#FFFFFF" />
            <path d="M28 21 H37 C41.4 21 45 24.6 45 29 C45 33.4 41.4 37 37 37 H28 Z" fill="#EF5350" />
            <line x1="28" y1="21" x2="28" y2="37" />
          </g>
          <circle cx="46" cy="44" r="9" fill="#90CAF9" />
          <line x1="39" y1="44" x2="53" y2="44" stroke={S} strokeWidth="2" />
        </g>
      );

    case 'syringe':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-45 32 32)">
            <rect x="24" y="20" width="16" height="28" rx="2" fill="#E3F2FD" />
            <rect x="25" y="30" width="14" height="17" fill="#42A5F5" stroke="none" />
            <line x1="24" y1="26" x2="29" y2="26" strokeWidth="1.6" />
            <line x1="24" y1="32" x2="31" y2="32" strokeWidth="1.6" />
            <line x1="24" y1="38" x2="29" y2="38" strokeWidth="1.6" />
            <line x1="32" y1="48" x2="32" y2="57" strokeWidth="2.4" />
            <rect x="22" y="16" width="20" height="4" rx="1" fill="#90A4AE" />
            <rect x="29" y="8" width="6" height="8" rx="1" fill="#CFD8DC" />
            <line x1="25" y1="8" x2="39" y2="8" strokeWidth="2.6" />
          </g>
        </g>
      );

    case 'iv-drip':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="19" y="11" width="26" height="32" rx="6" fill="#E3F2FD" />
          <path d="M19 25 Q32 22 45 25 V37 C45 40 42 43 39 43 H25 C22 43 19 40 19 37 Z" fill="#4FC3F7" />
          <line x1="32" y1="6" x2="32" y2="11" />
          <path d="M32 43 V57" stroke="#29B6F6" strokeWidth="3" />
          <line x1="26" y1="20" x2="38" y2="20" stroke="#1E88E5" strokeWidth="2" />
          <line x1="32" y1="15" x2="32" y2="25" stroke="#1E88E5" strokeWidth="2" />
        </g>
      );

    case 'stethoscope':
      return (
        <g stroke={S} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 11 V23 C18 31 24 35 30 35 C36 35 42 31 42 23 V11" fill="none" stroke="#1E88E5" strokeWidth="3.5" />
          <path d="M30 35 V44 C30 51 44 51 44 42 V36" fill="none" stroke="#1E88E5" strokeWidth="3.5" />
          <circle cx="44" cy="32" r="6" fill="#CFD8DC" />
          <circle cx="44" cy="32" r="2.5" fill="#1E88E5" stroke="none" />
          <circle cx="18" cy="11" r="3" fill="#424242" />
          <circle cx="42" cy="11" r="3" fill="#424242" />
        </g>
      );

    case 'clipboard':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="12" width="36" height="44" rx="5" fill="#4FC3F7" />
          <rect x="19" y="17" width="26" height="34" rx="2" fill="#FFFFFF" />
          <rect x="24" y="8" width="16" height="8" rx="3" fill="#90A4AE" />
          <path d="M23 26 L26 29 L31 23" fill="none" stroke="#43A047" strokeWidth="2.4" />
          <line x1="34" y1="26" x2="41" y2="26" stroke="#90A4AE" />
          <path d="M23 35 L26 38 L31 32" fill="none" stroke="#43A047" strokeWidth="2.4" />
          <line x1="34" y1="35" x2="41" y2="35" stroke="#90A4AE" />
          <line x1="23" y1="43" x2="41" y2="43" stroke="#90A4AE" />
        </g>
      );

    case 'water':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="26" y="7" width="12" height="6" rx="2" fill="#1E88E5" />
          <path d="M23 13 H41 L43 22 V50 C43 53 40 55 37 55 H27 C24 55 21 53 21 50 V22 Z" fill="#E3F2FD" />
          <rect x="21" y="29" width="22" height="14" fill="#4FC3F7" />
          <path d="M32 32 C32 32 27 37 27 40 C27 42.5 29 44 32 44 C35 44 37 42.5 37 40 C37 37 32 32 32 32 Z" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'thermometer':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(35 32 32)">
            <rect x="26" y="8" width="12" height="36" rx="6" fill="#FFFFFF" />
            <circle cx="32" cy="46" r="9" fill="#EF5350" />
            <rect x="29.5" y="20" width="5" height="24" rx="2" fill="#EF5350" stroke="none" />
            <line x1="34" y1="16" x2="38" y2="16" strokeWidth="1.6" />
            <line x1="34" y1="22" x2="38" y2="22" strokeWidth="1.6" />
            <line x1="34" y1="28" x2="38" y2="28" strokeWidth="1.6" />
          </g>
        </g>
      );

    case 'oximeter':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="13" y="16" width="38" height="30" rx="8" fill="#1E88E5" />
          <rect x="18" y="21" width="28" height="15" rx="3" fill="#0F172A" />
          <text x="32" y="32" textAnchor="middle" fill="#4ADE80" fontSize="11" fontWeight="800" stroke="none">98%</text>
          <rect x="18" y="40" width="28" height="4" rx="2" fill="#FFCCBC" />
        </g>
      );

    case 'bp-cuff':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="19" width="26" height="26" rx="5" fill="#78909C" />
          <circle cx="46" cy="24" r="9" fill="#FFFFFF" />
          <line x1="46" y1="24" x2="50" y2="19" stroke="#E53935" strokeWidth="2.4" />
          <circle cx="46" cy="48" r="6" fill="#42A5F5" />
          <path d="M36 28 H38 M36 38 C42 38 46 40 46 42" fill="none" strokeWidth="2.4" />
        </g>
      );

    case 'pulse':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 51 C21 44 12 36 12 24 C12 16 18 11 25 11 C28 11 31 13 32 16 C33 13 36 11 39 11 C46 11 52 16 52 24 C52 36 43 44 32 51 Z" fill="#EF5350" />
          <path d="M16 30 H24 L27 22 L32 39 L37 26 L40 30 H48" stroke="#FFFFFF" fill="none" strokeWidth="2.6" />
        </g>
      );

    case 'dyspnea':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="20" r="9" fill="#FFCCBC" />
          <path d="M16 49 C16 35 21 31 28 31 C35 31 40 35 40 49 Z" fill="#4FC3F7" />
          <path d="M39 20 C44 18 47 21 51 19 M40 26 C46 25 49 28 53 26" stroke="#29B6F6" fill="none" strokeWidth="2.6" />
          <circle cx="25" cy="19" r="1.5" fill={S} stroke="none" />
          <circle cx="31" cy="19" r="1.5" fill={S} stroke="none" />
          <ellipse cx="29" cy="24" rx="2.5" ry="2" fill="#E53935" stroke="none" />
        </g>
      );

    case 'edema':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 11 H37 L38 35 C42 39 48 41 49 48 C49 52 44 53 38 53 H23 C19 53 18 48 19 42 Z" fill="#FFCCBC" />
          <path d="M14 40 L20 40 M18 36 L21 40 L18 44" stroke="#E53935" fill="none" strokeWidth="2.2" />
          <path d="M47 36 L41 36 M43 32 L40 36 L43 40" stroke="#E53935" fill="none" strokeWidth="2.2" />
          <circle cx="31" cy="40" r="5" fill="#90CAF9" opacity="0.6" stroke="none" />
        </g>
      );

    case 'fatigue':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="30" r="15" fill="#FFCCBC" />
          <path d="M24 27 Q27 30 30 27 M34 27 Q37 30 40 27" fill="none" strokeWidth="2.2" />
          <path d="M26 38 Q32 34 38 38" fill="none" strokeWidth="2.2" />
          <path d="M44 12 H51 L44 19 H51" fill="none" stroke="#5C6BC0" strokeWidth="2.4" />
          <path d="M13 18 H18 L13 23 H18" fill="none" stroke="#5C6BC0" strokeWidth="2" />
        </g>
      );

    case 'weight':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12" y="13" width="40" height="40" rx="9" fill="#4FC3F7" />
          <rect x="20" y="19" width="24" height="12" rx="4" fill="#FFFFFF" />
          <line x1="32" y1="29" x2="38" y2="22" stroke="#E53935" strokeWidth="2.4" />
          <path d="M23 39 L23 47 M41 39 L41 47" stroke="#0288D1" strokeWidth="2.4" />
        </g>
      );

    case 'cough':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="25" cy="24" r="11" fill="#FFCCBC" />
          <path d="M15 51 C15 39 19 36 25 36 C31 36 35 39 35 51 Z" fill="#FFB74D" />
          <path d="M36 25 C40 23 42 22 45 20 M38 29 C44 29 47 29 51 29 M36 33 C40 35 43 37 46 39" stroke="#29B6F6" strokeWidth="2.6" fill="none" />
          <circle cx="48" cy="24" r="2" fill="#4FC3F7" stroke="none" />
          <circle cx="53" cy="34" r="2.2" fill="#4FC3F7" stroke="none" />
        </g>
      );

    case 'mucus':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 13 C32 13 15 30 15 41 C15 50 23 55 32 55 C41 55 49 50 49 41 C49 30 32 13 32 13 Z" fill="#A5D6A7" />
          <circle cx="27" cy="40" r="4" fill="#E8F5E9" stroke="none" />
          <circle cx="38" cy="44" r="3" fill="#81C784" stroke="none" />
          <circle cx="33" cy="31" r="2.5" fill="#E8F5E9" stroke="none" />
        </g>
      );

    case 'thirst':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 17 H46 L42 52 H22 Z" fill="#E1F5FE" />
          <path d="M20 29 H44 L42 52 H22 Z" fill="#4FC3F7" />
          <path d="M32 17 L40 7" stroke="#EF5350" strokeWidth="3.2" />
          <circle cx="28" cy="40" r="2.2" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'urination':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 10 C32 10 17 28 17 39 C17 49 24 54 32 54 C40 54 47 49 47 39 C47 28 32 10 32 10 Z" fill="#FFEE58" />
          <path d="M24 38 C24 44 27 48 31 49" stroke="#FFFDE7" fill="none" strokeWidth="2.6" />
          <path d="M46 14 V24 M42 19 H50" stroke="#EF5350" strokeWidth="2.6" />
        </g>
      );

    case 'wound':
    case 'bandage':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35 32 32)">
            <rect x="8" y="23" width="48" height="18" rx="9" fill="#FFCC80" />
            <rect x="23" y="23" width="18" height="18" fill="#FFF8E1" />
            <circle cx="15" cy="29" r="1.2" fill="#BF360C" stroke="none" />
            <circle cx="15" cy="35" r="1.2" fill="#BF360C" stroke="none" />
            <circle cx="49" cy="29" r="1.2" fill="#BF360C" stroke="none" />
            <circle cx="49" cy="35" r="1.2" fill="#BF360C" stroke="none" />
          </g>
        </g>
      );

    case 'confusion':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="36" r="16" fill="#FFCCBC" />
          <circle cx="26" cy="34" r="2" fill={S} stroke="none" />
          <circle cx="38" cy="34" r="2" fill={S} stroke="none" />
          <path d="M25 43 Q29 40 32 43 Q35 46 39 43" fill="none" strokeWidth="2.2" />
          <path d="M20 17 C20 11 28 11 28 17 C28 20 24 21 24 23" fill="none" stroke="#8E24AA" strokeWidth="2.8" />
          <path d="M38 14 C38 8 46 8 46 14 C46 17 42 18 42 20" fill="none" stroke="#EF5350" strokeWidth="2.8" />
        </g>
      );

    case 'restless':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="15" fill="#FFCC80" />
          <circle cx="27" cy="29" r="2.2" fill={S} stroke="none" />
          <circle cx="37" cy="29" r="2.2" fill={S} stroke="none" />
          <ellipse cx="32" cy="39" rx="4" ry="3" fill="#E53935" />
          <path d="M11 24 L16 27 M53 24 L48 27 M11 38 L16 36 M53 38 L48 36" stroke="#EF5350" strokeWidth="2.8" />
        </g>
      );

    case 'sleep':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 14 C25 14 16 24 16 35 C16 46 25 53 36 53 C42 53 47 51 50 47 C42 47 34 40 34 30 C34 24 36 18 38 14 Z" fill="#FFD54F" />
          <path d="M41 18 H49 L41 26 H49" fill="none" stroke="#3949AB" strokeWidth="2.5" />
        </g>
      );

    case 'hallucination':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 48 C16 26 24 16 32 16 C40 16 48 26 48 48 L43 44 L38 48 L32 44 L26 48 L21 44 Z" fill="#CE93D8" />
          <circle cx="27" cy="30" r="2.5" fill={S} stroke="none" />
          <circle cx="37" cy="30" r="2.5" fill={S} stroke="none" />
          <ellipse cx="32" cy="37" rx="3" ry="2.2" fill="#FFFFFF" stroke="none" />
          <circle cx="14" cy="18" r="2.5" fill="#FFCA28" stroke="none" />
          <circle cx="51" cy="21" r="3" fill="#4FC3F7" stroke="none" />
        </g>
      );

    case 'nausea':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="18" fill="#C5E1A5" />
          <path d="M23 26 L28 29 M41 26 L36 29" stroke={S} strokeWidth="2.4" />
          <path d="M24 39 Q32 34 40 39" fill="none" strokeWidth="2.4" />
          <path d="M22 36 V42 M42 36 V42" stroke={S} strokeWidth="2" />
        </g>
      );

    case 'constipation':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="17" fill="#FFAB91" />
          <path d="M24 27 Q26 24 28 27 M36 27 Q38 24 40 27" fill="none" strokeWidth="2.2" />
          <line x1="25" y1="39" x2="39" y2="39" strokeWidth="2.8" />
          <path d="M47 18 L52 13 M47 13 L52 18" stroke="#E53935" strokeWidth="2.5" />
        </g>
      );

    case 'pain':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="32,8 37,22 52,18 41,30 52,42 37,39 32,54 27,39 12,42 23,30 12,18 27,22" fill="#FFCA28" />
          <circle cx="32" cy="30" r="8" fill="#EF5350" />
          <text x="32" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900" stroke="none">!</text>
        </g>
      );

    case 'fever':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="34" r="16" fill="#EF9A9A" />
          <circle cx="26" cy="31" r="2" fill={S} stroke="none" />
          <circle cx="38" cy="31" r="2" fill={S} stroke="none" />
          <path d="M26 41 Q32 37 38 41" fill="none" strokeWidth="2.2" />
          <path d="M23 14 C23 10 26 10 26 14 M32 12 C32 8 35 8 35 12 M41 14 C41 10 44 10 44 14" stroke="#E53935" fill="none" strokeWidth="2.6" />
        </g>
      );

    case 'bleeding':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 14 C24 14 12 29 12 38 C12 45 17 50 24 50 C31 50 36 45 36 38 C36 29 24 14 24 14 Z" fill="#E53935" />
          <path d="M44 26 C44 26 37 35 37 41 C37 45 40 48 44 48 C48 48 51 45 51 41 C51 35 44 26 44 26 Z" fill="#EF5350" />
        </g>
      );

    case 'rash':
      return (
        <g stroke={S} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="19" fill="#FFCCBC" />
          <circle cx="23" cy="25" r="4" fill="#E53935" />
          <circle cx="38" cy="24" r="3.5" fill="#E53935" />
          <circle cx="30" cy="36" r="4.5" fill="#EF5350" />
          <circle cx="42" cy="39" r="3" fill="#E53935" />
          <circle cx="20" cy="40" r="2.8" fill="#EF5350" />
        </g>
      );

    case 'dizziness':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="36" r="15" fill="#FFCCBC" />
          <path d="M24 34 L28 38 M28 34 L24 38 M36 34 L40 38 M40 34 L36 38" strokeWidth="2.2" />
          <path d="M27 44 Q32 41 37 44" fill="none" strokeWidth="2.2" />
          <ellipse cx="32" cy="14" rx="16" ry="5" fill="none" stroke="#FFA726" strokeWidth="2.8" />
          <circle cx="47" cy="14" r="3" fill="#FFEE58" stroke="#F57C00" strokeWidth="1.5" />
        </g>
      );

    case 'paralysis':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="18" fill="#FFCCBC" />
          <line x1="32" y1="14" x2="32" y2="50" stroke="#E53935" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="24" cy="28" r="2.2" fill={S} stroke="none" />
          <path d="M36 28 H43" stroke={S} strokeWidth="2.4" />
          <path d="M23 40 Q27 36 32 39" fill="none" strokeWidth="2.3" />
          <path d="M32 39 Q38 45 43 44" fill="none" stroke="#E53935" strokeWidth="2.6" />
        </g>
      );

    case 'seizure':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="17" fill="#CE93D8" />
          <polygon points="35,13 23,33 32,33 29,51 41,29 32,29" fill="#FFEB3B" stroke={S} strokeWidth="2" />
        </g>
      );

    case 'calculator':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="13" y="9" width="38" height="46" rx="7" fill="#43A047" />
          <rect x="19" y="15" width="26" height="12" rx="3" fill="#E8F5E9" />
          <text x="39" y="25" textAnchor="end" fill="#1B5E20" fontSize="10" fontWeight="800" stroke="none">12.5</text>
          <rect x="19" y="32" width="7" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="28.5" y="32" width="7" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="38" y="32" width="7" height="6" rx="1.5" fill="#FFCA28" />
          <rect x="19" y="41" width="7" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="28.5" y="41" width="7" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="38" y="41" width="7" height="6" rx="1.5" fill="#FF7043" />
        </g>
      );

    case 'alert':
      return (
        <g stroke={S} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 10 L55 50 H9 Z" fill="#FFCA28" />
          <path d="M32 19 L49 48 H15 Z" fill="#FFEE58" stroke="none" />
          <line x1="32" y1="24" x2="32" y2="38" stroke="#D32F2F" strokeWidth="4.2" />
          <circle cx="32" cy="44" r="2.6" fill="#D32F2F" stroke="none" />
        </g>
      );

    case 'shield':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 8 L51 16 V32 C51 44 42 52 32 56 C22 52 13 44 13 32 V16 Z" fill="#43A047" />
          <path d="M32 14 L46 20 V32 C46 41 39 47 32 50 C25 47 18 41 18 32 V20 Z" fill="#66BB6A" stroke="none" />
          <path d="M24 32 L30 38 L41 25" fill="none" stroke="#FFFFFF" strokeWidth="4" />
        </g>
      );

    case 'oxygen':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="19" y="18" width="26" height="36" rx="9" fill="#039BE5" />
          <rect x="27" y="10" width="10" height="8" rx="2" fill="#90A4AE" />
          <rect x="24" y="29" width="16" height="14" rx="3" fill="#FFFFFF" />
          <text x="32" y="40" textAnchor="middle" fill="#0277BD" fontSize="11" fontWeight="900" stroke="none">O₂</text>
        </g>
      );

    case 'thyroid':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="29" y="10" width="6" height="44" rx="2" fill="#B0BEC5" />
          <path d="M29 29 C23 19 11 21 12 33 C13 45 24 44 29 36 Z" fill="#FF8A65" />
          <path d="M35 29 C41 19 53 21 52 33 C51 45 40 44 35 36 Z" fill="#FF7043" />
          <rect x="28" y="30" width="8" height="6" rx="2" fill="#FFAB91" />
        </g>
      );

    case 'apple':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 20 C24 14 14 21 15 35 C16 49 25 54 32 50 C39 54 48 49 49 35 C50 21 40 14 32 20 Z" fill="#66BB6A" />
          <path d="M32 20 C32 14 35 10 38 9" fill="none" stroke="#6D4C41" strokeWidth="3" />
          <ellipse cx="40" cy="14" rx="6" ry="3.5" fill="#43A047" />
        </g>
      );

    case 'clock':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="20" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="16" fill="#E3F2FD" stroke="none" />
          <path d="M32 20 V32 L40 37" fill="none" stroke="#E53935" strokeWidth="3" />
          <circle cx="32" cy="32" r="2.5" fill={S} stroke="none" />
        </g>
      );

    case 'eye':
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 32 C16 19 24 16 32 16 C40 16 48 19 55 32 C48 45 40 48 32 48 C24 48 16 45 9 32 Z" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="10" fill="#42A5F5" />
          <circle cx="32" cy="32" r="5" fill={S} stroke="none" />
          <circle cx="29" cy="29" r="2" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'hands':
      return (
        <g stroke={S} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 46 V26 C22 23 26 23 26 26 V32 M26 24 C26 20 30 20 30 24 V32 M30 23 C30 19 34 19 34 23 V32 M34 26 C34 22 38 22 38 26 V40 C38 48 33 52 28 52 C23 52 22 49 22 46 Z" fill="#FFCCBC" />
          <circle cx="46" cy="20" r="5" fill="#4FC3F7" />
          <circle cx="15" cy="18" r="4" fill="#81D4FA" />
          <circle cx="49" cy="32" r="3" fill="#B3E5FC" />
        </g>
      );

    default:
      return (
        <g stroke={S} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="20" fill="#4FC3F7" />
          <path d="M26 32 H38 M32 26 V38" stroke="#FFFFFF" strokeWidth="4" />
        </g>
      );
  }
};

export const MedicalIcon: React.FC<MedicalIconProps> = ({ name, size = 48, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {renderIcon(name)}
  </svg>
);
