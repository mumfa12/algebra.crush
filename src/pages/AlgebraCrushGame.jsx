import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Gamepad2,
  Star,
  Sparkles,
  BookOpen,
  RotateCcw,
  Shuffle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Lock,
  Trophy,
  Zap,
  Crown,
  CheckCircle2,
  HelpCircle,
  Pause,
  Play,
  PlusCircle,
  Rocket,
  Clock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  LIKE_TERM_FAMILIES,
  GAME_WORLDS,
  ALL_LEVELS,
  getLevelsByWorld,
  getLevelById,
  getFamilyById,
} from '../data/levels.js';
import { getChapterById } from '../data/chapters/index.js';
import { getMathChallengeForLevel } from '../data/mathChallenges.js';
import {
  BOARD_SIZE,
  createRandomTile,
  generatePlayableBoard,
  findMatches,
  swapGridTiles,
  applyGravityAndRefill,
  calculateMatchReward,
  findValidHint,
  shuffleBoardTiles,
  explainUnlikeTerms,
} from '../game-engine/matchEngine.js';
import { MathText, FormulaCard } from '../components/MathText.jsx';
import { useProgress } from '../hooks/useProgress.js';
import MascotAlgi from '../assets/MascotAlgi.jsx';
import { audioEngine } from '../utils/audioEngine.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default function AlgebraCrushGame() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    progress,
    summaryStats,
    isLevelUnlocked,
    recordLevelSession,
    recordSingleQuestionAttempt,
    consumePowerUp,
    toggleSound,
  } = useProgress();

  const levelParam = searchParams.get('level');

  const [viewMode, setViewMode] = useState(levelParam ? 'play' : 'map');
  const [selectedWorldNum, setSelectedWorldNum] = useState(1);
  const [previewLevel, setPreviewLevel] = useState(null);
  const [activeLevelId, setActiveLevelId] = useState(
    levelParam ? Number(levelParam) : 1
  );

  // Gameplay Board & Animation States
  const [board, setBoard] = useState(() => generatePlayableBoard());
  const [selectedCell, setSelectedCell] = useState(null);
  const [animatingMatches, setAnimatingMatches] = useState(new Set());
  const [fallingCols, setFallingCols] = useState(new Set());
  const [hintCells, setHintCells] = useState([]);
  const [isBusy, setIsBusy] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // HUD & Power-Up States
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [movesLeft, setMovesLeft] = useState(20);
  const [missionCount, setMissionCount] = useState(0);
  const [comboText, setComboText] = useState('');
  const [algebraFeedback, setAlgebraFeedback] = useState(
    'Cocokkan minimal 3 suku sejenis (mis. x, 2x, 3x atau sesama x²)!'
  );
  const [challengeCharge, setChallengeCharge] = useState(35); // 0..100
  const [successfulSwaps, setSuccessfulSwaps] = useState(0);
  const [challengeSeq, setChallengeSeq] = useState(0);
  const [boosterTurnsLeft, setBoosterTurnsLeft] = useState(0);

  // Modals: Formula Guide, Timed Math Challenge, Victory/End Modal
  const [showFormulaDrawer, setShowFormulaDrawer] = useState(false);
  const [challengeModal, setChallengeModal] = useState(null); // { question, selected, revealed, isCorrect, timeLeft }
  const [endModal, setEndModal] = useState(null);

  const dragStartRef = useRef(null);

  const currentLevel = useMemo(
    () => getLevelById(activeLevelId),
    [activeLevelId]
  );
  const currentChapter = useMemo(
    () => getChapterById(currentLevel.chapterId),
    [currentLevel]
  );

  // Smooth animated score counter
  useEffect(() => {
    if (displayScore === score) return undefined;
    const diff = score - displayScore;
    const step = diff > 0 ? Math.max(5, Math.ceil(diff / 8)) : diff;
    const t = setTimeout(() => {
      setDisplayScore((prev) =>
        diff > 0 ? Math.min(score, prev + step) : score
      );
    }, 28);
    return () => clearTimeout(t);
  }, [score, displayScore]);

  const startLevel = useCallback(
    (lvlId) => {
      const lvl = getLevelById(lvlId);
      audioEngine.playClick();
      setActiveLevelId(lvl.id);
      setSelectedWorldNum(lvl.worldNumber);
      setPreviewLevel(null);
      setBoard(generatePlayableBoard());
      setSelectedCell(null);
      setAnimatingMatches(new Set());
      setFallingCols(new Set());
      setHintCells([]);
      setIsBusy(false);
      setIsPaused(false);
      setScore(0);
      setDisplayScore(0);
      setMovesLeft(lvl.moves);
      setMissionCount(0);
      setComboText('');
      setAlgebraFeedback(
        `Misi: ${lvl.mission.ruleHint}`
      );
      setChallengeCharge(35);
      setSuccessfulSwaps(0);
      setChallengeSeq(0);
      setBoosterTurnsLeft(0);
      setChallengeModal(null);
      setEndModal(null);
      setShowFormulaDrawer(false);
      setViewMode('play');
      setSearchParams({ level: String(lvl.id) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setSearchParams]
  );

  useEffect(() => {
    if (levelParam) {
      const parsed = Number(levelParam);
      if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= ALL_LEVELS.length) {
        if (parsed !== activeLevelId || viewMode !== 'play') {
          startLevel(parsed);
        }
      }
    }
  }, [levelParam]);

  // Countdown timer inside Math Challenge popup
  useEffect(() => {
    if (!challengeModal || challengeModal.revealed || isPaused) {
      return undefined;
    }
    if (challengeModal.timeLeft <= 0) {
      audioEngine.playWrong();
      recordSingleQuestionAttempt(false);
      setChallengeModal((prev) =>
        prev
          ? { ...prev, revealed: true, isCorrect: false, timedOut: true }
          : null
      );
      return undefined;
    }
    const timer = setTimeout(() => {
      setChallengeModal((prev) =>
        prev ? { ...prev, timeLeft: prev.timeLeft - 1 } : null
      );
    }, 1000);
    return () => clearTimeout(timer);
  }, [challengeModal, isPaused]);

  const openMathChallengePopup = useCallback(
    (seqNum) => {
      const q = getMathChallengeForLevel(currentLevel, seqNum);
      audioEngine.playPowerUp();
      setChallengeModal({
        question: q,
        selected: null,
        revealed: false,
        isCorrect: false,
        timedOut: false,
        timeLeft: q.timerSec || 30,
      });
    },
    [currentLevel]
  );

  // Resolve board cascades iteratively using modular game-engine
  const resolveBoardCascades = useCallback(
    async (workingGrid, targetFamilyId, activeBoosterMultiplier) => {
      let currentGrid = workingGrid.map((row) => [...row]);
      let cascadeStep = 0;
      let totalCascades = 0;
      let latestCharge = challengeCharge;

      while (true) {
        const { matched, specialsToSpawn, equations } = findMatches(currentGrid);
        if (matched.size === 0) break;

        cascadeStep += 1;
        totalCascades = cascadeStep;
        setAnimatingMatches(matched);

        if (cascadeStep >= 2) {
          audioEngine.playCombo(cascadeStep);
          setComboText(
            `🔥 COMBO x${cascadeStep}! ${equations[0] ? `(${equations[0]})` : ''}`
          );
        } else {
          audioEngine.playMatch(1);
          if (equations[0]) {
            setComboText(`✨ ${equations[0]}`);
          }
        }

        if (equations.length > 0) {
          setAlgebraFeedback(`Suku Sejenis Disederhanakan: ${equations.join('  •  ')}`);
        }

        await new Promise((r) => setTimeout(r, 240));

        const { gainedScore, gainedMission } = calculateMatchReward(
          currentGrid,
          matched,
          targetFamilyId,
          cascadeStep,
          activeBoosterMultiplier
        );

        const impactedCols = new Set();
        matched.forEach((key) => {
          const [r, c] = key.split(',').map(Number);
          impactedCols.add(c);
          currentGrid[r][c] = null;
        });

        specialsToSpawn.forEach((sp) => {
          if (!currentGrid[sp.r][sp.c]) {
            currentGrid[sp.r][sp.c] = createRandomTile(sp.familyId, sp.special);
          }
        });

        setAnimatingMatches(new Set());
        setFallingCols(impactedCols);

        currentGrid = applyGravityAndRefill(currentGrid);

        setBoard(currentGrid.map((row) => [...row]));
        setScore((s) => s + gainedScore);
        setMissionCount((m) => m + gainedMission);
        latestCharge = Math.min(100, latestCharge + matched.size * 8);
        setChallengeCharge(latestCharge);

        await new Promise((r) => setTimeout(r, 190));
        setFallingCols(new Set());
      }

      // Auto-shuffle if no possible algebraic combinations remain
      if (!findValidHint(currentGrid)) {
        currentGrid = shuffleBoardTiles(currentGrid);
        setBoard(currentGrid);
        setComboText('🔀 Papan Diacak Otomatis (Tidak Ada Kombinasi Tersisa)');
      }

      setTimeout(() => setComboText(''), 1100);
      return { currentGrid, totalCascades, latestCharge };
    },
    [challengeCharge]
  );

  const attemptSwap = async (r1, c1, r2, c2) => {
    if (isBusy || isPaused || movesLeft <= 0 || endModal || challengeModal) {
      return;
    }
    const dist = Math.abs(r1 - r2) + Math.abs(c1 - c2);
    if (dist !== 1) return;

    setIsBusy(true);
    setHintCells([]);
    setSelectedCell(null);

    const tileA = board[r1][c1];
    const tileB = board[r2][c2];
    const nextGrid = swapGridTiles(board, r1, c1, r2, c2);
    setBoard(nextGrid);

    const { matched } = findMatches(nextGrid);
    if (matched.size === 0) {
      audioEngine.playInvalidSwap();
      setAlgebraFeedback(explainUnlikeTerms(tileA, tileB));
      await new Promise((r) => setTimeout(r, 210));
      setBoard(board);
      setIsBusy(false);
      return;
    }

    const mult = boosterTurnsLeft > 0 ? 2 : 1;
    if (boosterTurnsLeft > 0) {
      setBoosterTurnsLeft((t) => Math.max(0, t - 1));
    }

    const nextMoves = movesLeft - 1;
    setMovesLeft(nextMoves);

    const { totalCascades, latestCharge } = await resolveBoardCascades(
      nextGrid,
      currentLevel.mission.tileType,
      mult
    );

    const nextSwapCount = successfulSwaps + 1;
    setSuccessfulSwaps(nextSwapCount);
    setIsBusy(false);

    // Auto-trigger Math Challenge popup after big combo (>=2 cascades) or when charge hits 100% (while moves remain)
    if (nextMoves > 0 && (latestCharge >= 100 || (totalCascades >= 2 && nextSwapCount % 3 === 0))) {
      const seq = challengeSeq;
      setChallengeSeq((s) => s + 1);
      setChallengeCharge(0);
      setTimeout(() => {
        openMathChallengePopup(seq);
      }, 280);
    }
  };

  const handleCellClick = (r, c) => {
    if (isBusy || isPaused || movesLeft <= 0 || endModal || challengeModal) {
      return;
    }
    if (!selectedCell) {
      audioEngine.playSelect();
      setSelectedCell({ r, c });
      return;
    }
    if (selectedCell.r === r && selectedCell.c === c) {
      setSelectedCell(null);
      return;
    }
    const dist = Math.abs(selectedCell.r - r) + Math.abs(selectedCell.c - c);
    if (dist === 1) {
      attemptSwap(selectedCell.r, selectedCell.c, r, c);
    } else {
      audioEngine.playSelect();
      setSelectedCell({ r, c });
    }
  };

  const handlePointerDown = (r, c, e) => {
    dragStartRef.current = { r, c, x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (!dragStartRef.current) return;
    const { r, c, x, y } = dragStartRef.current;
    dragStartRef.current = null;
    const dx = e.clientX - x;
    const dy = e.clientY - y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      const nc = c + (dx > 0 ? 1 : -1);
      if (nc >= 0 && nc < BOARD_SIZE) attemptSwap(r, c, r, nc);
    } else {
      const nr = r + (dy > 0 ? 1 : -1);
      if (nr >= 0 && nr < BOARD_SIZE) attemptSwap(r, c, nr, c);
    }
  };

  // End-of-Level Chapter Quiz & Victory Detection
  useEffect(() => {
    if (
      viewMode !== 'play' ||
      isBusy ||
      isPaused ||
      endModal ||
      challengeModal
    ) {
      return;
    }

    const missionDone = missionCount >= currentLevel.mission.targetCount;
    const threeStarDone =
      missionDone && score >= currentLevel.starThresholds[2];

    if (movesLeft === 0 || threeStarDone) {
      const chapterQuestions = currentChapter?.latihanSoal || [];
      const qIdx =
        chapterQuestions.length > 0
          ? currentLevel.victoryQuizQuestionOffset % chapterQuestions.length
          : -1;
      const quizQ =
        qIdx >= 0
          ? chapterQuestions[qIdx]
          : getMathChallengeForLevel(currentLevel, 1);

      const moveBonus = movesLeft > 0 ? movesLeft * 120 : 0;
      const preQuizScore = score + moveBonus;

      setEndModal({
        phase: 'quiz',
        question: quizQ,
        selected: null,
        revealed: false,
        quizCorrect: false,
        preQuizScore,
        moveBonus,
      });
    }
  }, [
    movesLeft,
    missionCount,
    score,
    isBusy,
    isPaused,
    viewMode,
    endModal,
    challengeModal,
    currentLevel,
    currentChapter,
  ]);

  // ==================== POWER-UP HANDLERS ====================
  const handleUseHint = () => {
    if (isBusy || isPaused) return;
    if ((progress.powerUps?.hint ?? 0) > 0) {
      consumePowerUp('hint');
    }
    audioEngine.playPowerUp();
    const h = findValidHint(board);
    if (h) {
      setHintCells(h);
      setAlgebraFeedback('💡 Petunjuk: Tukar dua tile yang berkedip kuning!');
    }
  };

  const handleUseShuffle = () => {
    if (isBusy || isPaused) return;
    if ((progress.powerUps?.shuffle ?? 0) > 0) {
      consumePowerUp('shuffle');
    } else if (movesLeft > 1) {
      setMovesLeft((m) => m - 1);
    } else {
      return;
    }
    audioEngine.playPowerUp();
    setBoard(shuffleBoardTiles(board));
    setHintCells([]);
    setSelectedCell(null);
    setComboText('🔀 Papan Berhasil Diacak!');
    setTimeout(() => setComboText(''), 900);
  };

  const handleUseExtraMoves = () => {
    if (isBusy || isPaused || (progress.powerUps?.extraMoves ?? 0) <= 0) return;
    consumePowerUp('extraMoves');
    audioEngine.playPowerUp();
    setMovesLeft((m) => m + 3);
    setComboText('➕ EXTRA MOVES: +3 Langkah Ditambahkan!');
    setTimeout(() => setComboText(''), 1200);
  };

  const handleUseScoreBooster = () => {
    if (
      isBusy ||
      isPaused ||
      boosterTurnsLeft > 0 ||
      (progress.powerUps?.scoreBooster ?? 0) <= 0
    ) {
      return;
    }
    consumePowerUp('scoreBooster');
    audioEngine.playPowerUp();
    setBoosterTurnsLeft(4);
    setComboText('🚀 SCORE BOOSTER AKTIF: Skor 2x Lipat (4 Langkah)!');
    setTimeout(() => setComboText(''), 1300);
  };

  // ==================== MATH CHALLENGE HANDLERS ====================
  const handleManualOpenChallenge = () => {
    if (challengeCharge < 100 || isBusy || isPaused || challengeModal || endModal) {
      return;
    }
    const seq = challengeSeq;
    setChallengeSeq((s) => s + 1);
    setChallengeCharge(0);
    openMathChallengePopup(seq);
  };

  const handleConfirmChallengeAnswer = () => {
    if (!challengeModal || challengeModal.selected === null) return;
    const isCorrect =
      challengeModal.selected === challengeModal.question.kunciIndex;
    if (isCorrect) audioEngine.playCorrect();
    else audioEngine.playWrong();
    recordSingleQuestionAttempt(isCorrect);
    setChallengeModal((prev) => ({ ...prev, revealed: true, isCorrect }));
  };

  const handleCloseChallengeAndReward = () => {
    if (!challengeModal) return;
    const wasCorrect = challengeModal.isCorrect;
    const bonusPts = challengeModal.question.bonusScore || 450;
    setChallengeModal(null);

    if (wasCorrect) {
      setMovesLeft((m) => m + 2);
      setScore((s) => s + bonusPts);
      setMissionCount((mc) => mc + 2);
      setComboText(`⚡ MATH CHALLENGE BENAR: +${bonusPts} Skor & +2 Moves!`);
      setTimeout(() => setComboText(''), 1500);
    }
  };

  // ==================== END-OF-LEVEL HANDLERS ====================
  const handleConfirmVictoryQuiz = () => {
    if (!endModal || endModal.selected === null) return;
    const isCorrect = endModal.selected === endModal.question.kunciIndex;
    if (isCorrect) audioEngine.playCorrect();
    else audioEngine.playWrong();
    recordSingleQuestionAttempt(isCorrect);
    setEndModal((prev) => ({
      ...prev,
      revealed: true,
      quizCorrect: isCorrect,
    }));
  };

  const handleProceedToFinalResult = () => {
    if (!endModal) return;
    const quizBonus = endModal.quizCorrect ? 500 : 0;
    const finalScore = endModal.preQuizScore + quizBonus;
    const missionMet =
      missionCount >= currentLevel.mission.targetCount ||
      (endModal.quizCorrect &&
        missionCount >= Math.floor(currentLevel.mission.targetCount * 0.8));
    const won = missionMet && finalScore >= currentLevel.targetScore;

    let stars = 0;
    if (won) {
      stars = 1;
      if (finalScore >= currentLevel.starThresholds[1]) stars = 2;
      if (
        finalScore >= currentLevel.starThresholds[2] &&
        endModal.quizCorrect
      ) {
        stars = 3;
      } else if (finalScore >= currentLevel.starThresholds[2] * 1.15) {
        stars = 3;
      }
    }

    if (won) {
      audioEngine.playVictory();
    } else {
      audioEngine.playWrong();
    }

    recordLevelSession(currentLevel, finalScore, stars, won);

    setScore(finalScore);
    setEndModal((prev) => ({
      ...prev,
      phase: 'result',
      finalScore,
      quizBonus,
      stars,
      won,
    }));
  };

  // Group levels by chapter inside the selected World for the Candy-Crush Journey Map
  const selectedWorldMeta =
    GAME_WORLDS.find((w) => w.worldNumber === selectedWorldNum) ||
    GAME_WORLDS[0];

  const worldStats = useMemo(() => {
    return GAME_WORLDS.map((w) => {
      const lvls = getLevelsByWorld(w.worldNumber);
      let completed = 0;
      let earnedStars = 0;
      lvls.forEach((l) => {
        const rec = progress.levelRecords[l.id];
        if (rec?.stars >= 1) completed += 1;
        earnedStars += rec?.stars || 0;
      });
      return {
        ...w,
        totalLevels: lvls.length,
        completedLevels: completed,
        earnedStars,
        maxStars: lvls.length * 3,
        pct: Math.round((completed / Math.max(1, lvls.length)) * 100),
      };
    });
  }, [progress.levelRecords]);

  const worldChapterGroups = useMemo(() => {
    const lvls = getLevelsByWorld(selectedWorldNum);
    const groups = new Map();
    lvls.forEach((lv) => {
      if (!groups.has(lv.chapterId)) {
        groups.set(lv.chapterId, {
          chapterId: lv.chapterId,
          chapterNumber: lv.chapterNumber,
          chapterTitle: lv.chapterTitle,
          chapterIcon: lv.chapterIcon,
          chapterColor: lv.chapterColor,
          levels: [],
        });
      }
      groups.get(lv.chapterId).levels.push(lv);
    });
    return Array.from(groups.values());
  }, [selectedWorldNum]);

  // ==================== VIEW 1: 3-WORLD CANDY-CRUSH LEVEL JOURNEY MAP ====================
  if (viewMode === 'map') {
    return (
      <div className="ac-page game-map-page">
        <section className="gm-hero">
          <div className="gm-hero-left">
            <div className="hero-pill-tagline">
              <Gamepad2 size={16} />
              <span>PETA PETUALANGAN ALGEBRA CRUSH — 3 WORLD • 130 LEVEL</span>
            </div>
            <h1>Peta Perjalanan Match-3 Aljabar</h1>
            <p>
              Taklukkan <strong>5 Level</strong> di setiap bab matematika!
              Cocokkan suku sejenis yang benar secara aljabar, pecahkan{' '}
              <strong>Math Challenge</strong> ber-timer, dan kumpulkan 3 Bintang
              ⭐ untuk membuka level berikutnya.
            </p>
          </div>

          <div className="gm-hero-stats">
            <div className="gm-stat-card">
              <Star size={22} className="text-amber" fill="currentColor" />
              <div>
                <strong>
                  {summaryStats.totalStars} / {summaryStats.maxPossibleStars}
                </strong>
                <span>Total Bintang</span>
              </div>
            </div>
            <div className="gm-stat-card">
              <Trophy size={22} className="text-emerald" />
              <div>
                <strong>
                  {summaryStats.completedLevelsCount} / {ALL_LEVELS.length}
                </strong>
                <span>Level Selesai</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 WORLD SELECTOR CARDS WITH PROGRESS BARS */}
        <div className="gm-worlds-selector">
          {worldStats.map((w) => {
            const active = selectedWorldNum === w.worldNumber;
            return (
              <button
                key={w.id}
                type="button"
                className={`gm-world-tab-card ${active ? 'active' : ''}`}
                style={{ '--w-color': w.color }}
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedWorldNum(w.worldNumber);
                }}
              >
                <div className="gwt-top">
                  <span className="gwt-badge" style={{ background: w.accentBg }}>
                    {w.badge} WORLD {w.worldNumber}
                  </span>
                  <span className="gwt-stars">
                    ⭐ {w.earnedStars}/{w.maxStars}
                  </span>
                </div>
                <h3>{w.title}</h3>
                <p>{w.subtitle}</p>
                <div className="progress-track mt-1">
                  <div
                    className="progress-fill"
                    style={{ width: `${w.pct}%`, background: w.accentBg }}
                  />
                </div>
                <div className="gwt-foot">
                  <span>
                    {w.completedLevels}/{w.totalLevels} Level Lulus
                  </span>
                  <strong>{w.pct}%</strong>
                </div>
              </button>
            );
          })}
        </div>

        {/* CHAPTER JOURNEY ZONES WITH CIRCULAR LEVEL NODES & CONNECTING PATH */}
        <div className="gm-journey-stack">
          {worldChapterGroups.map((group) => {
            const chDoneStars = group.levels.reduce(
              (acc, l) => acc + (progress.levelRecords[l.id]?.stars || 0),
              0
            );
            return (
              <section
                key={group.chapterId}
                className="gm-chapter-road-card"
                style={{ '--world-color': group.chapterColor || selectedWorldMeta.color }}
              >
                <div className="gm-world-header">
                  <div>
                    <span className="gm-world-bab">
                      {group.chapterIcon} KELAS {selectedWorldMeta.grade} • BAB{' '}
                      {group.chapterNumber} • ⭐ {chDoneStars}/15 Bintang
                    </span>
                    <h2>{group.chapterTitle}</h2>
                  </div>
                  <button
                    type="button"
                    className="btn-outline btn-sm"
                    onClick={() => navigate(`/learning/${group.chapterId}`)}
                  >
                    <BookOpen size={15} />
                    <span>Pelajari Materi Bab</span>
                  </button>
                </div>

                {/* WINDING CIRCULAR NODE PATH */}
                <div className="candy-road-track">
                  <div className="candy-road-line" aria-hidden="true" />
                  {group.levels.map((lv, idx) => {
                    const unlocked = isLevelUnlocked(lv);
                    const rec = progress.levelRecords[lv.id];
                    const stars = rec?.stars || 0;
                    const offsetClass =
                      idx % 2 === 0 ? 'node-up' : 'node-down';

                    return (
                      <div
                        key={lv.id}
                        className={`candy-node-slot ${offsetClass}`}
                      >
                        <button
                          type="button"
                          className={`candy-circle-node ${
                            unlocked ? 'unlocked' : 'locked'
                          } ${stars > 0 ? 'completed' : ''} ${
                            lv.isBoss ? 'boss' : ''
                          }`}
                          onClick={() => {
                            audioEngine.playClick();
                            setPreviewLevel(lv);
                          }}
                        >
                          {lv.isBoss && (
                            <span className="candy-boss-crown">
                              <Crown size={15} />
                            </span>
                          )}
                          <span className="candy-node-number">
                            {unlocked ? lv.id : <Lock size={18} />}
                          </span>
                          <div className="candy-node-stars">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                size={12}
                                fill={s <= stars ? '#F59E0B' : 'none'}
                                color={s <= stars ? '#F59E0B' : '#CBD5E1'}
                              />
                            ))}
                          </div>
                        </button>

                        <div className="candy-node-caption">
                          <span
                            className={`candy-diff-tag ${
                              lv.difficulty === 'Mudah'
                                ? 'easy'
                                : lv.difficulty === 'Sedang'
                                ? 'med'
                                : 'boss'
                            }`}
                          >
                            {lv.difficulty}
                          </span>
                          <strong>{lv.materiFokus}</strong>
                          <small>
                            Target {lv.targetScore.toLocaleString('id-ID')} •{' '}
                            {lv.moves} Moves
                          </small>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* LEVEL MISSION BRIEFING POPUP */}
        {previewLevel && (
          <div
            className="ac-modal-overlay"
            onClick={() => setPreviewLevel(null)}
          >
            <div
              className="ac-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="acm-badge-top">
                <Gamepad2 size={15} />
                <span>
                  {previewLevel.worldTitle} • LEVEL {previewLevel.id}
                </span>
              </div>
              <h3>{previewLevel.missionTitle}</h3>
              <p className="acm-sub">
                Materi Terkait: <strong>{previewLevel.chapterTitle}</strong> —{' '}
                {previewLevel.materiFokus}
              </p>

              <div className="acm-score-breakdown">
                <div>
                  <span>Target Skor</span>
                  <strong>
                    {previewLevel.targetScore.toLocaleString('id-ID')}
                  </strong>
                </div>
                <div>
                  <span>Batas Moves</span>
                  <strong>{previewLevel.moves} Langkah</strong>
                </div>
                <div>
                  <span>Kesulitan</span>
                  <strong>{previewLevel.difficulty}</strong>
                </div>
                <div>
                  <span>Reward</span>
                  <strong>+{previewLevel.rewardXp} XP &amp; ⭐</strong>
                </div>
              </div>

              <div className="level-brief-mission-box">
                <strong>🎯 Tujuan Permainan &amp; Aturan Matematika:</strong>
                <p>{previewLevel.mission.description}</p>
                <small>💡 {previewLevel.mission.ruleHint}</small>
              </div>

              <div className="acm-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setPreviewLevel(null)}
                >
                  Tutup
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() =>
                    navigate(`/learning/${previewLevel.chapterId}`)
                  }
                >
                  <BookOpen size={16} />
                  <span>Baca Materi</span>
                </button>
                {isLevelUnlocked(previewLevel) ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => startLevel(previewLevel.id)}
                  >
                    <Play size={17} />
                    <span>Mainkan Level {previewLevel.id}</span>
                  </button>
                ) : (
                  <button type="button" className="btn-primary" disabled>
                    <Lock size={16} />
                    <span>Selesaikan Level {previewLevel.id - 1} Dulu</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== VIEW 2: ACTIVE 8x8 MATCH-3 PUZZLE BOARD ====================
  const missionFamily = getFamilyById(currentLevel.mission.tileType);
  const missionPct = Math.min(
    100,
    Math.round((missionCount / currentLevel.mission.targetCount) * 100)
  );
  const scorePct = Math.min(
    100,
    Math.round((score / currentLevel.starThresholds[2]) * 100)
  );

  return (
    <div className="ac-page game-play-page">
      {/* TOP BAR */}
      <div className="gp-topbar">
        <button
          type="button"
          className="btn-back"
          onClick={() => {
            audioEngine.playClick();
            setSearchParams({});
            setViewMode('map');
          }}
        >
          <ArrowLeft size={18} />
          <span>Peta Level</span>
        </button>

        <div className="gp-level-heading">
          <span className="gp-world-pill">
            {currentLevel.worldTitle} • Bab {currentChapter?.chapterNumber}
          </span>
          <h2>{currentLevel.levelTitle}</h2>
        </div>

        <div className="gp-top-actions">
          <button
            type="button"
            className="btn-outline btn-sm"
            onClick={toggleSound}
            title="Mute / Unmute Suara"
          >
            {progress.soundEnabled ? (
              <Volume2 size={16} />
            ) : (
              <VolumeX size={16} />
            )}
          </button>

          <button
            type="button"
            className="btn-outline btn-sm"
            onClick={() => setShowFormulaDrawer((s) => !s)}
          >
            <BookOpen size={15} />
            <span>Rumus &amp; Aturan</span>
          </button>

          <button
            type="button"
            className="btn-outline btn-sm"
            onClick={() => setIsPaused(true)}
          >
            <Pause size={15} />
            <span>Pause</span>
          </button>

          <button
            type="button"
            className="btn-outline btn-sm"
            onClick={() => startLevel(currentLevel.id)}
          >
            <RotateCcw size={15} />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* FORMULA & LIKE-TERMS RULE DRAWER */}
      {showFormulaDrawer && (
        <section className="gp-formula-drawer">
          <div className="gfd-header">
            <h3>
              📘 Aturan Suku Sejenis &amp; Rumus Kunci: {currentChapter?.title}
            </h3>
            <button
              type="button"
              className="btn-icon-close"
              onClick={() => setShowFormulaDrawer(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="like-terms-legend-strip">
            {LIKE_TERM_FAMILIES.map((fam) => (
              <div key={fam.id} className="ltl-chip">
                <span
                  className="ltl-dot"
                  style={{ background: fam.bg, color: fam.textColor }}
                >
                  {fam.variants[0].symbol}
                </span>
                <div>
                  <strong>{fam.label}</strong>
                  <small>
                    Tile: {fam.variants.map((v) => v.symbol).join(', ')}
                  </small>
                </div>
              </div>
            ))}
          </div>

          {currentChapter && (
            <div className="gfd-grid mt-2">
              {(currentChapter.rangkuman || []).slice(0, 3).map((rk, idx) => (
                <div key={idx} className="gfd-card">
                  <strong>{rk.judul}</strong>
                  <MathText text={rk.poin} />
                  {rk.rumusKunci && (
                    <FormulaCard
                      formula={rk.rumusKunci}
                      accentColor="#8B5CF6"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* MAIN GAME ARENA LAYOUT */}
      <div className="gp-arena-layout">
        {/* LEFT SIDEBAR: SCORE, MOVES, MISSION, MATH CHALLENGE & 4 POWER-UPS */}
        <aside className="gp-hud-panel">
          <div className="gp-hud-stats">
            <div className="gp-moves-box">
              <span>SISA MOVES</span>
              <strong>{movesLeft}</strong>
            </div>
            <div className="gp-score-box">
              <span>SKOR {boosterTurnsLeft > 0 ? '(2x!)' : ''}</span>
              <strong>{displayScore.toLocaleString('id-ID')}</strong>
              <small>
                Target: {currentLevel.targetScore.toLocaleString('id-ID')}
              </small>
            </div>
          </div>

          {/* STAR PROGRESS BAR */}
          <div className="gp-star-meter">
            <div className="gpsm-labels">
              <span>Progres Bintang</span>
              <span>
                ⭐1: {currentLevel.starThresholds[0]} • ⭐3:{' '}
                {currentLevel.starThresholds[2]}
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${scorePct}%`,
                  background:
                    'linear-gradient(90deg, #8B5CF6, #EC4899, #F59E0B)',
                }}
              />
            </div>
          </div>

          {/* MISSION TARGET */}
          <div className="gp-mission-card">
            <div className="gpm-top">
              <span
                className="gpm-tile-badge"
                style={{
                  background: missionFamily.bg,
                  color: missionFamily.textColor,
                }}
              >
                {missionFamily.variants[0].symbol}
              </span>
              <div>
                <span className="gpm-eyebrow">MISI SUKU SEJENIS</span>
                <strong>
                  {Math.min(missionCount, currentLevel.mission.targetCount)} /{' '}
                  {currentLevel.mission.targetCount} {missionFamily.shortName}
                </strong>
              </div>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${missionPct}%`,
                  background: missionFamily.color,
                }}
              />
            </div>
            <small className="gpm-rule-note">{missionFamily.ruleHint}</small>
          </div>

          {/* TIMED MATH CHALLENGE METER */}
          <div className="gp-fever-card">
            <div className="gpf-top">
              <span>
                <Zap size={15} /> Energi Math Challenge
              </span>
              <strong>{challengeCharge}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${challengeCharge}%`,
                  background: 'linear-gradient(90deg, #F59E0B, #EC4899)',
                }}
              />
            </div>
            <button
              type="button"
              className={`btn-fever ${challengeCharge >= 100 ? 'ready' : ''}`}
              disabled={challengeCharge < 100 || isBusy}
              onClick={handleManualOpenChallenge}
            >
              <Sparkles size={16} />
              <span>
                {challengeCharge >= 100
                  ? 'Buka Math Challenge (+Bonus!)'
                  : 'Cocokkan Tile untuk Tantangan Soal'}
              </span>
            </button>
          </div>

          {/* 4 POWER-UPS BAR */}
          <div className="gp-powerups-panel">
            <div className="gpp-title">⚡ POWER-UPS</div>
            <div className="gp-tools-grid-4">
              <button
                type="button"
                className="gp-powerup-btn"
                onClick={handleUseHint}
                disabled={isBusy}
                title="Tunjukkan kemungkinan kombinasi suku sejenis"
              >
                <Lightbulb size={17} />
                <span>Hint</span>
                <small className="pu-count">{progress.powerUps?.hint ?? 0}</small>
              </button>

              <button
                type="button"
                className="gp-powerup-btn"
                onClick={handleUseShuffle}
                disabled={isBusy}
                title="Acak posisi seluruh tile di papan"
              >
                <Shuffle size={17} />
                <span>Shuffle</span>
                <small className="pu-count">
                  {progress.powerUps?.shuffle ?? 0}
                </small>
              </button>

              <button
                type="button"
                className="gp-powerup-btn"
                onClick={handleUseExtraMoves}
                disabled={isBusy || (progress.powerUps?.extraMoves ?? 0) <= 0}
                title="Tambahkan +3 langkah ekstra"
              >
                <PlusCircle size={17} />
                <span>+3 Moves</span>
                <small className="pu-count">
                  {progress.powerUps?.extraMoves ?? 0}
                </small>
              </button>

              <button
                type="button"
                className={`gp-powerup-btn ${
                  boosterTurnsLeft > 0 ? 'active-boost' : ''
                }`}
                onClick={handleUseScoreBooster}
                disabled={
                  isBusy ||
                  boosterTurnsLeft > 0 ||
                  (progress.powerUps?.scoreBooster ?? 0) <= 0
                }
                title="Gandakan skor 2x lipat selama 4 langkah"
              >
                <Rocket size={17} />
                <span>
                  {boosterTurnsLeft > 0 ? `2x (${boosterTurnsLeft})` : 'Booster'}
                </span>
                <small className="pu-count">
                  {progress.powerUps?.scoreBooster ?? 0}
                </small>
              </button>
            </div>
          </div>
        </aside>

        {/* CENTER: 8x8 ALGEBRA MATCH-3 BOARD */}
        <div className="gp-board-shell">
          {/* LIVE ALGEBRAIC FEEDBACK BANNER */}
          <div className="gp-algebra-rule-bar">
            <span>🧮 {algebraFeedback}</span>
          </div>

          {comboText && <div className="gp-combo-toast">{comboText}</div>}

          <div
            className="gp-grid-8x8"
            role="grid"
            aria-label="Papan Match-3 Algebra Crush 8 kali 8"
          >
            {board.map((row, r) =>
              row.map((cell, c) => {
                if (!cell) {
                  return <div key={`${r}-${c}`} className="ac-tile-empty" />;
                }
                const fam = getFamilyById(cell.familyId);
                const key = `${r},${c}`;
                const isSelected =
                  selectedCell?.r === r && selectedCell?.c === c;
                const isMatched = animatingMatches.has(key);
                const isHint = hintCells.includes(key);
                const isFalling = fallingCols.has(c) && !isMatched;

                return (
                  <button
                    key={cell.uid}
                    type="button"
                    className={`ac-board-tile ${isSelected ? 'selected' : ''} ${
                      isMatched ? 'matched' : ''
                    } ${isHint ? 'hinted' : ''} ${
                      isFalling ? 'tile-falling' : ''
                    } ${cell.special ? `special-${cell.special}` : ''}`}
                    style={{
                      background: fam?.bg,
                      color: fam?.textColor || '#FFFFFF',
                      '--tile-glow': `${fam?.color || '#8B5CF6'}66`,
                    }}
                    onClick={() => handleCellClick(r, c)}
                    onPointerDown={(e) => handlePointerDown(r, c, e)}
                    onPointerUp={handlePointerUp}
                  >
                    <span className="ac-tile-family-tag">
                      {fam.unitSuffix || '#'}
                    </span>
                    <span className="ac-tile-symbol">{cell.symbol}</span>
                    {cell.special === 'line' && (
                      <span
                        className="ac-special-tag"
                        title="Linear Row/Col Blaster"
                      >
                        ⚡
                      </span>
                    )}
                    {cell.special === 'bomb' && (
                      <span
                        className="ac-special-tag"
                        title="Supernova 3×3 Bomb"
                      >
                        💥
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="gp-board-legend">
            <span>
              💡 <strong>Aturan Suku Sejenis:</strong>{' '}
              <code>x, 2x, 3x, 4x</code> cocok satu sama lain •{' '}
              <code>y, 2y, 3y</code> cocok satu sama lain • <code>x²</code>{' '}
              hanya dengan <code>x²</code> • <code>y²</code> hanya dengan{' '}
              <code>y²</code> • Angka <code>1–9</code> sesama konstanta.
            </span>
          </div>
        </div>
      </div>

      {/* PAUSE MODAL */}
      {isPaused && (
        <div className="ac-modal-overlay">
          <div className="ac-modal-card">
            <div className="acm-badge-top">
              <Pause size={15} />
              <span>PERMAINAN DIJEDA (PAUSED)</span>
            </div>
            <h3>{currentLevel.levelTitle}</h3>
            <p className="acm-sub">
              Skor saat ini: <strong>{score.toLocaleString('id-ID')}</strong> •
              Sisa langkah: <strong>{movesLeft}</strong>
            </p>
            <MascotAlgi
              size={110}
              mood="happy"
              speech="Istirahat sejenak! Siap lanjutkan kombo aljabarmu?"
            />
            <div className="acm-actions mt-2">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setIsPaused(false)}
              >
                <Play size={16} />
                <span>Lanjutkan Main</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => startLevel(currentLevel.id)}
              >
                <RotateCcw size={16} />
                <span>Restart Level</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setIsPaused(false);
                  setSearchParams({});
                  setViewMode('map');
                }}
              >
                <span>Kembali ke Peta</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TIMED IN-GAME MATH CHALLENGE POPUP */}
      {challengeModal && (
        <div className="ac-modal-overlay">
          <div className="ac-modal-card">
            <div className="mc-modal-top-row">
              <div className="acm-badge-top">
                <Zap size={16} />
                <span>
                  MATH CHALLENGE •{' '}
                  {challengeModal.question.tingkat || 'Sedang'}
                </span>
              </div>
              <div
                className={`mc-timer-pill ${
                  challengeModal.timeLeft <= 8 ? 'urgent' : ''
                }`}
              >
                <Clock size={15} />
                <span>{challengeModal.timeLeft}s</span>
              </div>
            </div>

            <h3>Tantangan Matematika Bonus!</h3>
            <p className="acm-sub">
              Jawab tepat sebelum waktu habis untuk meraih{' '}
              <strong>
                +{challengeModal.question.bonusScore || 450} Skor, +2 Langkah &amp;
                +2 Progres Misi
              </strong>
              !
            </p>

            <div className="acm-question-box">
              <MathText text={challengeModal.question.pertanyaan} />
            </div>

            <div className="qq-options-list">
              {(challengeModal.question.pilihan || []).map((opt, idx) => {
                const isSel = challengeModal.selected === idx;
                const isRight = challengeModal.question.kunciIndex === idx;
                let cls = 'qq-option-btn';
                if (challengeModal.revealed) {
                  if (isRight) cls += ' opt-correct';
                  else if (isSel && !isRight) cls += ' opt-wrong';
                } else if (isSel) {
                  cls += ' opt-selected';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={challengeModal.revealed}
                    onClick={() => {
                      audioEngine.playSelect();
                      setChallengeModal((prev) => ({ ...prev, selected: idx }));
                    }}
                  >
                    <span className="opt-letter">{OPTION_LETTERS[idx]}</span>
                    <span className="opt-content">
                      <MathText text={opt} inline />
                    </span>
                  </button>
                );
              })}
            </div>

            {!challengeModal.revealed ? (
              <div className="acm-actions">
                <button
                  type="button"
                  className="btn-primary"
                  disabled={challengeModal.selected === null}
                  onClick={handleConfirmChallengeAnswer}
                >
                  Kunci Jawaban
                </button>
              </div>
            ) : (
              <>
                <div
                  className={`qq-explanation-box ${
                    challengeModal.isCorrect ? 'exp-correct' : 'exp-wrong'
                  }`}
                >
                  <strong>
                    {challengeModal.isCorrect
                      ? `✅ Jawaban Benar! Bonus +${
                          challengeModal.question.bonusScore || 450
                        } Skor & +2 Moves aktif!`
                      : challengeModal.timedOut
                      ? `⏰ Waktu Habis! Kunci Jawaban: ${
                          OPTION_LETTERS[challengeModal.question.kunciIndex]
                        }`
                      : `❌ Kurang Tepat. Kunci Jawaban: ${
                          OPTION_LETTERS[challengeModal.question.kunciIndex]
                        }`}
                  </strong>
                  <div className="mt-1">
                    <MathText text={challengeModal.question.pembahasan} />
                  </div>
                </div>
                <div className="acm-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleCloseChallengeAndReward}
                  >
                    Lanjutkan Permainan
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* END-OF-LEVEL CHAPTER QUIZ & VICTORY / RESULT MODAL */}
      {endModal && (
        <div className="ac-modal-overlay">
          <div className="ac-modal-card">
            {endModal.phase === 'quiz' ? (
              <>
                <div className="acm-badge-top quiz-badge">
                  <HelpCircle size={16} />
                  <span>
                    FINAL MATH CHALLENGE — BAB {currentChapter?.chapterNumber}:{' '}
                    {currentChapter?.title}
                  </span>
                </div>
                <h3>Ujian Penutup Level {currentLevel.id}</h3>
                <p className="acm-sub">
                  Jawab soal pilihan ganda bab ini dengan benar untuk meraih{' '}
                  <strong>+500 Bonus Skor</strong> dan membuka peluang{' '}
                  <strong>3 Bintang Sempurna ⭐</strong>!
                </p>

                <div className="acm-question-box">
                  <MathText text={endModal.question.pertanyaan} />
                </div>

                <div className="qq-options-list">
                  {(endModal.question.pilihan || []).map((opt, idx) => {
                    const isSel = endModal.selected === idx;
                    const isRight = endModal.question.kunciIndex === idx;
                    let cls = 'qq-option-btn';
                    if (endModal.revealed) {
                      if (isRight) cls += ' opt-correct';
                      else if (isSel && !isRight) cls += ' opt-wrong';
                    } else if (isSel) {
                      cls += ' opt-selected';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        disabled={endModal.revealed}
                        onClick={() => {
                          audioEngine.playSelect();
                          setEndModal((prev) => ({ ...prev, selected: idx }));
                        }}
                      >
                        <span className="opt-letter">{OPTION_LETTERS[idx]}</span>
                        <span className="opt-content">
                          <MathText text={opt} inline />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!endModal.revealed ? (
                  <div className="acm-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={endModal.selected === null}
                      onClick={handleConfirmVictoryQuiz}
                    >
                      Periksa Jawaban
                    </button>
                  </div>
                ) : (
                  <>
                    <div
                      className={`qq-explanation-box ${
                        endModal.quizCorrect ? 'exp-correct' : 'exp-wrong'
                      }`}
                    >
                      <strong>
                        {endModal.quizCorrect
                          ? `✅ Luar Biasa! Jawaban Benar (+500 Skor)`
                          : `❌ Belum Tepat • Kunci Jawaban: ${
                              OPTION_LETTERS[endModal.question.kunciIndex]
                            }`}
                      </strong>
                      <div className="mt-1">
                        <MathText text={endModal.question.pembahasan} />
                      </div>
                    </div>
                    <div className="acm-actions">
                      <button
                        type="button"
                        className="btn-accent"
                        onClick={handleProceedToFinalResult}
                      >
                        <span>Lihat Hasil Akhir Level {currentLevel.id}</span>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="acm-result-view">
                <MascotAlgi
                  size={120}
                  mood={endModal.won ? 'cheering' : 'thinking'}
                  speech={
                    endModal.won
                      ? `Hore! Level ${currentLevel.id} berhasil ditaklukkan!`
                      : 'Sedikit lagi! Gunakan Power-Up atau pelajari rumus bab ya!'
                  }
                />

                <div className="acm-stars-big">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      size={44}
                      className={s <= endModal.stars ? 'star-earned-pop' : ''}
                      fill={s <= endModal.stars ? '#F59E0B' : 'none'}
                      color={s <= endModal.stars ? '#F59E0B' : '#CBD5E1'}
                    />
                  ))}
                </div>

                <h3>
                  {endModal.won
                    ? `🎉 Level ${currentLevel.id} Selesai!`
                    : `💪 Hampir Berhasil di Level ${currentLevel.id}`}
                </h3>

                <div className="acm-score-breakdown">
                  <div>
                    <span>Skor Akhir</span>
                    <strong>
                      {endModal.finalScore.toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div>
                    <span>Target Skor</span>
                    <strong>
                      {currentLevel.targetScore.toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div>
                    <span>Misi Suku Sejenis</span>
                    <strong>
                      {missionCount} / {currentLevel.mission.targetCount}
                    </strong>
                  </div>
                  <div>
                    <span>Bonus Math Quiz</span>
                    <strong>+{endModal.quizBonus}</strong>
                  </div>
                </div>

                <div className="acm-actions">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => {
                      setSearchParams({});
                      setViewMode('map');
                    }}
                  >
                    Peta Level
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => startLevel(currentLevel.id)}
                  >
                    <RotateCcw size={16} />
                    <span>Main Lagi</span>
                  </button>
                  {endModal.won && currentLevel.id < ALL_LEVELS.length && (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => startLevel(currentLevel.id + 1)}
                    >
                      <span>Level {currentLevel.id + 1}</span>
                      <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
