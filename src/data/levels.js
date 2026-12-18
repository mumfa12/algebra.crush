import { ALL_CHAPTERS } from './chapters/index.js';

/**
 * 5 Algebraic Like-Term Families (Keluarga Suku Sejenis) + All 18 Tile Variants
 * Matches ONLY occur when 3+ tiles belong to the exact same algebraic like-term family!
 * - 'term_x'  : x, 2x, 3x, 4x  (Variabel x berpangkat 1)
 * - 'term_y'  : y, 2y, 3y      (Variabel y berpangkat 1)
 * - 'term_x2' : x²             (Variabel x berpangkat 2 — TIDAK sejenis dengan x atau y²!)
 * - 'term_y2' : y²             (Variabel y berpangkat 2 — TIDAK sejenis dengan y atau x²!)
 * - 'const'   : 1, 2, 3, 4, 5, 6, 7, 8, 9 (Konstanta bilangan real)
 */
export const LIKE_TERM_FAMILIES = [
  {
    id: 'term_x',
    label: 'Suku Variabel x',
    shortName: 'Suku x',
    unitSuffix: 'x',
    ruleHint: 'x, 2x, 3x, dan 4x adalah suku sejenis (variabel x pangkat 1)',
    color: '#8B5CF6',
    borderColor: '#7C3AED',
    bg: 'linear-gradient(145deg, #A78BFA 0%, #8B5CF6 60%, #7C3AED 100%)',
    textColor: '#FFFFFF',
    badgeBg: 'rgba(255,255,255,0.24)',
    variants: [
      { symbol: 'x', coeff: 1 },
      { symbol: '2x', coeff: 2 },
      { symbol: '3x', coeff: 3 },
      { symbol: '4x', coeff: 4 },
    ],
  },
  {
    id: 'term_y',
    label: 'Suku Variabel y',
    shortName: 'Suku y',
    unitSuffix: 'y',
    ruleHint: 'y, 2y, dan 3y adalah suku sejenis (variabel y pangkat 1)',
    color: '#0EA5E9',
    borderColor: '#0284C7',
    bg: 'linear-gradient(145deg, #7DD3FC 0%, #38BDF8 55%, #0284C7 100%)',
    textColor: '#0F172A',
    badgeBg: 'rgba(255,255,255,0.5)',
    variants: [
      { symbol: 'y', coeff: 1 },
      { symbol: '2y', coeff: 2 },
      { symbol: '3y', coeff: 3 },
    ],
  },
  {
    id: 'term_x2',
    label: 'Suku Kuadrat x²',
    shortName: 'Kuadrat x²',
    unitSuffix: 'x²',
    ruleHint: 'x² hanya sejenis dengan sesama x² (tidak sejenis dengan x maupun y²)',
    color: '#EC4899',
    borderColor: '#DB2777',
    bg: 'linear-gradient(145deg, #F9A8D4 0%, #F472B6 55%, #DB2777 100%)',
    textColor: '#29243D',
    badgeBg: 'rgba(255,255,255,0.52)',
    variants: [{ symbol: 'x²', coeff: 1 }],
  },
  {
    id: 'term_y2',
    label: 'Suku Kuadrat y²',
    shortName: 'Kuadrat y²',
    unitSuffix: 'y²',
    ruleHint: 'y² hanya sejenis dengan sesama y² (tidak sejenis dengan y maupun x²)',
    color: '#10B981',
    borderColor: '#059669',
    bg: 'linear-gradient(145deg, #86EFAC 0%, #34D399 55%, #059669 100%)',
    textColor: '#064E3B',
    badgeBg: 'rgba(255,255,255,0.52)',
    variants: [{ symbol: 'y²', coeff: 1 }],
  },
  {
    id: 'const',
    label: 'Konstanta Angka (1–9)',
    shortName: 'Konstanta 1–9',
    unitSuffix: '',
    ruleHint: 'Angka 1 sampai 9 adalah suku konstanta (tanpa variabel)',
    color: '#F59E0B',
    borderColor: '#D97706',
    bg: 'linear-gradient(145deg, #FDE68A 0%, #FBBF24 60%, #D97706 100%)',
    textColor: '#29243D',
    badgeBg: 'rgba(255,255,255,0.55)',
    variants: [
      { symbol: '1', coeff: 1 },
      { symbol: '2', coeff: 2 },
      { symbol: '3', coeff: 3 },
      { symbol: '4', coeff: 4 },
      { symbol: '5', coeff: 5 },
      { symbol: '6', coeff: 6 },
      { symbol: '7', coeff: 7 },
      { symbol: '8', coeff: 8 },
      { symbol: '9', coeff: 9 },
    ],
  },
];

// Backward-compatible export alias
export const TILE_TYPES = LIKE_TERM_FAMILIES.map((f) => ({
  id: f.id,
  symbol: f.variants[0].symbol,
  name: f.label,
  shortName: f.shortName,
  color: f.color,
  bg: f.bg,
}));

export const GAME_WORLDS = [
  {
    id: 'world-1',
    worldNumber: 1,
    grade: 10,
    title: 'WORLD 1 — ALGEBRA FOUNDATION',
    subtitle: 'Petualangan Matematika Kelas 10 (9 Bab • 45 Level)',
    badge: '🌱',
    color: '#8B5CF6',
    accentBg: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 55%, #7DD3FC 100%)',
  },
  {
    id: 'world-2',
    worldNumber: 2,
    grade: 11,
    title: 'WORLD 2 — ALGEBRA INTERMEDIATE',
    subtitle: 'Petualangan Matematika Kelas 11 (10 Bab • 50 Level)',
    badge: '🔥',
    color: '#EC4899',
    accentBg: 'linear-gradient(135deg, #EC4899 0%, #F9A8D4 55%, #FDE68A 100%)',
  },
  {
    id: 'world-3',
    worldNumber: 3,
    grade: 12,
    title: 'WORLD 3 — ALGEBRA MASTER',
    subtitle: 'Petualangan Matematika Kelas 12 & Kalkulus (7 Bab • 35 Level)',
    badge: '👑',
    color: '#10B981',
    accentBg: 'linear-gradient(135deg, #10B981 0%, #86EFAC 55%, #7DD3FC 100%)',
  },
];

const STAGE_MISSION_MODES = [
  {
    mode: 'LIKE_TERMS_TARGET',
    stageLabel: 'Misi Pengenalan Suku Sejenis',
    difficulty: 'Mudah',
  },
  {
    mode: 'COEFF_SUM_TARGET',
    stageLabel: 'Misi Akumulasi Koefisien Aljabar',
    difficulty: 'Mudah',
  },
  {
    mode: 'DUAL_TERM_TARGET',
    stageLabel: 'Misi Kombinasi Dua Variabel',
    difficulty: 'Sedang',
  },
  {
    mode: 'QUADRATIC_FOCUS',
    stageLabel: 'Misi Pemisahan Derajat Kuadrat',
    difficulty: 'Sedang',
  },
  {
    mode: 'CHAPTER_BOSS',
    stageLabel: 'Boss Chapter & Tantangan Matematika',
    difficulty: 'Boss Level',
  },
];

function buildAll130Levels() {
  const levels = [];
  let globalId = 1;

  ALL_CHAPTERS.forEach((chapter, chIdx) => {
    const worldMeta =
      GAME_WORLDS.find((w) => w.grade === chapter.grade) || GAME_WORLDS[0];
    const subbabs = chapter.subbab || [];

    // Update chapter's relatedLevelRange dynamically so all 26 chapters point cleanly to their 5 levels!
    const startLvl = globalId;
    const endLvl = globalId + 4;
    chapter.relatedLevelRange = [startLvl, endLvl];

    for (let stage = 0; stage < 5; stage++) {
      const id = globalId++;
      const stageCfg = STAGE_MISSION_MODES[stage];
      const subTopicObj = subbabs[stage % Math.max(1, subbabs.length)];
      const cleanSubTitle = subTopicObj
        ? subTopicObj.judul.replace(/^\d+\.\s*/, '')
        : chapter.title;

      const primaryFamily =
        LIKE_TERM_FAMILIES[(chIdx + stage) % LIKE_TERM_FAMILIES.length];
      const secondaryFamily =
        LIKE_TERM_FAMILIES[(chIdx + stage + 2) % LIKE_TERM_FAMILIES.length];

      const gradeOffset = chapter.grade - 10; // 0, 1, 2
      const baseTargetScore =
        1100 + gradeOffset * 400 + stage * 320 + (chIdx % 5) * 90;
      const targetTilesCount = 10 + stage * 3 + gradeOffset * 2;
      const moves = Math.max(15, 22 - Math.floor(stage / 2));

      const rewardXp = 60 + stage * 20 + gradeOffset * 15;

      levels.push({
        id,
        grade: chapter.grade,
        worldId: worldMeta.id,
        worldNumber: worldMeta.worldNumber,
        worldTitle: worldMeta.title,
        chapterId: chapter.id,
        chapterNumber: chapter.chapterNumber,
        chapterTitle: chapter.title,
        chapterIcon: chapter.icon,
        chapterColor: chapter.color,
        stageInChapter: stage + 1,
        levelTitle: `Level ${id}: ${cleanSubTitle}`,
        missionTitle: `${stageCfg.stageLabel} — ${cleanSubTitle}`,
        materiFokus: cleanSubTitle,
        difficulty: stageCfg.difficulty,
        isBoss: stage === 4,
        moves,
        targetScore: baseTargetScore,
        rewardXp,
        starThresholds: [
          baseTargetScore,
          Math.round(baseTargetScore * 1.35),
          Math.round(baseTargetScore * 1.75),
        ],
        mission: {
          mode: stageCfg.mode,
          tileType: primaryFamily.id,
          secondaryTileType: secondaryFamily.id,
          tileSymbol: primaryFamily.variants[0].symbol,
          tileName: primaryFamily.label,
          tileColor: primaryFamily.color,
          ruleHint: primaryFamily.ruleHint,
          targetCount: targetTilesCount,
          description: `Cocokkan ${targetTilesCount} ${primaryFamily.label} (suku sejenis) & raih skor ${baseTargetScore.toLocaleString('id-ID')}`,
        },
        miniChallengeQuestionOffset: (stage * 2) % 10,
        victoryQuizQuestionOffset: (stage * 2 + 1) % 10,
      });
    }
  });

  return levels;
}

export const ALL_LEVELS = buildAll130Levels();

export function getLevelsByGrade(grade) {
  return ALL_LEVELS.filter((lv) => lv.grade === Number(grade));
}

export function getLevelsByWorld(worldNumber) {
  return ALL_LEVELS.filter((lv) => lv.worldNumber === Number(worldNumber));
}

export function getLevelsByChapter(chapterId) {
  return ALL_LEVELS.filter((lv) => lv.chapterId === chapterId);
}

export function getLevelById(id) {
  return ALL_LEVELS.find((lv) => lv.id === Number(id)) || ALL_LEVELS[0];
}

export function getFamilyById(familyId) {
  return (
    LIKE_TERM_FAMILIES.find((f) => f.id === familyId) || LIKE_TERM_FAMILIES[0]
  );
}
