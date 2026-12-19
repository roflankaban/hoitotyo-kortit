import React from 'react';
import { BookOpen, Layers, Trophy, Stethoscope, LogOut } from 'lucide-react';
import { AppTab, LangMode, UiLang } from '../types/cards';
import { getUiStrings } from '../data/uiStrings';

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  langMode: LangMode;
  onLangModeChange: (mode: LangMode) => void;
  uiLang: UiLang;
  onUiLangToggle: () => void;
  mastered: number;
  total: number;
  authEnabled?: boolean;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  langMode,
  onLangModeChange,
  uiLang,
  onUiLangToggle,
  mastered,
  total,
  authEnabled = false,
  onLogout,
}) => {
  const s = getUiStrings(uiLang);
  const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onTabChange('catalog')}
        >
          <span className="brand-icon">
            <Stethoscope size={22} strokeWidth={2.5} />
          </span>
          <span className="brand-text">
            <strong>Hoitotyö Korteissa</strong>
            <small>{s.brandSubtitle}</small>
          </span>
        </button>

        <nav className="nav-tabs" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'catalog' ? 'is-active' : ''}`}
            onClick={() => onTabChange('catalog')}
          >
            <BookOpen size={17} />
            <span>{s.tabCatalog}</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'flashcards' ? 'is-active' : ''}`}
            onClick={() => onTabChange('flashcards')}
          >
            <Layers size={17} />
            <span>{s.tabFlashcards}</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'quiz' ? 'is-active' : ''}`}
            onClick={() => onTabChange('quiz')}
          >
            <Trophy size={17} />
            <span>{s.tabQuiz}</span>
          </button>
        </nav>

        <div className="nav-controls">
          <div className="lang-segmented" role="group" aria-label="Card language mode">
            {(['fi', 'bilingual', 'uk'] as LangMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={langMode === mode ? 'is-active' : ''}
                onClick={() => onLangModeChange(mode)}
              >
                {mode === 'fi' ? 'FI' : mode === 'uk' ? 'UK' : 'FI+UK'}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="ui-lang-btn"
            onClick={onUiLangToggle}
            title="Switch interface language"
          >
            {uiLang === 'uk' ? 'UI: UA' : 'UI: FI'}
          </button>

          <div className="progress-pill" title={`${mastered} / ${total} ${s.masteredOf}`}>
            <span className="progress-pill-bar">
              <span style={{ width: `${pct}%` }} />
            </span>
            <span className="progress-pill-text">
              {mastered}/{total}
            </span>
          </div>

          {authEnabled && onLogout && (
            <button
              type="button"
              className="logout-btn"
              onClick={onLogout}
              title={s.logout}
              aria-label={s.logout}
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
