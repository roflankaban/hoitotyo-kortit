import React, { useEffect, useState } from 'react';
import { AppTab, CategoryId, LangMode, UiLang } from './types/cards';
import { ALL_CARDS } from './data/allCards';
import { getUiStrings } from './data/uiStrings';
import { useStudyProgress } from './hooks/useStudyProgress';
import { Navbar } from './components/Navbar';
import { CatalogView } from './components/CatalogView';
import { FlashcardView } from './components/FlashcardView';
import { QuizView } from './components/QuizView';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('catalog');
  const [langMode, setLangMode] = useState<LangMode>('bilingual');
  const [uiLang, setUiLang] = useState<UiLang>('uk');
  const [launchCategory, setLaunchCategory] = useState<CategoryId | 'all'>('all');
  const [missedDeckIds, setMissedDeckIds] = useState<string[] | null>(null);
  const [authEnabled, setAuthEnabled] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/auth-status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.authEnabled === 'boolean') {
          setAuthEnabled(data.authEnabled);
        }
      })
      .catch(() => {
        // Ignore in dev mode when running without server.mjs
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } finally {
      window.location.href = '/login';
    }
  };

  const {
    progress,
    overall,
    getCardProgress,
    rateCard,
    toggleStar,
    recordQuizResult,
    resetProgress,
  } = useStudyProgress(ALL_CARDS);

  const s = getUiStrings(uiLang);

  const handleStartFlashcards = (cat: CategoryId | 'all' = 'all') => {
    setLaunchCategory(cat);
    setMissedDeckIds(null);
    setActiveTab('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (cat: CategoryId | 'all' = 'all') => {
    setLaunchCategory(cat);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewMissed = (ids: string[]) => {
    setMissedDeckIds(ids);
    setActiveTab('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab !== 'flashcards') setMissedDeckIds(null);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        langMode={langMode}
        onLangModeChange={setLangMode}
        uiLang={uiLang}
        onUiLangToggle={() => setUiLang((l) => (l === 'uk' ? 'fi' : 'uk'))}
        mastered={overall.mastered}
        total={overall.total}
        authEnabled={authEnabled}
        onLogout={handleLogout}
      />

      <main className="main-container">
        {activeTab === 'catalog' && (
          <CatalogView
            cards={ALL_CARDS}
            langMode={langMode}
            uiLang={uiLang}
            getCardProgress={getCardProgress}
            rateCard={rateCard}
            toggleStar={toggleStar}
            overall={overall}
            onStartFlashcards={handleStartFlashcards}
            onStartQuiz={handleStartQuiz}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardView
            key={`${launchCategory}-${missedDeckIds?.join(',') ?? 'none'}`}
            cards={ALL_CARDS}
            langMode={langMode}
            uiLang={uiLang}
            initialCategory={launchCategory}
            customCardIds={missedDeckIds}
            getCardProgress={getCardProgress}
            rateCard={rateCard}
            toggleStar={toggleStar}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            key={launchCategory}
            cards={ALL_CARDS}
            langMode={langMode}
            uiLang={uiLang}
            initialCategory={launchCategory}
            bestScore={progress.stats.quizBestScore}
            onRecordQuiz={recordQuizResult}
            onReviewMissed={handleReviewMissed}
          />
        )}
      </main>

      <footer className="app-footer no-print">
        <span>{s.sourceNote}</span>
        <span>•</span>
        <span>{ALL_CARDS.length} {s.cardsShown}</span>
      </footer>
    </div>
  );
};

export default App;
