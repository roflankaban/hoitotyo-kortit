import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Layers,
  Trophy,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Printer,
} from 'lucide-react';
import {
  CardProgress,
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

type StatusFilter = 'all' | 'starred' | MasteryStatus;

interface CatalogViewProps {
  cards: StudyCard[];
  langMode: LangMode;
  uiLang: UiLang;
  getCardProgress: (id: string) => CardProgress;
  rateCard: (id: string, status: MasteryStatus) => void;
  toggleStar: (id: string) => void;
  overall: { total: number; mastered: number; review: number; hard: number; starred: number };
  onStartFlashcards: (category?: CategoryId | 'all') => void;
  onStartQuiz: (category?: CategoryId | 'all') => void;
  onResetProgress: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  cards,
  langMode,
  uiLang,
  getCardProgress,
  rateCard,
  toggleStar,
  overall,
  onStartFlashcards,
  onStartQuiz,
  onResetProgress,
}) => {
  const s = getUiStrings(uiLang);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (selectedCategory !== 'all' && card.categoryId !== selectedCategory) return false;
      const prog = getCardProgress(card.id);
      if (statusFilter === 'starred' && !prog.starred) return false;
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'starred' &&
        prog.status !== statusFilter
      ) {
        return false;
      }
      if (!q) return true;
      const cat = CATEGORY_MAP[card.categoryId];
      const haystack = [
        card.title.fi,
        card.title.uk,
        card.subtitle.fi,
        card.subtitle.uk,
        cat.badge.fi,
        cat.badge.uk,
        cat.name.fi,
        cat.name.uk,
        card.alert.fi,
        card.alert.uk,
        ...card.whatHappens.bullets.flatMap((b) => [b.fi, b.uk]),
        ...card.nursingActions.flatMap((a) => [a.fi, a.uk]),
        ...(card.symptoms ?? []).flatMap((sym) => [sym.label.fi, sym.label.uk]),
        ...(card.coreMetrics ?? []).flatMap((m) => [m.label.fi, m.label.uk, m.value.fi, m.value.uk]),
        card.calculation?.problem.fi ?? '',
        card.calculation?.problem.uk ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [cards, selectedCategory, statusFilter, query, getCardProgress]);

  const activeIndex = useMemo(
    () => (activeCardId ? filteredCards.findIndex((c) => c.id === activeCardId) : -1),
    [activeCardId, filteredCards]
  );
  const activeCard = activeIndex >= 0 ? filteredCards[activeIndex] : null;

  useEffect(() => {
    if (!activeCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCardId(null);
      else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setActiveCardId(filteredCards[activeIndex - 1].id);
      } else if (e.key === 'ArrowRight' && activeIndex < filteredCards.length - 1) {
        setActiveCardId(filteredCards[activeIndex + 1].id);
      } else if (e.key === '1') {
        rateCard(activeCard.id, 'hard');
      } else if (e.key === '2') {
        rateCard(activeCard.id, 'review');
      } else if (e.key === '3') {
        rateCard(activeCard.id, 'mastered');
      } else if (e.key.toLowerCase() === 's') {
        toggleStar(activeCard.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCard, activeIndex, filteredCards, rateCard, toggleStar]);

  const masteredPct = overall.total > 0 ? Math.round((overall.mastered / overall.total) * 100) : 0;

  return (
    <div className="catalog-view">
      {/* HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-copy">
          <h1>{s.heroTitle}</h1>
          <p>{s.heroDesc}</p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onStartFlashcards(selectedCategory)}
            >
              <Layers size={18} />
              <span>{s.startFlashcards}</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onStartQuiz(selectedCategory)}
            >
              <Trophy size={18} />
              <span>{s.startQuiz}</span>
            </button>
          </div>
        </div>

        <div className="hero-stats-card">
          <div className="hero-stats-top">
            <span className="hero-pct">{masteredPct}%</span>
            <span className="hero-pct-label">
              {overall.mastered} / {overall.total} {s.masteredOf}
            </span>
          </div>
          <div className="hero-progress-bar">
            <span
              className="seg-mastered"
              style={{ width: `${(overall.mastered / overall.total) * 100}%` }}
            />
            <span
              className="seg-review"
              style={{ width: `${(overall.review / overall.total) * 100}%` }}
            />
            <span
              className="seg-hard"
              style={{ width: `${(overall.hard / overall.total) * 100}%` }}
            />
          </div>
          <div className="hero-mini-stats">
            <span>
              <i className="dot dot--mastered" /> {s.filterMastered}: {overall.mastered}
            </span>
            <span>
              <i className="dot dot--review" /> {s.filterReview}: {overall.review}
            </span>
            <span>
              <i className="dot dot--hard" /> {s.filterHard}: {overall.hard}
            </span>
            <span>
              <i className="dot dot--star" /> {s.filterStarred}: {overall.starred}
            </span>
          </div>
          {(overall.mastered > 0 || overall.review > 0 || overall.hard > 0 || overall.starred > 0) && (
            <button
              type="button"
              className="hero-reset-link"
              onClick={() => {
                if (window.confirm(s.resetConfirm)) onResetProgress();
              }}
            >
              <RotateCcw size={13} />
              {s.resetProgress}
            </button>
          )}
        </div>
      </section>

      {/* SEARCH & STATUS BAR */}
      <section className="toolbar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.searchPlaceholder}
            aria-label={s.searchPlaceholder}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="status-chips">
          {(
            [
              { id: 'all', label: s.filterAll },
              { id: 'starred', label: `★ ${s.filterStarred}` },
              { id: 'hard', label: s.filterHard },
              { id: 'review', label: s.filterReview },
              { id: 'new', label: s.filterNew },
              { id: 'mastered', label: s.filterMastered },
            ] as { id: StatusFilter; label: string }[]
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              className={`status-chip status-chip--${chip.id} ${statusFilter === chip.id ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(chip.id)}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      {/* CATEGORY FILTER PILLS */}
      <section className="category-strip" aria-label="Categories">
        <button
          type="button"
          className={`cat-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          <span>{s.allCategories}</span>
          <span className="cat-count">{cards.length}</span>
        </button>
        {CATEGORIES.map((cat) => {
          const count = cards.filter((c) => c.categoryId === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              className={`cat-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
              style={
                selectedCategory === cat.id
                  ? { backgroundColor: cat.accent, borderColor: cat.accent, color: '#fff' }
                  : undefined
              }
              onClick={() => setSelectedCategory(cat.id)}
            >
              <MedicalIcon name={cat.icon} size={20} />
              <span>{langMode === 'uk' ? cat.badge.uk : cat.badge.fi}</span>
              <span className="cat-count">{count}</span>
            </button>
          );
        })}
      </section>

      <div className="results-meta">
        <span>
          <strong>{filteredCards.length}</strong> {s.cardsShown}
        </span>
        {(selectedCategory !== 'all' || statusFilter !== 'all' || query) && (
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setSelectedCategory('all');
              setStatusFilter('all');
              setQuery('');
            }}
          >
            {s.resetFilters}
          </button>
        )}
      </div>

      {/* CARD GRID */}
      {filteredCards.length === 0 ? (
        <div className="empty-state">
          <p>{s.noResults}</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setSelectedCategory('all');
              setStatusFilter('all');
              setQuery('');
            }}
          >
            {s.resetFilters}
          </button>
        </div>
      ) : (
        <section className="cards-grid">
          {filteredCards.map((card) => {
            const prog = getCardProgress(card.id);
            return (
              <VisualStudyCard
                key={card.id}
                card={card}
                langMode={langMode}
                uiLang={uiLang}
                status={prog.status}
                starred={prog.starred}
                compact
                onToggleStar={() => toggleStar(card.id)}
                onClick={() => setActiveCardId(card.id)}
              />
            );
          })}
        </section>
      )}

      {/* CARD LIGHTBOX MODAL */}
      {activeCard && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCardId(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-topbar">
              <span className="modal-counter">
                {activeIndex + 1} / {filteredCards.length}
              </span>
              <div className="modal-top-actions">
                <button
                  type="button"
                  className="icon-btn no-print"
                  onClick={() => window.print()}
                  title={s.printCard}
                >
                  <Printer size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn no-print"
                  onClick={() => setActiveCardId(null)}
                  title={s.closeModal}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="modal-card-stage">
              <button
                type="button"
                className="modal-nav-btn no-print"
                disabled={activeIndex <= 0}
                onClick={() => setActiveCardId(filteredCards[activeIndex - 1].id)}
                aria-label={s.prevCard}
              >
                <ChevronLeft size={24} />
              </button>

              <div className="modal-card-wrap">
                <VisualStudyCard
                  card={activeCard}
                  langMode={langMode}
                  uiLang={uiLang}
                  status={getCardProgress(activeCard.id).status}
                  starred={getCardProgress(activeCard.id).starred}
                  onToggleStar={() => toggleStar(activeCard.id)}
                />
              </div>

              <button
                type="button"
                className="modal-nav-btn no-print"
                disabled={activeIndex >= filteredCards.length - 1}
                onClick={() => setActiveCardId(filteredCards[activeIndex + 1].id)}
                aria-label={s.nextCard}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="modal-rating-bar no-print">
              <button
                type="button"
                className={`rate-btn rate-btn--hard ${
                  getCardProgress(activeCard.id).status === 'hard' ? 'is-selected' : ''
                }`}
                onClick={() => rateCard(activeCard.id, 'hard')}
              >
                1 • {s.rateHard}
              </button>
              <button
                type="button"
                className={`rate-btn rate-btn--review ${
                  getCardProgress(activeCard.id).status === 'review' ? 'is-selected' : ''
                }`}
                onClick={() => rateCard(activeCard.id, 'review')}
              >
                2 • {s.rateReview}
              </button>
              <button
                type="button"
                className={`rate-btn rate-btn--mastered ${
                  getCardProgress(activeCard.id).status === 'mastered' ? 'is-selected' : ''
                }`}
                onClick={() => rateCard(activeCard.id, 'mastered')}
              >
                3 • {s.rateMastered}
              </button>
              <button
                type="button"
                className={`rate-btn rate-btn--star ${
                  getCardProgress(activeCard.id).starred ? 'is-selected' : ''
                }`}
                onClick={() => toggleStar(activeCard.id)}
              >
                <Star size={15} fill={getCardProgress(activeCard.id).starred ? '#F59E0B' : 'none'} />
                <span>{getCardProgress(activeCard.id).starred ? s.removeStar : s.addStar}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
