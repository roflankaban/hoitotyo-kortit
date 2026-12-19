import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Shuffle,
  RotateCw,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  RefreshCcw,
} from 'lucide-react';
import {
  CardProgress,
  CardSectionKey,
  CategoryId,
  LangMode,
  MasteryStatus,
  StudyCard,
  UiLang,
} from '../types/cards';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { getUiStrings } from '../data/uiStrings';
import { MedicalIcon } from './MedicalIcons';
import { VisualStudyCard } from './VisualStudyCard';

type StudyStyle = 'flip' | 'blur';
type DeckKey = 'all' | 'due' | 'starred' | 'custom' | CategoryId;

const ALL_SECTIONS: CardSectionKey[] = ['whatHappens', 'middle', 'actions', 'alert'];

interface FlashcardViewProps {
  cards: StudyCard[];
  langMode: LangMode;
  uiLang: UiLang;
  initialCategory?: CategoryId | 'all';
  customCardIds?: string[] | null;
  getCardProgress: (id: string) => CardProgress;
  rateCard: (id: string, status: MasteryStatus) => void;
  toggleStar: (id: string) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  cards,
  langMode,
  uiLang,
  initialCategory = 'all',
  customCardIds = null,
  getCardProgress,
  rateCard,
  toggleStar,
}) => {
  const s = getUiStrings(uiLang);
  const [deckKey, setDeckKey] = useState<DeckKey>(
    customCardIds && customCardIds.length > 0 ? 'custom' : initialCategory
  );
  const [style, setStyle] = useState<StudyStyle>('flip');
  const [shuffled, setShuffled] = useState(false);
  const [queue, setQueue] = useState<StudyCard[]>([]);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [maskedSections, setMaskedSections] = useState<Set<CardSectionKey>>(new Set(ALL_SECTIONS));
  const [sessionCounts, setSessionCounts] = useState({ hard: 0, review: 0, mastered: 0 });
  const [hardIds, setHardIds] = useState<string[]>([]);

  const baseDeck = useMemo(() => {
    if (deckKey === 'custom' && customCardIds) {
      const idSet = new Set(customCardIds);
      return cards.filter((c) => idSet.has(c.id));
    }
    if (deckKey === 'all') return cards;
    if (deckKey === 'starred') return cards.filter((c) => getCardProgress(c.id).starred);
    if (deckKey === 'due') {
      return cards.filter((c) => {
        const st = getCardProgress(c.id).status;
        return st === 'hard' || st === 'review';
      });
    }
    return cards.filter((c) => c.categoryId === deckKey);
  }, [cards, deckKey, customCardIds, getCardProgress]);

  const initSession = useCallback(
    (source: StudyCard[], doShuffle: boolean) => {
      setQueue(doShuffle ? shuffleArray(source) : [...source]);
      setIndex(0);
      setIsFlipped(false);
      setMaskedSections(new Set(ALL_SECTIONS));
      setSessionCounts({ hard: 0, review: 0, mastered: 0 });
      setHardIds([]);
    },
    []
  );

  useEffect(() => {
    initSession(baseDeck, shuffled);
    // Only reset deck when deckKey or shuffle toggle changes, not on every progress update
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckKey, shuffled, customCardIds]);

  const currentCard = queue[index] ?? null;
  const isFinished = queue.length > 0 && index >= queue.length;

  const resetCardMask = useCallback(() => {
    setIsFlipped(false);
    setMaskedSections(new Set(ALL_SECTIONS));
  }, []);

  const handleRevealSection = useCallback((section: CardSectionKey) => {
    setMaskedSections((prev) => {
      const next = new Set(prev);
      next.delete(section);
      return next;
    });
  }, []);

  const handleRate = useCallback(
    (status: MasteryStatus) => {
      if (!currentCard) return;
      rateCard(currentCard.id, status);
      setSessionCounts((prev) => ({
        ...prev,
        [status]: prev[status as 'hard' | 'review' | 'mastered'] + 1,
      }));
      if (status === 'hard') {
        setHardIds((prev) => (prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]));
        // Re-queue hard card 3 positions ahead
        setQueue((prev) => {
          const next = [...prev];
          const insertPos = Math.min(next.length, index + 4);
          next.splice(insertPos, 0, currentCard);
          return next;
        });
      }
      resetCardMask();
      setIndex((i) => i + 1);
    },
    [currentCard, index, rateCard, resetCardMask]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (!currentCard) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (style === 'flip') {
          setIsFlipped((f) => !f);
        } else {
          setMaskedSections((prev) => (prev.size > 0 ? new Set() : new Set(ALL_SECTIONS)));
        }
      } else if (e.key === '1') {
        handleRate('hard');
      } else if (e.key === '2') {
        handleRate('review');
      } else if (e.key === '3') {
        handleRate('mastered');
      } else if (e.key === 'ArrowRight' && index < queue.length - 1) {
        resetCardMask();
        setIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && index > 0) {
        resetCardMask();
        setIndex((i) => i - 1);
      } else if (e.key.toLowerCase() === 's') {
        toggleStar(currentCard.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentCard, style, handleRate, index, queue.length, resetCardMask, toggleStar]);

  const progressPct = queue.length > 0 ? Math.min(100, Math.round((index / queue.length) * 100)) : 0;

  return (
    <div className="flashcard-view">
      {/* DECK CONTROLS */}
      <div className="study-controls">
        <div className="deck-select-wrap">
          <label htmlFor="deck-select">{s.deckSelect}:</label>
          <select
            id="deck-select"
            value={deckKey}
            onChange={(e) => setDeckKey(e.target.value as DeckKey)}
          >
            {customCardIds && customCardIds.length > 0 && (
              <option value="custom">Помилки з квізу ({customCardIds.length})</option>
            )}
            <option value="all">{s.allDeck} ({cards.length})</option>
            <option value="due">
              {s.dueHardDeck} ({cards.filter((c) => ['hard', 'review'].includes(getCardProgress(c.id).status)).length})
            </option>
            <option value="starred">
              ★ {s.starredDeck} ({cards.filter((c) => getCardProgress(c.id).starred).length})
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {langMode === 'uk' ? cat.badge.uk : cat.badge.fi} ({cards.filter((c) => c.categoryId === cat.id).length})
              </option>
            ))}
          </select>
        </div>

        <div className="style-toggle" role="group">
          <button
            type="button"
            className={style === 'flip' ? 'is-active' : ''}
            onClick={() => {
              setStyle('flip');
              setIsFlipped(false);
            }}
          >
            <RotateCw size={15} />
            <span>{s.styleFlip}</span>
          </button>
          <button
            type="button"
            className={style === 'blur' ? 'is-active' : ''}
            onClick={() => {
              setStyle('blur');
              setMaskedSections(new Set(ALL_SECTIONS));
            }}
          >
            <EyeOff size={15} />
            <span>{s.styleBlur}</span>
          </button>
        </div>

        <button
          type="button"
          className={`toggle-btn ${shuffled ? 'is-active' : ''}`}
          onClick={() => setShuffled((v) => !v)}
        >
          <Shuffle size={15} />
          <span>{s.shuffle}</span>
        </button>
      </div>

      {/* PROGRESS BAR */}
      {queue.length > 0 && (
        <div className="study-progress-wrap">
          <div className="study-progress-bar">
            <span style={{ width: `${progressPct}%` }} />
          </div>
          <span className="study-progress-label">
            {Math.min(index + 1, queue.length)} / {queue.length}
          </span>
        </div>
      )}

      {/* EMPTY DECK */}
      {queue.length === 0 && (
        <div className="empty-state">
          <p>{s.noResults}</p>
          <button type="button" className="btn btn--primary" onClick={() => setDeckKey('all')}>
            {s.allDeck}
          </button>
        </div>
      )}

      {/* SESSION FINISHED */}
      {isFinished && (
        <div className="summary-card">
          <CheckCircle2 size={54} className="summary-icon" />
          <h2>{s.sessionDoneTitle}</h2>
          <p>{s.sessionDoneSub}</p>
          <div className="summary-stats-grid">
            <div className="stat-box stat-box--mastered">
              <strong>{sessionCounts.mastered}</strong>
              <span>{s.rateMastered}</span>
            </div>
            <div className="stat-box stat-box--review">
              <strong>{sessionCounts.review}</strong>
              <span>{s.rateReview}</span>
            </div>
            <div className="stat-box stat-box--hard">
              <strong>{sessionCounts.hard}</strong>
              <span>{s.rateHard}</span>
            </div>
          </div>
          <div className="summary-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => initSession(baseDeck, shuffled)}
            >
              <RefreshCcw size={17} />
              <span>{s.restartSession}</span>
            </button>
            {hardIds.length > 0 && (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() =>
                  initSession(
                    cards.filter((c) => hardIds.includes(c.id)),
                    true
                  )
                }
              >
                {s.studyHardAgain} ({hardIds.length})
              </button>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE CARD STAGE */}
      {currentCard && !isFinished && (
        <>
          {style === 'blur' && (
            <div className="blur-quick-actions">
              <button
                type="button"
                className="chip-action-btn"
                onClick={() => setMaskedSections(new Set())}
              >
                <Eye size={15} /> {s.revealAll}
              </button>
              <button
                type="button"
                className="chip-action-btn"
                onClick={() => setMaskedSections(new Set(ALL_SECTIONS))}
              >
                <EyeOff size={15} /> {s.hideAll}
              </button>
            </div>
          )}

          <div className="flashcard-stage">
            <button
              type="button"
              className="stage-nav-btn"
              disabled={index <= 0}
              onClick={() => {
                resetCardMask();
                setIndex((i) => i - 1);
              }}
              aria-label={s.prevCard}
            >
              <ChevronLeft size={24} />
            </button>

            {style === 'flip' ? (
              <div
                className={`flip-scene ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => setIsFlipped((f) => !f)}
              >
                <div className="flip-card">
                  {/* FRONT */}
                  <div className="flip-face flip-front">
                    <div className="front-card-inner">
                      <div className="front-header">
                        <span className="vcard-chapter-chip">#{String(currentCard.number).padStart(3, '0')}</span>
                        <span className="vcard-category-pill">
                          {langMode === 'uk'
                            ? CATEGORY_MAP[currentCard.categoryId].badge.uk
                            : CATEGORY_MAP[currentCard.categoryId].badge.fi}
                        </span>
                        <button
                          type="button"
                          className={`vcard-star-btn ${
                            getCardProgress(currentCard.id).starred ? 'is-starred' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStar(currentCard.id);
                          }}
                        >
                          <Star
                            size={15}
                            fill={getCardProgress(currentCard.id).starred ? '#FFD54F' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="front-body">
                        <div className="front-icon-halo">
                          <MedicalIcon name={currentCard.mainIcon} size={96} />
                        </div>
                        <h2 className="front-title">
                          {langMode === 'uk' ? currentCard.title.uk : currentCard.title.fi}
                        </h2>
                        {langMode === 'bilingual' && (
                          <div className="front-title-uk">{currentCard.title.uk}</div>
                        )}
                        <p className="front-prompt">{s.selfTestPrompt}</p>
                        <div className="front-hint-badge">
                          <RotateCw size={14} />
                          <span>{s.flipHint}</span>
                        </div>
                      </div>

                      <div className="vcard-footer">
                        <span>
                          Hoitotyö Korteissa •{' '}
                          {langMode === 'uk'
                            ? CATEGORY_MAP[currentCard.categoryId].name.uk
                            : CATEGORY_MAP[currentCard.categoryId].name.fi}
                        </span>
                        <span>#{String(currentCard.number).padStart(3, '0')}</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="flip-face flip-back">
                    <VisualStudyCard
                      card={currentCard}
                      langMode={langMode}
                      uiLang={uiLang}
                      status={getCardProgress(currentCard.id).status}
                      starred={getCardProgress(currentCard.id).starred}
                      onToggleStar={() => toggleStar(currentCard.id)}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="blur-card-wrap">
                <VisualStudyCard
                  card={currentCard}
                  langMode={langMode}
                  uiLang={uiLang}
                  status={getCardProgress(currentCard.id).status}
                  starred={getCardProgress(currentCard.id).starred}
                  maskedSections={maskedSections}
                  onRevealSection={handleRevealSection}
                  onToggleStar={() => toggleStar(currentCard.id)}
                />
              </div>
            )}

            <button
              type="button"
              className="stage-nav-btn"
              disabled={index >= queue.length - 1}
              onClick={() => {
                resetCardMask();
                setIndex((i) => i + 1);
              }}
              aria-label={s.nextCard}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="rating-bar">
            <button
              type="button"
              className="rate-btn rate-btn--hard"
              onClick={() => handleRate('hard')}
            >
              <span className="rate-key">1</span> {s.rateHard}
            </button>
            <button
              type="button"
              className="rate-btn rate-btn--review"
              onClick={() => handleRate('review')}
            >
              <span className="rate-key">2</span> {s.rateReview}
            </button>
            <button
              type="button"
              className="rate-btn rate-btn--mastered"
              onClick={() => handleRate('mastered')}
            >
              <span className="rate-key">3</span> {s.rateMastered}
            </button>
          </div>

          <p className="keyboard-hint">{s.keyboardHints}</p>
        </>
      )}
    </div>
  );
};
