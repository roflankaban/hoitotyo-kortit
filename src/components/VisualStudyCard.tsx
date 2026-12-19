import React from 'react';
import { Check, Eye, Star, AlertTriangle } from 'lucide-react';
import {
  BilingualText,
  CardSectionKey,
  LangMode,
  MasteryStatus,
  StudyCard,
  UiLang,
} from '../types/cards';
import { CATEGORY_MAP } from '../data/categories';
import { getUiStrings } from '../data/uiStrings';
import { MedicalIcon } from './MedicalIcons';

interface VisualStudyCardProps {
  card: StudyCard;
  langMode: LangMode;
  uiLang: UiLang;
  status?: MasteryStatus;
  starred?: boolean;
  compact?: boolean;
  maskedSections?: Set<CardSectionKey>;
  onRevealSection?: (section: CardSectionKey) => void;
  onToggleStar?: (e: React.MouseEvent) => void;
  onClick?: () => void;
}

const textPrimary = (t: BilingualText, langMode: LangMode): string => {
  return langMode === 'uk' ? t.uk : t.fi;
};

const renderBilingualLine = (t: BilingualText, langMode: LangMode, ukClass = 'uk-sub') => {
  if (langMode === 'fi') return <span>{t.fi}</span>;
  if (langMode === 'uk') return <span>{t.uk}</span>;
  return (
    <>
      <span>{t.fi}</span>
      <span className={ukClass}>{t.uk}</span>
    </>
  );
};

const renderSectionHeading = (
  fi: string,
  uk: string,
  langMode: LangMode
) => {
  if (langMode === 'fi') return fi;
  if (langMode === 'uk') return uk;
  return `${fi} · ${uk}`;
};

export const VisualStudyCard: React.FC<VisualStudyCardProps> = ({
  card,
  langMode,
  uiLang,
  status = 'new',
  starred = false,
  compact = false,
  maskedSections,
  onRevealSection,
  onToggleStar,
  onClick,
}) => {
  const cat = CATEGORY_MAP[card.categoryId];
  const s = getUiStrings(uiLang);
  const isMasked = (key: CardSectionKey) => Boolean(maskedSections?.has(key));

  const renderMaskOverlay = (key: CardSectionKey, label: string) => (
    <button
      type="button"
      className="section-mask-overlay"
      onClick={(e) => {
        e.stopPropagation();
        onRevealSection?.(key);
      }}
    >
      <Eye size={16} />
      <span>{label}</span>
      <small>{s.clickToReveal}</small>
    </button>
  );

  const badgeLabel =
    langMode === 'uk'
      ? cat.badge.uk
      : langMode === 'bilingual'
      ? `${cat.badge.fi}`
      : cat.badge.fi;

  const whatHeadingFi = card.whatHappens.heading?.fi ?? s.whatHappens;
  const whatHeadingUk = card.whatHappens.heading?.uk ?? s.whatHappensUk;

  const middleHeadingFi =
    card.cardType === 'pharmacology'
      ? s.sideEffects
      : card.cardType === 'core'
      ? s.coreValues
      : card.cardType === 'calculation'
      ? s.calcTitle
      : s.symptoms;

  const middleHeadingUk =
    card.cardType === 'pharmacology'
      ? s.sideEffectsUk
      : card.cardType === 'core'
      ? s.coreValuesUk
      : card.cardType === 'calculation'
      ? s.calcTitleUk
      : s.symptomsUk;

  return (
    <article
      className={`vcard ${compact ? 'vcard--compact' : ''} ${onClick ? 'vcard--clickable' : ''} vcard--status-${status}`}
      onClick={onClick}
      data-card-id={card.id}
    >
      <div className="vcard-inner">
        {/* TOP RED HEADER */}
        <header className="vcard-header">
          <div className="vcard-header-top">
            <span className="vcard-chapter-chip">#{String(card.number).padStart(3, '0')}</span>
            <span className="vcard-category-pill">{badgeLabel}</span>
            {onToggleStar ? (
              <button
                type="button"
                className={`vcard-star-btn ${starred ? 'is-starred' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStar(e);
                }}
                aria-label={starred ? s.removeStar : s.addStar}
                title={starred ? s.removeStar : s.addStar}
              >
                <Star size={14} fill={starred ? '#FFD54F' : 'none'} />
              </button>
            ) : (
              <span className="vcard-header-spacer" aria-hidden="true" />
            )}
          </div>

          <h3 className="vcard-title">{textPrimary(card.title, langMode)}</h3>
          {langMode === 'bilingual' && (
            <div className="vcard-title-uk">{card.title.uk}</div>
          )}
          <p className="vcard-subtitle">
            {renderBilingualLine(card.subtitle, langMode, 'vcard-subtitle-uk')}
          </p>
        </header>

        {/* SECTION 1: BLUE — MITÄ TAPAHTUU? */}
        <section className="vcard-section vcard-section--blue">
          {isMasked('whatHappens') &&
            renderMaskOverlay('whatHappens', renderSectionHeading(whatHeadingFi, whatHeadingUk, langMode))}
          <div className={`vcard-section-content ${isMasked('whatHappens') ? 'is-blurred' : ''}`}>
            <div className="vcard-blue-grid">
              <div className="vcard-blue-text">
                <div className="vcard-sec-title">
                  {renderSectionHeading(whatHeadingFi, whatHeadingUk, langMode)}
                </div>
                <ul className="vcard-bullets">
                  {card.whatHappens.bullets.map((b, i) => (
                    <li key={i}>{renderBilingualLine(b, langMode, 'uk-inline')}</li>
                  ))}
                </ul>
              </div>
              <div className="vcard-main-icon">
                <MedicalIcon name={card.mainIcon} size={compact ? 50 : 62} />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CREAM — OIREET / HAITTAVAIKUTUKSET / CORE METRICS / CALC */}
        <section className="vcard-section vcard-section--cream">
          {isMasked('middle') &&
            renderMaskOverlay('middle', renderSectionHeading(middleHeadingFi, middleHeadingUk, langMode))}
          <div className={`vcard-section-content ${isMasked('middle') ? 'is-blurred' : ''}`}>
            <div className="vcard-sec-title">
              {renderSectionHeading(middleHeadingFi, middleHeadingUk, langMode)}
            </div>

            {card.cardType === 'core' && card.coreMetrics && (
              <div className="vcard-metrics-list">
                {card.coreMetrics.map((m, i) => (
                  <div key={i} className="vcard-metric-row">
                    <div className="vcard-metric-icon">
                      <MedicalIcon name={m.icon} size={compact ? 26 : 32} />
                    </div>
                    <div className="vcard-metric-label">
                      {renderBilingualLine(m.label, langMode, 'uk-inline')}
                    </div>
                    <div className="vcard-metric-value">
                      {textPrimary(m.value, langMode)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {card.cardType === 'calculation' && card.calculation && (
              <div className="vcard-calc-box">
                <p className="vcard-calc-problem">
                  {renderBilingualLine(card.calculation.problem, langMode, 'uk-inline')}
                </p>
                <div className="vcard-calc-formula">{card.calculation.formula}</div>
                <ol className="vcard-calc-steps">
                  {card.calculation.steps.map((step, i) => (
                    <li key={i}>{renderBilingualLine(step, langMode, 'uk-inline')}</li>
                  ))}
                </ol>
                <div className="vcard-calc-answer">
                  <span>= {card.calculation.answerDisplay}</span>
                </div>
              </div>
            )}

            {card.cardType !== 'core' && card.cardType !== 'calculation' && card.symptoms && (
              <div className="vcard-symptoms-grid">
                {card.symptoms.map((sym, i) => (
                  <div key={i} className="vcard-symptom-item">
                    <div className="vcard-symptom-icon">
                      <MedicalIcon name={sym.icon} size={compact ? 32 : 40} />
                    </div>
                    <div className="vcard-symptom-label">
                      {renderBilingualLine(sym.label, langMode, 'uk-sym')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: MINT GREEN — MITÄ SINÄ TEET */}
        <section className="vcard-section vcard-section--green">
          {isMasked('actions') &&
            renderMaskOverlay('actions', renderSectionHeading(s.nursingActions, s.nursingActionsUk, langMode))}
          <div className={`vcard-section-content ${isMasked('actions') ? 'is-blurred' : ''}`}>
            <div className="vcard-green-grid">
              <div className="vcard-green-list">
                <div className="vcard-sec-title">
                  {renderSectionHeading(s.nursingActions, s.nursingActionsUk, langMode)}
                </div>
                <ul className="vcard-checks">
                  {card.nursingActions.map((act, i) => (
                    <li key={i}>
                      <span className="vcard-check-box" aria-hidden="true">
                        <Check size={11} strokeWidth={3.5} />
                      </span>
                      <span className="vcard-check-text">
                        {renderBilingualLine(act, langMode, 'uk-inline')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="vcard-action-icon">
                <MedicalIcon name={card.actionIcon} size={compact ? 42 : 52} />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: ROSE RED — HÄLYTYS */}
        <section className="vcard-section vcard-section--alert">
          {isMasked('alert') &&
            renderMaskOverlay('alert', renderSectionHeading(s.alertLabel, s.alertLabelUk, langMode))}
          <div className={`vcard-section-content ${isMasked('alert') ? 'is-blurred' : ''}`}>
            <div className="vcard-alert-row">
              <div className="vcard-alert-tri" aria-hidden="true">
                <AlertTriangle size={compact ? 26 : 30} />
              </div>
              <div className="vcard-alert-body">
                <span className="vcard-alert-badge">
                  {langMode === 'uk' ? s.alertLabelUk : langMode === 'bilingual' ? `${s.alertLabel} · ${s.alertLabelUk}` : s.alertLabel}
                </span>
                <p className="vcard-alert-text">
                  {renderBilingualLine(card.alert, langMode, 'uk-inline-alert')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NAVY FOOTER */}
        <footer className="vcard-footer">
          <span>
            Hoitotyö Korteissa • {langMode === 'uk' ? cat.name.uk : cat.name.fi}
          </span>
          <span className="vcard-footer-meta">
            {status === 'mastered' && <span className="status-dot status-dot--mastered" title={s.rateMastered} />}
            {status === 'review' && <span className="status-dot status-dot--review" title={s.rateReview} />}
            {status === 'hard' && <span className="status-dot status-dot--hard" title={s.rateHard} />}
            <span>#{String(card.number).padStart(3, '0')}</span>
          </span>
        </footer>
      </div>
    </article>
  );
};
