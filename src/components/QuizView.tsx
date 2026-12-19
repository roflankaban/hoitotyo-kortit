import React, { useMemo, useState } from 'react';
import {
  Trophy,
  Flame,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  ArrowRight,
  Layers,
  RefreshCcw,
  Calculator,
  HelpCircle,
} from 'lucide-react';
import { CategoryId, LangMode, StudyCard, UiLang } from '../types/cards';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { getUiStrings } from '../data/uiStrings';
import { MedicalIcon } from './MedicalIcons';
import { VisualStudyCard } from './VisualStudyCard';

type QuizMode = 'mixed' | 'symptoms' | 'alert' | 'actions' | 'calculations';

interface QuizQuestion {
  id: string;
  card: StudyCard;
  type: Exclude<QuizMode, 'mixed'>;
  options?: StudyCard[]; // for MCQ
}

interface QuizViewProps {
  cards: StudyCard[];
  langMode: LangMode;
  uiLang: UiLang;
  initialCategory?: CategoryId | 'all';
  bestScore: number;
  onRecordQuiz: (accuracyPct: number) => void;
  onReviewMissed: (cardIds: string[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(target: StudyCard, pool: StudyCard[], count = 3): StudyCard[] {
  const sameCat = pool.filter((c) => c.id !== target.id && c.categoryId === target.categoryId);
  const other = pool.filter((c) => c.id !== target.id && c.categoryId !== target.categoryId);
  const picked: StudyCard[] = [];
  for (const c of shuffle(sameCat)) {
    if (picked.length >= 2) break;
    picked.push(c);
  }
  for (const c of shuffle([...sameCat.filter((x) => !picked.includes(x)), ...other])) {
    if (picked.length >= count) break;
    if (!picked.includes(c)) picked.push(c);
  }
  return shuffle([target, ...picked]);
}

function formatText(fi: string, uk: string, langMode: LangMode) {
  if (langMode === 'fi') return fi;
  if (langMode === 'uk') return uk;
  return `${fi} / ${uk}`;
}

export const QuizView: React.FC<QuizViewProps> = ({
  cards,
  langMode,
  uiLang,
  initialCategory = 'all',
  bestScore,
  onRecordQuiz,
  onReviewMissed,
}) => {
  const s = getUiStrings(uiLang);
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [mode, setMode] = useState<QuizMode>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [calcInput, setCalcInput] = useState('');
  const [showFormulaHint, setShowFormulaHint] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showCardPreview, setShowCardPreview] = useState(false);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [stage, setStage] = useState<'setup' | 'active' | 'done'>('setup');

  const eligiblePool = useMemo(() => {
    if (mode === 'calculations') return cards.filter((c) => c.cardType === 'calculation');
    const base = category === 'all' ? cards : cards.filter((c) => c.categoryId === category);
    if (mode === 'symptoms') {
      return base.filter((c) => (c.symptoms && c.symptoms.length > 0) || c.coreMetrics);
    }
    return base;
  }, [cards, category, mode]);

  const startQuiz = () => {
    const pool = eligiblePool.length >= 2 ? eligiblePool : cards;
    const picked = shuffle(pool).slice(0, Math.min(questionCount, pool.length));
    const generated: QuizQuestion[] = picked.map((card, i) => {
      let qType: Exclude<QuizMode, 'mixed'>;
      if (mode === 'mixed') {
        if (card.cardType === 'calculation') {
          qType = 'calculations';
        } else {
          const choices: Exclude<QuizMode, 'mixed'>[] =
            card.symptoms && card.symptoms.length > 0
              ? ['symptoms', 'alert', 'actions']
              : ['alert', 'actions'];
          qType = choices[i % choices.length];
        }
      } else {
        qType = mode;
      }

      if (qType === 'calculations' && card.calculation) {
        return { id: `${card.id}-${i}`, card, type: 'calculations' };
      }
      return {
        id: `${card.id}-${i}`,
        card,
        type: qType,
        options: pickDistractors(card, cards, 4),
      };
    });

    setQuestions(generated);
    setQIndex(0);
    setSelectedOptionId(null);
    setCalcInput('');
    setShowFormulaHint(false);
    setAnswered(false);
    setIsCorrect(false);
    setShowCardPreview(false);
    setScore(0);
    setStreak(0);
    setMissedIds([]);
    setStage('active');
  };

  const currentQ = questions[qIndex] ?? null;

  const handleSelectOption = (optionCard: StudyCard) => {
    if (answered || !currentQ) return;
    const ok = optionCard.id === currentQ.card.id;
    setSelectedOptionId(optionCard.id);
    setAnswered(true);
    setIsCorrect(ok);
    if (ok) {
      setScore((sc) => sc + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
      setMissedIds((prev) =>
        prev.includes(currentQ.card.id) ? prev : [...prev, currentQ.card.id]
      );
    }
  };

  const handleCheckCalc = (e: React.FormEvent) => {
    e.preventDefault();
    if (answered || !currentQ?.card.calculation) return;
    const normalized = calcInput.trim().replace(',', '.');
    const num = Number.parseFloat(normalized);
    const { numericAnswer, tolerance = 0.05 } = currentQ.card.calculation;
    const ok = Number.isFinite(num) && Math.abs(num - numericAnswer) <= tolerance;
    setAnswered(true);
    setIsCorrect(ok);
    if (ok) {
      setScore((sc) => sc + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
      setMissedIds((prev) =>
        prev.includes(currentQ.card.id) ? prev : [...prev, currentQ.card.id]
      );
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      const pct = Math.round((score / Math.max(1, questions.length)) * 100);
      onRecordQuiz(pct);
      setStage('done');
    } else {
      setQIndex((i) => i + 1);
      setSelectedOptionId(null);
      setCalcInput('');
      setShowFormulaHint(false);
      setAnswered(false);
      setIsCorrect(false);
      setShowCardPreview(false);
    }
  };

  if (stage === 'setup') {
    const modeOptions: { id: QuizMode; label: string; icon: React.ReactNode }[] = [
      { id: 'mixed', label: s.modeMixed, icon: <Trophy size={18} /> },
      { id: 'symptoms', label: s.modeSymptoms, icon: <MedicalIcon name="dyspnea" size={24} /> },
      { id: 'alert', label: s.modeAlert, icon: <MedicalIcon name="alert" size={24} /> },
      { id: 'actions', label: s.modeActions, icon: <MedicalIcon name="clipboard" size={24} /> },
      { id: 'calculations', label: s.modeCalc, icon: <Calculator size={18} /> },
    ];

    return (
      <div className="quiz-setup">
        <div className="quiz-setup-card">
          <div className="quiz-setup-header">
            <Trophy size={38} className="quiz-trophy-icon" />
            <h1>{s.quizSetupTitle}</h1>
            <p>{s.quizSetupSub}</p>
          </div>

          <div className="quiz-field">
            <label>{s.quizModeLabel}</label>
            <div className="quiz-mode-grid">
              {modeOptions.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`quiz-mode-btn ${mode === m.id ? 'is-active' : ''}`}
                  onClick={() => setMode(m.id)}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {mode !== 'calculations' && (
            <div className="quiz-field">
              <label htmlFor="quiz-cat">{s.quizCategory}</label>
              <select
                id="quiz-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
              >
                <option value="all">{s.allCategories} ({cards.length})</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {langMode === 'uk' ? cat.badge.uk : cat.badge.fi} (
                    {cards.filter((c) => c.categoryId === cat.id).length})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="quiz-field">
            <label>{s.quizCountLabel}</label>
            <div className="count-pills">
              {(mode === 'calculations' ? [5, 10] : [10, 20, 30]).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={questionCount === n ? 'is-active' : ''}
                  onClick={() => setQuestionCount(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className="btn btn--primary btn--lg" onClick={startQuiz}>
            <span>{s.startQuizBtn}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'done') {
    const accuracyPct = Math.round((score / Math.max(1, questions.length)) * 100);
    const missedCards = cards.filter((c) => missedIds.includes(c.id));

    return (
      <div className="summary-card">
        <Trophy size={56} className="summary-icon summary-icon--gold" />
        <h2>{s.quizCompleteTitle}</h2>
        <div className="summary-stats-grid">
          <div className="stat-box stat-box--mastered">
            <strong>{score} / {questions.length}</strong>
            <span>{s.score}</span>
          </div>
          <div className="stat-box stat-box--review">
            <strong>{accuracyPct}%</strong>
            <span>{s.accuracy}</span>
          </div>
          <div className="stat-box stat-box--hard">
            <strong>{Math.max(bestScore, accuracyPct)}%</strong>
            <span>{s.bestScore}</span>
          </div>
        </div>

        {missedCards.length > 0 ? (
          <div className="missed-section">
            <h3>{s.missedCards} ({missedCards.length})</h3>
            <ul className="missed-list">
              {missedCards.map((c) => (
                <li key={c.id}>
                  <MedicalIcon name={c.mainIcon} size={28} />
                  <div>
                    <strong>{langMode === 'uk' ? c.title.uk : c.title.fi}</strong>
                    {langMode === 'bilingual' && <small>{c.title.uk}</small>}
                  </div>
                  <span className="missed-cat">
                    {CATEGORY_MAP[c.categoryId].badge.fi}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="perfect-msg">🎉 {s.allPerfect}</p>
        )}

        <div className="summary-actions">
          {missedCards.length > 0 && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onReviewMissed(missedIds)}
            >
              <Layers size={17} />
              <span>{s.reviewMissed}</span>
            </button>
          )}
          <button type="button" className="btn btn--secondary" onClick={() => setStage('setup')}>
            <RefreshCcw size={17} />
            <span>{s.newQuiz}</span>
          </button>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;

  const pct = Math.round(((qIndex + (answered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="quiz-active">
      <div className="quiz-hud">
        <span>
          {s.questionOf} <strong>{qIndex + 1} / {questions.length}</strong>
        </span>
        <div className="study-progress-bar">
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="hud-badges">
          <span className="hud-badge">
            <Trophy size={14} /> {score}
          </span>
          {streak > 1 && (
            <span className="hud-badge hud-badge--streak">
              <Flame size={14} /> {streak}
            </span>
          )}
        </div>
      </div>

      <div className="quiz-card">
        <div className="quiz-prompt-badge">
          {currentQ.type === 'symptoms' && s.promptSymptoms}
          {currentQ.type === 'alert' && s.promptAlert}
          {currentQ.type === 'actions' && s.promptActions}
          {currentQ.type === 'calculations' && s.promptCalc}
        </div>

        {/* QUESTION STIMULUS */}
        {currentQ.type === 'symptoms' && (
          <div className="stimulus-box stimulus-box--cream">
            <div className="stimulus-bullets">
              {currentQ.card.whatHappens.bullets.map((b, i) => (
                <p key={i}>• {formatText(b.fi, b.uk, langMode)}</p>
              ))}
            </div>
            {currentQ.card.symptoms && (
              <div className="stimulus-symptoms">
                {currentQ.card.symptoms.map((sym, i) => (
                  <div key={i} className="stimulus-sym-chip">
                    <MedicalIcon name={sym.icon} size={34} />
                    <span>{formatText(sym.label.fi, sym.label.uk, langMode)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(currentQ.type === 'alert' || currentQ.type === 'actions') && (
          <div className="stimulus-box stimulus-box--red">
            <MedicalIcon name={currentQ.card.mainIcon} size={58} />
            <div>
              <span className="vcard-category-pill">
                {langMode === 'uk'
                  ? CATEGORY_MAP[currentQ.card.categoryId].badge.uk
                  : CATEGORY_MAP[currentQ.card.categoryId].badge.fi}
              </span>
              <h2>{langMode === 'uk' ? currentQ.card.title.uk : currentQ.card.title.fi}</h2>
              {langMode === 'bilingual' && <div className="stim-sub">{currentQ.card.title.uk}</div>}
              <p>{formatText(currentQ.card.subtitle.fi, currentQ.card.subtitle.uk, langMode)}</p>
            </div>
          </div>
        )}

        {currentQ.type === 'calculations' && currentQ.card.calculation && (
          <div className="stimulus-box stimulus-box--calc">
            <p className="calc-q-problem">
              {formatText(
                currentQ.card.calculation.problem.fi,
                currentQ.card.calculation.problem.uk,
                langMode
              )}
            </p>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => setShowFormulaHint((v) => !v)}
            >
              <HelpCircle size={15} /> {s.showFormulaHint}
            </button>
            {showFormulaHint && (
              <div className="vcard-calc-formula">{currentQ.card.calculation.formula}</div>
            )}

            <form className="calc-form" onSubmit={handleCheckCalc}>
              <input
                type="text"
                inputMode="decimal"
                value={calcInput}
                onChange={(e) => setCalcInput(e.target.value)}
                disabled={answered}
                placeholder="0"
                autoFocus
              />
              <span className="calc-unit">{currentQ.card.calculation.unit}</span>
              {!answered && (
                <button type="submit" className="btn btn--primary" disabled={!calcInput.trim()}>
                  {s.checkAnswer}
                </button>
              )}
            </form>

            {answered && (
              <div className="calc-solution">
                <strong>
                  {s.correct.replace('!', '')}: {currentQ.card.calculation.answerDisplay}
                </strong>
                <ol>
                  {currentQ.card.calculation.steps.map((step, i) => (
                    <li key={i}>{formatText(step.fi, step.uk, langMode)}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {/* MCQ OPTIONS */}
        {currentQ.type !== 'calculations' && currentQ.options && (
          <div className="options-grid">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const isAnswer = opt.id === currentQ.card.id;
              let cls = 'option-btn';
              if (answered) {
                if (isAnswer) cls += ' is-correct';
                else if (isSelected) cls += ' is-wrong';
                else cls += ' is-dim';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  className={cls}
                  disabled={answered}
                  onClick={() => handleSelectOption(opt)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  <span className="option-text">
                    {currentQ.type === 'symptoms' && (
                      <>
                        <strong>{langMode === 'uk' ? opt.title.uk : opt.title.fi}</strong>
                        {langMode === 'bilingual' && <small>{opt.title.uk}</small>}
                      </>
                    )}
                    {currentQ.type === 'alert' && (
                      <span>{formatText(opt.alert.fi, opt.alert.uk, langMode)}</span>
                    )}
                    {currentQ.type === 'actions' && (
                      <span>
                        {opt.nursingActions
                          .slice(0, 2)
                          .map((a) => (langMode === 'uk' ? a.uk : a.fi))
                          .join(' • ')}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* FEEDBACK BAR */}
        {answered && (
          <div className={`quiz-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
            <div className="feedback-msg">
              {isCorrect ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
              <span>{isCorrect ? s.correct : s.incorrect}</span>
            </div>
            <div className="feedback-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setShowCardPreview((v) => !v)}
              >
                {showCardPreview ? <EyeOff size={16} /> : <Eye size={16} />}
                <span>{showCardPreview ? s.hideFullCard : s.showFullCard}</span>
              </button>
              <button type="button" className="btn btn--primary" onClick={handleNext}>
                <span>{qIndex + 1 >= questions.length ? s.finishQuiz : s.nextQuestion}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {answered && showCardPreview && (
          <div className="quiz-card-preview">
            <VisualStudyCard card={currentQ.card} langMode={langMode} uiLang={uiLang} />
          </div>
        )}
      </div>
    </div>
  );
};
