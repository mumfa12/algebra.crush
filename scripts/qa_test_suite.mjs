import assert from 'node:assert/strict';
import {
  ALL_CHAPTERS,
  KELAS_10_CHAPTERS,
  KELAS_11_CHAPTERS,
  KELAS_12_CHAPTERS,
  getChapterById,
} from '../src/data/chapters/index.js';
import {
  ALL_LEVELS,
  GAME_WORLDS,
  LIKE_TERM_FAMILIES,
  getLevelsByWorld,
  getLevelsByChapter,
} from '../src/data/levels.js';
import {
  BOARD_SIZE,
  createRandomTile,
  areTilesLikeTerms,
  explainUnlikeTerms,
  generatePlayableBoard,
  findMatches,
  findValidHint,
  swapGridTiles,
  applyGravityAndRefill,
  calculateMatchReward,
  shuffleBoardTiles,
  formatAlgebraicMatchEquation,
} from '../src/game-engine/matchEngine.js';
import {
  STATIC_MATH_CHALLENGES,
  getMathChallengeForLevel,
} from '../src/data/mathChallenges.js';
import {
  tkaPackages,
  tkaQuestions,
  TKA_TOPIC_OPTIONS,
  matchQuestionToTopic,
} from '../src/data/tkaQuestions.js';
import { getSubbabQuickQuiz } from '../src/utils/quickQuizHelper.js';
import {
  AVATAR_CATALOG,
  DEMO_LEADERBOARD_PLAYERS,
} from '../src/data/leaderboardData.js';

console.log('=== ALGEBRA CRUSH END-TO-END AUTOMATED QA SUITE ===');

// 1. Curriculum & Quick Quiz Coverage
assert.equal(KELAS_10_CHAPTERS.length, 9, 'Grade 10 must have 9 chapters');
assert.equal(KELAS_11_CHAPTERS.length, 10, 'Grade 11 must have 10 chapters');
assert.equal(KELAS_12_CHAPTERS.length, 7, 'Grade 12 must have 7 chapters');
assert.equal(ALL_CHAPTERS.length, 26, 'Total chapters must be 26');

let quickQuizCount = 0;
for (const ch of ALL_CHAPTERS) {
  assert.ok(ch.subbab.length >= 3, `${ch.id} has >= 3 subtopics`);
  assert.ok(ch.contohSoal.length >= 3, `${ch.id} has >= 3 worked examples`);
  assert.ok(ch.latihanSoal.length >= 10, `${ch.id} has >= 10 A-E practice questions`);
  ch.subbab.forEach((_, idx) => {
    const qq = getSubbabQuickQuiz(ch, idx);
    assert.ok(qq.length >= 1, `${ch.id} subbab ${idx} must have Quick Quiz`);
    assert.equal(qq[0].pilihan.length, 5, 'Quick Quiz must have 5 options A-E');
    quickQuizCount++;
  });
}
console.log(`✅ 1. Learning Center & Quick Quiz verified (${ALL_CHAPTERS.length} chapters, ${quickQuizCount} subtopic Quick Quizzes).`);

// 2. 3-World Level Journey Map & 5 Levels per Chapter
assert.equal(GAME_WORLDS.length, 3, 'Must have 3 Worlds');
assert.equal(ALL_LEVELS.length, 130, 'Must have 130 levels (26 chapters x 5 levels)');
assert.equal(getLevelsByWorld(1).length, 45, 'World 1 (Grade 10) must have 45 levels');
assert.equal(getLevelsByWorld(2).length, 50, 'World 2 (Grade 11) must have 50 levels');
assert.equal(getLevelsByWorld(3).length, 35, 'World 3 (Grade 12) must have 35 levels');
for (const ch of ALL_CHAPTERS) {
  const chLevels = getLevelsByChapter(ch.id);
  assert.equal(chLevels.length, 5, `${ch.id} must have 5 levels`);
  assert.equal(chLevels[4].isBoss, true, `5th level of ${ch.id} must be Boss level`);
}
console.log('✅ 2. 3-World Level Map verified (130 levels, 5 levels per chapter).');

// 3. All 18 Required Algebraic Tile Symbols & Strict Like-Terms Matching Rules
const allVariantSymbols = LIKE_TERM_FAMILIES.flatMap((f) =>
  f.variants.map((v) => v.symbol)
);
const requiredSymbols = [
  'x', 'y', '2x', '3x', '4x', '2y', '3y', 'x²', 'y²',
  '1', '2', '3', '4', '5', '6', '7', '8', '9',
];
for (const sym of requiredSymbols) {
  assert.ok(allVariantSymbols.includes(sym), `Missing required tile symbol: ${sym}`);
}

const tX = { uid: '1', familyId: 'term_x', symbol: 'x', coeff: 1 };
const t2X = { uid: '2', familyId: 'term_x', symbol: '2x', coeff: 2 };
const t3X = { uid: '3', familyId: 'term_x', symbol: '3x', coeff: 3 };
const t2Y = { uid: '4', familyId: 'term_y', symbol: '2y', coeff: 2 };
const tX2 = { uid: '5', familyId: 'term_x2', symbol: 'x²', coeff: 1 };
const tY2 = { uid: '6', familyId: 'term_y2', symbol: 'y²', coeff: 1 };

assert.equal(areTilesLikeTerms(tX, t2X), true, 'x and 2x ARE like terms');
assert.equal(areTilesLikeTerms(t2X, t2Y), false, '2x and 2y are NOT like terms');
assert.equal(areTilesLikeTerms(tX, tX2), false, 'x and x² are NOT like terms');
assert.equal(areTilesLikeTerms(tX2, tY2), false, 'x² and y² are NOT like terms');
assert.equal(
  formatAlgebraicMatchEquation([t2X, tX, t3X]),
  '2x + x + 3x = 6x',
  'Algebraic simplification equation must sum coefficients accurately'
);
assert.ok(explainUnlikeTerms(tX, tX2).includes('bukan suku sejenis'));

// Simulate 25 full Match-3 turns (board generation -> hint -> swap -> match -> score -> gravity/refill -> shuffle)
for (let sim = 0; sim < 25; sim++) {
  let grid = generatePlayableBoard();
  assert.equal(grid.length, BOARD_SIZE);
  assert.equal(grid[0].length, BOARD_SIZE);
  assert.equal(findMatches(grid).matched.size, 0, 'Initial board has 0 matches');

  const hint = findValidHint(grid);
  assert.ok(hint, 'Generated board always has a valid hint');
  const [r1, c1] = hint[0].split(',').map(Number);
  const [r2, c2] = hint[1].split(',').map(Number);

  const swapped = swapGridTiles(grid, r1, c1, r2, c2);
  const { matched, equations } = findMatches(swapped);
  assert.ok(matched.size >= 3, 'Hint swap must produce >= 3 matched like-term tiles');
  assert.ok(equations.length >= 1, 'Match must generate algebraic simplification equation');

  const reward = calculateMatchReward(swapped, matched, 'term_x', 1, 2);
  assert.ok(reward.gainedScore > 0, 'Score calculation must be positive');

  matched.forEach((k) => {
    const [mr, mc] = k.split(',').map(Number);
    swapped[mr][mc] = null;
  });
  const refilled = applyGravityAndRefill(swapped);
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      assert.ok(refilled[r][c] !== null, 'Gravity & refill must leave zero null cells');
    }
  }

  const shuffled = shuffleBoardTiles(refilled);
  assert.ok(findValidHint(shuffled), 'Shuffled board must have a valid move');
}
console.log('✅ 3. Match-3 Algebraic Engine verified across 25 simulated gameplay loops & all 18 tile types.');

// 4. In-Game Timed Math Challenge Bank
assert.ok(STATIC_MATH_CHALLENGES.length >= 9);
for (const lv of [ALL_LEVELS[0], ALL_LEVELS[46], ALL_LEVELS[96]]) {
  const chQ0 = getMathChallengeForLevel(lv, 0);
  const chQ1 = getMathChallengeForLevel(lv, 1);
  assert.equal(chQ0.pilihan.length, 5);
  assert.equal(chQ1.pilihan.length, 5);
  assert.ok(chQ0.timerSec >= 20);
  assert.ok(chQ0.bonusScore >= 300);
}
console.log('✅ 4. Timed Math Challenge integration verified.');

// 5. TKA Practice Simulator & 10 Topics Coverage
assert.equal(tkaPackages.length, 3);
assert.equal(tkaQuestions.length, 50);
const required10Topics = [
  'Aljabar',
  'Persamaan dan Pertidaksamaan',
  'Fungsi',
  'Eksponen dan Logaritma',
  'Barisan dan Deret',
  'Trigonometri',
  'Geometri',
  'Statistika',
  'Peluang',
  'Kalkulus',
];
for (const topic of required10Topics) {
  assert.ok(TKA_TOPIC_OPTIONS.some((t) => t.id === topic), `Topic ${topic} present`);
  const matches = tkaQuestions.filter((q) => matchQuestionToTopic(q, topic));
  assert.ok(matches.length >= 2, `Topic ${topic} has dedicated TKA questions (got ${matches.length})`);
}
console.log('✅ 5. TKA Practice 10-topic filtering & 50-question CBT bank verified.');

// 6. Leaderboard & Profile Avatars
assert.equal(AVATAR_CATALOG.length, 8);
assert.ok(DEMO_LEADERBOARD_PLAYERS.length >= 9);
assert.ok(getChapterById('k12-bab7').title.includes('Keuangan'));
console.log('✅ 6. Leaderboard & Profile catalogs verified.');

console.log('🎉 ALL AUTOMATED END-TO-END QA CHECKS PASSED 100%!');
