import { useCallback, useEffect, useState } from 'react';
import { CardProgress, CategoryId, MasteryStatus, StudyCard, StudyProgressState } from '../types/cards';

const STORAGE_KEY = 'hoitotyo_progress_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const defaultState: StudyProgressState = {
  cards: {},
  stats: {
    totalReviewed: 0,
    quizBestScore: 0,
    quizzesCompleted: 0,
    streakDays: 1,
    lastStudyDate: getTodayKey(),
  },
};

function loadInitialState(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      cards: parsed.cards ?? {},
      stats: {
        totalReviewed: parsed.stats?.totalReviewed ?? 0,
        quizBestScore: parsed.stats?.quizBestScore ?? 0,
        quizzesCompleted: parsed.stats?.quizzesCompleted ?? 0,
        streakDays: parsed.stats?.streakDays ?? 1,
        lastStudyDate: parsed.stats?.lastStudyDate ?? getTodayKey(),
      },
    };
  } catch {
    return defaultState;
  }
}

export function useStudyProgress(allCards: StudyCard[]) {
  const [state, setState] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const getCardProgress = useCallback(
    (cardId: string): CardProgress => {
      return (
        state.cards[cardId] ?? {
          status: 'new',
          reviewCount: 0,
          lastReviewedAt: 0,
          starred: false,
        }
      );
    },
    [state.cards]
  );

  const computeStreak = (prevDate: string, prevStreak: number) => {
    const today = getTodayKey();
    if (prevDate === today) return { lastStudyDate: today, streakDays: Math.max(1, prevStreak) };
    const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
    if (prevDate === yesterday) return { lastStudyDate: today, streakDays: prevStreak + 1 };
    return { lastStudyDate: today, streakDays: 1 };
  };

  const rateCard = useCallback((cardId: string, status: MasteryStatus) => {
    setState((prev) => {
      const existing = prev.cards[cardId] ?? {
        status: 'new' as MasteryStatus,
        reviewCount: 0,
        lastReviewedAt: 0,
        starred: false,
      };
      const streak = computeStreak(prev.stats.lastStudyDate, prev.stats.streakDays);
      return {
        cards: {
          ...prev.cards,
          [cardId]: {
            ...existing,
            status,
            reviewCount: existing.reviewCount + 1,
            lastReviewedAt: Date.now(),
          },
        },
        stats: {
          ...prev.stats,
          ...streak,
          totalReviewed: prev.stats.totalReviewed + 1,
        },
      };
    });
  }, []);

  const toggleStar = useCallback((cardId: string) => {
    setState((prev) => {
      const existing = prev.cards[cardId] ?? {
        status: 'new' as MasteryStatus,
        reviewCount: 0,
        lastReviewedAt: 0,
        starred: false,
      };
      return {
        ...prev,
        cards: {
          ...prev.cards,
          [cardId]: {
            ...existing,
            starred: !existing.starred,
          },
        },
      };
    });
  }, []);

  const recordQuizResult = useCallback((accuracyPct: number) => {
    setState((prev) => {
      const streak = computeStreak(prev.stats.lastStudyDate, prev.stats.streakDays);
      return {
        ...prev,
        stats: {
          ...prev.stats,
          ...streak,
          quizzesCompleted: prev.stats.quizzesCompleted + 1,
          quizBestScore: Math.max(prev.stats.quizBestScore, accuracyPct),
        },
      };
    });
  }, []);

  const getCategoryStats = useCallback(
    (categoryId: CategoryId | 'all') => {
      const subset =
        categoryId === 'all' ? allCards : allCards.filter((c) => c.categoryId === categoryId);
      let mastered = 0;
      let review = 0;
      let hard = 0;
      let starred = 0;
      for (const c of subset) {
        const p = state.cards[c.id];
        if (!p) continue;
        if (p.status === 'mastered') mastered++;
        else if (p.status === 'review') review++;
        else if (p.status === 'hard') hard++;
        if (p.starred) starred++;
      }
      return {
        total: subset.length,
        mastered,
        review,
        hard,
        starred,
        newCount: subset.length - mastered - review - hard,
      };
    },
    [allCards, state.cards]
  );

  const resetProgress = useCallback(() => {
    setState({
      cards: {},
      stats: {
        totalReviewed: 0,
        quizBestScore: 0,
        quizzesCompleted: 0,
        streakDays: 1,
        lastStudyDate: getTodayKey(),
      },
    });
  }, []);

  const overall = getCategoryStats('all');

  return {
    progress: state,
    overall,
    getCardProgress,
    rateCard,
    toggleStar,
    recordQuizResult,
    getCategoryStats,
    resetProgress,
  };
}
