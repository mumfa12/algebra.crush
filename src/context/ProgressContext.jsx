import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ALL_CHAPTERS, getChaptersByGrade } from '../data/chapters/index.js';
import { ALL_LEVELS } from '../data/levels.js';
import { AVATAR_CATALOG } from '../data/leaderboardData.js';
import { audioEngine } from '../utils/audioEngine.js';

const STORAGE_KEY = 'algebra_crush_progress_v3';
const LEGACY_KEY = 'algebra_crush_learning_progress_v2';

const DEFAULT_PROGRESS = {
  // User Profile & Audio Settings
  username: 'Pejuang TKA',
  schoolLabel: 'Siswa SMA/SMK Indonesia',
  avatarId: 'algi-crown',
  xp: 100,
  soundEnabled: true,
  musicEnabled: false,

  // Power-Up Inventory
  powerUps: {
    hint: 5,
    shuffle: 4,
    extraMoves: 3,
    scoreBooster: 3,
  },

  // Learning Progress
  studiedSubbabs: {}, // { [chapterId]: string[] }
  studiedExamples: {}, // { [chapterId]: string[] }
  quickQuizSolved: {}, // { [quizId]: boolean }
  completedChapters: [], // string[]
  lastStudiedChapterId: 'k10-bab1',
  chapterQuizzes: {}, // { [chapterId]: { attempts, bestScore, lastScore, correctCount, totalQuestions, answers, updatedAt } }

  // Practice & Game Progress
  totalExercisesAnswered: 0,
  totalExercisesCorrect: 0,
  totalPracticeSessions: 0,
  totalGameScore: 0,
  bestLevelScore: 0,
  levelRecords: {}, // { [levelId]: { stars: 1|2|3, bestScore: number, plays: number, completedAt: string } }
  gameHistory: [], // [{ id, levelId, levelTitle, score, stars, won, playedAt }]
  tkaHistory: [], // [{ id, packageId, packageName, score100, score1000, correct, wrong, empty, total, durationSec, categoryStats, completedAt }]
};

const ProgressContext = createContext(null);

function loadInitialProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      powerUps: {
        ...DEFAULT_PROGRESS.powerUps,
        ...(parsed.powerUps || {}),
      },
      studiedSubbabs: parsed.studiedSubbabs || {},
      studiedExamples: parsed.studiedExamples || {},
      quickQuizSolved: parsed.quickQuizSolved || {},
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters
        : [],
      chapterQuizzes: parsed.chapterQuizzes || {},
      levelRecords: parsed.levelRecords || {},
      gameHistory: Array.isArray(parsed.gameHistory) ? parsed.gameHistory : [],
      tkaHistory: Array.isArray(parsed.tkaHistory) ? parsed.tkaHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    audioEngine.configure({
      sfxEnabled: progress.soundEnabled,
      musicEnabled: progress.musicEnabled,
    });
  }, [progress.soundEnabled, progress.musicEnabled]);

  const updateProfile = ({ username, schoolLabel, avatarId }) => {
    setProgress((prev) => ({
      ...prev,
      username:
        typeof username === 'string' && username.trim()
          ? username.trim().slice(0, 32)
          : prev.username,
      schoolLabel:
        typeof schoolLabel === 'string' && schoolLabel.trim()
          ? schoolLabel.trim().slice(0, 48)
          : prev.schoolLabel,
      avatarId: avatarId || prev.avatarId,
    }));
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      audioEngine.configure({ sfxEnabled: next });
      if (next) audioEngine.playClick();
      return { ...prev, soundEnabled: next };
    });
  };

  const toggleMusic = () => {
    setProgress((prev) => {
      const next = !prev.musicEnabled;
      audioEngine.configure({ musicEnabled: next });
      return { ...prev, musicEnabled: next };
    });
  };

  const consumePowerUp = (key) => {
    let allowed = false;
    setProgress((prev) => {
      const current = prev.powerUps?.[key] ?? 0;
      if (current <= 0) return prev;
      allowed = true;
      return {
        ...prev,
        powerUps: {
          ...prev.powerUps,
          [key]: current - 1,
        },
      };
    });
    return allowed;
  };

  const grantPowerUp = (key, amount = 1) => {
    setProgress((prev) => ({
      ...prev,
      powerUps: {
        ...prev.powerUps,
        [key]: (prev.powerUps?.[key] ?? 0) + amount,
      },
    }));
  };

  const setLastStudiedChapter = (chapterId) => {
    setProgress((prev) => ({
      ...prev,
      lastStudiedChapterId: chapterId,
    }));
  };

  const toggleSubbabStudied = (chapterId, subbabId) => {
    setProgress((prev) => {
      const current = prev.studiedSubbabs[chapterId] || [];
      const exists = current.includes(subbabId);
      const updated = exists
        ? current.filter((id) => id !== subbabId)
        : [...current, subbabId];
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 20,
        lastStudiedChapterId: chapterId,
        studiedSubbabs: {
          ...prev.studiedSubbabs,
          [chapterId]: updated,
        },
      };
    });
  };

  const markAllSubbabsStudied = (chapter) => {
    if (!chapter) return;
    const allSubIds = (chapter.subbab || []).map((s) => s.id);
    const allExIds = (chapter.contohSoal || []).map((c) => c.id);
    setProgress((prev) => {
      const prevCount = (prev.studiedSubbabs[chapter.id] || []).length;
      const newlyAdded = Math.max(0, allSubIds.length - prevCount);
      return {
        ...prev,
        xp: prev.xp + newlyAdded * 20,
        lastStudiedChapterId: chapter.id,
        studiedSubbabs: {
          ...prev.studiedSubbabs,
          [chapter.id]: allSubIds,
        },
        studiedExamples: {
          ...prev.studiedExamples,
          [chapter.id]: allExIds,
        },
      };
    });
  };

  const markExampleStudied = (chapterId, exampleId) => {
    setProgress((prev) => {
      const current = prev.studiedExamples[chapterId] || [];
      if (current.includes(exampleId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        studiedExamples: {
          ...prev.studiedExamples,
          [chapterId]: [...current, exampleId],
        },
      };
    });
  };

  const recordQuickQuizSolved = (quizId, isCorrect) => {
    setProgress((prev) => {
      const already = Boolean(prev.quickQuizSolved?.[quizId]);
      return {
        ...prev,
        xp: prev.xp + (isCorrect && !already ? 15 : isCorrect ? 5 : 0),
        totalExercisesAnswered: prev.totalExercisesAnswered + 1,
        totalExercisesCorrect: prev.totalExercisesCorrect + (isCorrect ? 1 : 0),
        quickQuizSolved: {
          ...prev.quickQuizSolved,
          [quizId]: already || isCorrect,
        },
      };
    });
  };

  const toggleChapterCompleted = (chapterId, forceComplete = null) => {
    setProgress((prev) => {
      const isDone = prev.completedChapters.includes(chapterId);
      const shouldComplete = forceComplete !== null ? forceComplete : !isDone;
      const nextCompleted = shouldComplete
        ? Array.from(new Set([...prev.completedChapters, chapterId]))
        : prev.completedChapters.filter((id) => id !== chapterId);
      return {
        ...prev,
        xp: shouldComplete && !isDone ? prev.xp + 75 : prev.xp,
        completedChapters: nextCompleted,
      };
    });
  };

  const recordChapterQuiz = (chapterId, correctCount, totalQuestions, answersMap) => {
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    setProgress((prev) => {
      const existing = prev.chapterQuizzes[chapterId];
      const bestScore = existing ? Math.max(existing.bestScore, score) : score;
      const attempts = existing ? existing.attempts + 1 : 1;
      const autoComplete =
        score >= 70 && !prev.completedChapters.includes(chapterId)
          ? [...prev.completedChapters, chapterId]
          : prev.completedChapters;

      const earnedXp = correctCount * 12 + (score >= 80 ? 50 : 0);

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        lastStudiedChapterId: chapterId,
        completedChapters: autoComplete,
        totalExercisesAnswered: prev.totalExercisesAnswered + totalQuestions,
        totalExercisesCorrect: prev.totalExercisesCorrect + correctCount,
        totalPracticeSessions: prev.totalPracticeSessions + 1,
        powerUps:
          score >= 80
            ? { ...prev.powerUps, hint: (prev.powerUps?.hint || 0) + 1 }
            : prev.powerUps,
        chapterQuizzes: {
          ...prev.chapterQuizzes,
          [chapterId]: {
            attempts,
            bestScore,
            lastScore: score,
            correctCount,
            totalQuestions,
            answers: answersMap,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordSingleQuestionAttempt = (isCorrect) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + (isCorrect ? 20 : 4),
      totalExercisesAnswered: prev.totalExercisesAnswered + 1,
      totalExercisesCorrect: prev.totalExercisesCorrect + (isCorrect ? 1 : 0),
    }));
  };

  const recordLevelSession = (level, score, stars, won) => {
    setProgress((prev) => {
      const levelId = level.id;
      const prevRec = prev.levelRecords[levelId];
      const bestStars = won
        ? prevRec
          ? Math.max(prevRec.stars, stars)
          : stars
        : prevRec?.stars || 0;
      const bestScore = prevRec ? Math.max(prevRec.bestScore, score) : score;
      const plays = (prevRec?.plays || 0) + 1;

      const isFirstClear = won && (!prevRec || prevRec.stars === 0);
      const earnedXp = won
        ? (level.rewardXp || 60) + stars * 25 + (isFirstClear ? 40 : 0)
        : 15;

      // Grant bonus power-up when earning 3 stars!
      const nextPowerUps = { ...prev.powerUps };
      if (won && stars === 3) {
        nextPowerUps.hint = (nextPowerUps.hint || 0) + 1;
        if (isFirstClear) {
          nextPowerUps.extraMoves = (nextPowerUps.extraMoves || 0) + 1;
        }
      }

      const historyEntry = {
        id: `game-${Date.now()}`,
        levelId,
        levelTitle: level.levelTitle,
        worldTitle: level.worldTitle,
        score,
        stars: won ? stars : 0,
        won,
        playedAt: new Date().toISOString(),
      };

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        powerUps: nextPowerUps,
        totalGameScore: won ? prev.totalGameScore + score : prev.totalGameScore,
        bestLevelScore: Math.max(prev.bestLevelScore, score),
        levelRecords: won
          ? {
              ...prev.levelRecords,
              [levelId]: {
                stars: bestStars,
                bestScore,
                plays,
                completedAt: new Date().toISOString(),
              },
            }
          : prev.levelRecords,
        gameHistory: [historyEntry, ...(prev.gameHistory || [])].slice(0, 30),
      };
    });
  };

  // Alias for backward compatibility
  const recordLevelWin = (levelId, score, stars) => {
    const lvl = ALL_LEVELS.find((l) => l.id === levelId) || {
      id: levelId,
      levelTitle: `Level ${levelId}`,
      rewardXp: 70,
    };
    recordLevelSession(lvl, score, stars, true);
  };

  const recordTkaAttempt = (attemptResult) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + attemptResult.correct * 18 + 60,
      totalExercisesAnswered: prev.totalExercisesAnswered + attemptResult.total,
      totalExercisesCorrect: prev.totalExercisesCorrect + attemptResult.correct,
      totalPracticeSessions: prev.totalPracticeSessions + 1,
      powerUps: {
        ...prev.powerUps,
        scoreBooster: (prev.powerUps?.scoreBooster || 0) + 1,
      },
      tkaHistory: [
        {
          id: `tka-${Date.now()}`,
          ...attemptResult,
          completedAt: new Date().toISOString(),
        },
        ...prev.tkaHistory,
      ].slice(0, 30),
    }));
  };

  const resetAllProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_KEY);
    setProgress(DEFAULT_PROGRESS);
  };

  const getChapterProgress = (chapter) => {
    if (!chapter) return 0;
    if (progress.completedChapters.includes(chapter.id)) return 100;

    const totalSubs = (chapter.subbab || []).length || 1;
    const doneSubs = (progress.studiedSubbabs[chapter.id] || []).length;
    const subRatio = Math.min(1, doneSubs / totalSubs);

    const totalEx = (chapter.contohSoal || []).length || 1;
    const doneEx = (progress.studiedExamples[chapter.id] || []).length;
    const exRatio = Math.min(1, doneEx / totalEx);

    const quizRec = progress.chapterQuizzes[chapter.id];
    const quizRatio = quizRec ? Math.min(1, Math.max(0.3, quizRec.bestScore / 100)) : 0;

    return Math.min(100, Math.round(subRatio * 50 + exRatio * 15 + quizRatio * 35));
  };

  const getGradeProgress = (grade) => {
    const chapters = getChaptersByGrade(grade);
    if (!chapters.length) {
      return { percentage: 0, completedCount: 0, totalCount: 0, avgQuizScore: 0 };
    }
    let sumPct = 0;
    let completedCount = 0;
    let quizSum = 0;
    let quizCount = 0;

    chapters.forEach((ch) => {
      const pct = getChapterProgress(ch);
      sumPct += pct;
      if (progress.completedChapters.includes(ch.id) || pct === 100) {
        completedCount += 1;
      }
      if (progress.chapterQuizzes[ch.id]) {
        quizSum += progress.chapterQuizzes[ch.id].bestScore;
        quizCount += 1;
      }
    });

    return {
      percentage: Math.round(sumPct / chapters.length),
      completedCount,
      totalCount: chapters.length,
      avgQuizScore: quizCount > 0 ? Math.round(quizSum / quizCount) : 0,
    };
  };

  const isLevelUnlocked = (level) => {
    if (!level) return false;
    // Unlock the first level of each of the 3 Worlds (Level 1, Level 46, Level 96) so students of Kelas 10, 11, or 12 can jump into their World!
    if (level.id === 1 || level.id === 46 || level.id === 96) return true;
    const prevLevelRecord = progress.levelRecords[level.id - 1];
    if (prevLevelRecord && prevLevelRecord.stars >= 1) return true;
    // Also unlock if student already completed the corresponding chapter in Learning Center
    if (progress.completedChapters.includes(level.chapterId)) {
      if (level.stageInChapter === 1) return true;
    }
    return false;
  };

  const achievementsList = useMemo(() => {
    const totalStars = Object.values(progress.levelRecords).reduce(
      (acc, r) => acc + (r?.stars || 0),
      0
    );
    const completedLevels = Object.values(progress.levelRecords).filter(
      (r) => (r?.stars || 0) >= 1
    ).length;
    const threeStarLevels = Object.values(progress.levelRecords).filter(
      (r) => r?.stars === 3
    ).length;
    const totalStudiedSubbabsCount = Object.values(progress.studiedSubbabs).reduce(
      (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
      0
    );
    const completedChaptersCount = ALL_CHAPTERS.filter(
      (ch) => progress.completedChapters.includes(ch.id) || getChapterProgress(ch) === 100
    ).length;
    const accuracy =
      progress.totalExercisesAnswered > 0
        ? Math.round(
            (progress.totalExercisesCorrect / progress.totalExercisesAnswered) * 100
          )
        : 0;

    return [
      {
        id: 'ach-first-learn',
        icon: '📖',
        title: 'Penjelajah Konsep',
        desc: 'Mempelajari minimal 3 submateri di Learning Center',
        unlocked: totalStudiedSubbabsCount >= 3,
      },
      {
        id: 'ach-first-win',
        icon: '🎮',
        title: 'Kemenangan Perdana',
        desc: 'Menyelesaikan level pertama di arena Match-3 Algebra Crush',
        unlocked: completedLevels >= 1,
      },
      {
        id: 'ach-perfectionist',
        icon: '🌟',
        title: 'Bintang Sempurna',
        desc: 'Meraih 3 Bintang penuh pada sebuah level permainan',
        unlocked: threeStarLevels >= 1,
      },
      {
        id: 'ach-star-collector',
        icon: '⭐',
        title: 'Kolektor Bintang',
        desc: 'Mengumpulkan minimal 15 Bintang dari peta petualangan',
        unlocked: totalStars >= 15,
      },
      {
        id: 'ach-chapter-hero',
        icon: '🎓',
        title: 'Penakluk Bab',
        desc: 'Menyelesaikan 3 bab materi matematika secara tuntas',
        unlocked: completedChaptersCount >= 3,
      },
      {
        id: 'ach-sniper',
        icon: '🎯',
        title: 'Akurasi Tajam',
        desc: 'Menjawab minimal 15 soal latihan dengan akurasi ≥ 75%',
        unlocked: progress.totalExercisesAnswered >= 15 && accuracy >= 75,
      },
      {
        id: 'ach-tka-ready',
        icon: '📝',
        title: 'Pejuang Simulasi TKA',
        desc: 'Menyelesaikan minimal 1 sesi ujian simulasi TKA Practice',
        unlocked: progress.tkaHistory.length >= 1,
      },
      {
        id: 'ach-grandmaster',
        icon: '👑',
        title: 'Grandmaster Algebra Crush',
        desc: 'Mengumpulkan ≥ 2.500 XP atau menyelesaikan 10 bab kurikulum',
        unlocked: progress.xp >= 2500 || completedChaptersCount >= 10,
      },
    ];
  }, [progress]);

  const summaryStats = useMemo(() => {
    const totalStars = Object.values(progress.levelRecords).reduce(
      (acc, r) => acc + (r?.stars || 0),
      0
    );
    const completedLevelIds = Object.keys(progress.levelRecords)
      .map(Number)
      .filter((id) => progress.levelRecords[id]?.stars > 0);
    const highestLevel =
      completedLevelIds.length > 0 ? Math.max(...completedLevelIds) : 0;

    const totalStudiedSubbabsCount = Object.values(progress.studiedSubbabs).reduce(
      (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
      0
    );
    const totalAllSubbabsCount = ALL_CHAPTERS.reduce(
      (acc, ch) => acc + (ch.subbab?.length || 0),
      0
    );

    const overallMaterialPercentage =
      ALL_CHAPTERS.length > 0
        ? Math.round(
            ALL_CHAPTERS.reduce((acc, ch) => acc + getChapterProgress(ch), 0) /
              ALL_CHAPTERS.length
          )
        : 0;

    const completedChaptersCount = ALL_CHAPTERS.filter(
      (ch) => progress.completedChapters.includes(ch.id) || getChapterProgress(ch) === 100
    ).length;

    const accuracy =
      progress.totalExercisesAnswered > 0
        ? Math.round(
            (progress.totalExercisesCorrect / progress.totalExercisesAnswered) * 100
          )
        : 0;

    const unlockedAchievementsCount = achievementsList.filter(
      (a) => a.unlocked
    ).length;

    const currentAvatar =
      AVATAR_CATALOG.find((a) => a.id === progress.avatarId) ||
      AVATAR_CATALOG[0];

    const playerRankLevel = Math.max(1, Math.floor((progress.xp || 100) / 250) + 1);

    return {
      totalStars,
      maxPossibleStars: ALL_LEVELS.length * 3,
      completedLevelsCount: completedLevelIds.length,
      totalLevelsCount: ALL_LEVELS.length,
      highestLevel,
      totalStudiedSubbabsCount,
      totalAllSubbabsCount,
      completedChaptersCount,
      totalChaptersCount: ALL_CHAPTERS.length,
      overallMaterialPercentage,
      accuracy,
      unlockedAchievementsCount,
      totalAchievementsCount: achievementsList.length,
      currentAvatar,
      playerRankLevel,
    };
  }, [progress, achievementsList]);

  const value = {
    progress,
    summaryStats,
    achievementsList,
    updateProfile,
    toggleSound,
    toggleMusic,
    consumePowerUp,
    grantPowerUp,
    setLastStudiedChapter,
    toggleSubbabStudied,
    markAllSubbabsStudied,
    markExampleStudied,
    recordQuickQuizSolved,
    toggleChapterCompleted,
    recordChapterQuiz,
    recordSingleQuestionAttempt,
    recordLevelSession,
    recordLevelWin,
    recordTkaAttempt,
    resetAllProgress,
    getChapterProgress,
    getGradeProgress,
    isLevelUnlocked,
  };

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
