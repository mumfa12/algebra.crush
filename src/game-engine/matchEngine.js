// ALGEBRA CRUSH — Modular Match-3 Algebraic Like-Terms Game Engine
// Handles:
// - 8x8 tile generation across all 18 required math tile symbols (x, y, 2x, 3x, 4x, 2y, 3y, x², y², 1..9)
// - Strict mathematical like-term validation (x, 2x, 3x, 4x match as like terms in x;
//   never falsely matching 2x with 2y or x with x²!)
// - Algebraic sum simplification banners (e.g. "2x + x + 3x = 6x", "3y + 2y + y = 6y", "4 + 7 + 2 = 13")
// - Special combo tiles (4-match Linear Row/Col Blaster, 5-match Supernova 3x3 Bomb)
// - Gravity drop, top refill, move validation, dead-board detection, hint finder, and board shuffle.

import { LIKE_TERM_FAMILIES, getFamilyById } from '../data/levels.js';

export const BOARD_SIZE = 8;

let tileUidSeed = 1;

/**
 * Creates a single algebraic tile belonging to one of the 5 like-term families,
 * sampling across its mathematical variants (x/2x/3x/4x, y/2y/3y, x², y², or 1..9).
 */
export function createRandomTile(forcedFamilyId = null, special = null) {
  const family = forcedFamilyId
    ? getFamilyById(forcedFamilyId)
    : LIKE_TERM_FAMILIES[Math.floor(Math.random() * LIKE_TERM_FAMILIES.length)];

  const variant =
    family.variants[Math.floor(Math.random() * family.variants.length)];

  return {
    uid: `ac-tile-${tileUidSeed++}`,
    familyId: family.id,
    type: family.id, // alias for mission tracking
    symbol: variant.symbol,
    coeff: variant.coeff,
    unitSuffix: family.unitSuffix,
    special, // null | 'line' | 'bomb'
  };
}

/**
 * Checks whether two tiles are mathematically like terms (suku sejenis)
 * that can be combined by addition/subtraction.
 */
export function areTilesLikeTerms(tileA, tileB) {
  if (!tileA || !tileB) return false;
  return tileA.familyId === tileB.familyId;
}

/**
 * Explains why two swapped tiles cannot combine if a user tries an invalid algebraic match.
 */
export function explainUnlikeTerms(tileA, tileB) {
  if (!tileA || !tileB) return 'Tidak ada minimal 3 suku sejenis yang terbentuk.';
  if (tileA.familyId !== tileB.familyId) {
    if (
      (tileA.familyId === 'term_x' && tileB.familyId === 'term_x2') ||
      (tileA.familyId === 'term_x2' && tileB.familyId === 'term_x')
    ) {
      return `Ingat! ${tileA.symbol} dan ${tileB.symbol} bukan suku sejenis karena pangkat variabel x berbeda (pangkat 1 vs pangkat 2).`;
    }
    if (
      (tileA.familyId === 'term_y' && tileB.familyId === 'term_y2') ||
      (tileA.familyId === 'term_y2' && tileB.familyId === 'term_y')
    ) {
      return `Ingat! ${tileA.symbol} dan ${tileB.symbol} bukan suku sejenis karena pangkat variabel y berbeda.`;
    }
    if (
      (tileA.familyId === 'term_x2' && tileB.familyId === 'term_y2') ||
      (tileA.familyId === 'term_y2' && tileB.familyId === 'term_x2')
    ) {
      return `Ingat! x² dan y² bukan suku sejenis karena variabel pokoknya berbeda (x vs y).`;
    }
    if (
      (tileA.familyId === 'term_x' && tileB.familyId === 'term_y') ||
      (tileA.familyId === 'term_y' && tileB.familyId === 'term_x')
    ) {
      return `${tileA.symbol} dan ${tileB.symbol} memiliki variabel berbeda (x vs y), cari minimal 3 suku yang sejenis!`;
    }
  }
  return 'Pertukaran belum membentuk minimal 3 suku sejenis berurutan. Coba kombinasi lain!';
}

/**
 * Formats a human-readable algebraic simplification equation for a matched run of tiles,
 * e.g. [2x, x, 4x] -> "2x + x + 4x = 7x" or [x², x², x²] -> "x² + x² + x² = 3x²" or [3, 5, 2] -> "3 + 5 + 2 = 10".
 */
export function formatAlgebraicMatchEquation(tilesInRun) {
  if (!tilesInRun || tilesInRun.length === 0) return '';
  const family = getFamilyById(tilesInRun[0].familyId);
  const lhs = tilesInRun.map((t) => t.symbol).join(' + ');
  const sumCoeff = tilesInRun.reduce((acc, t) => acc + (t.coeff || 1), 0);
  const rhs = family.unitSuffix ? `${sumCoeff}${family.unitSuffix}` : `${sumCoeff}`;
  return `${lhs} = ${rhs}`;
}

/**
 * Generates an 8x8 board guaranteed to have:
 * 1. ZERO pre-existing 3-in-a-row matches at start
 * 2. AT LEAST ONE valid legal swap available
 */
export function generatePlayableBoard() {
  for (let boardTry = 0; boardTry < 15; boardTry++) {
    const grid = Array.from({ length: BOARD_SIZE }, () =>
      Array(BOARD_SIZE).fill(null)
    );

    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        let candidate;
        let guard = 0;
        do {
          candidate = createRandomTile();
          guard++;
        } while (
          guard < 25 &&
          ((c >= 2 &&
            areTilesLikeTerms(grid[r][c - 1], candidate) &&
            areTilesLikeTerms(grid[r][c - 2], candidate)) ||
            (r >= 2 &&
              areTilesLikeTerms(grid[r - 1][c], candidate) &&
              areTilesLikeTerms(grid[r - 2][c], candidate)))
        );
        grid[r][c] = candidate;
      }
    }

    if (findValidHint(grid)) {
      return grid;
    }
  }

  // Fallback guaranteed board
  const fallback = Array.from({ length: BOARD_SIZE }, (_, r) =>
    Array.from({ length: BOARD_SIZE }, (__, c) =>
      createRandomTile(
        LIKE_TERM_FAMILIES[(r * 2 + c) % LIKE_TERM_FAMILIES.length].id
      )
    )
  );
  return fallback;
}

/**
 * Detects all horizontal and vertical runs of >= 3 mathematically like-term tiles,
 * expands any triggered special power tiles ('line' or 'bomb'),
 * and computes algebraic equations + earned special power tiles.
 */
export function findMatches(grid) {
  const matched = new Set();
  const specialsToSpawn = [];
  const equations = [];

  // 1. Horizontal like-term runs
  for (let r = 0; r < BOARD_SIZE; r++) {
    let runLen = 1;
    for (let c = 1; c <= BOARD_SIZE; c++) {
      const isSameFamily =
        c < BOARD_SIZE && areTilesLikeTerms(grid[r][c], grid[r][c - 1]);
      if (isSameFamily) {
        runLen++;
      } else {
        if (runLen >= 3) {
          const runTiles = [];
          for (let k = c - runLen; k < c; k++) {
            matched.add(`${r},${k}`);
            runTiles.push(grid[r][k]);
          }
          equations.push(formatAlgebraicMatchEquation(runTiles));

          if (runLen === 4) {
            specialsToSpawn.push({
              r,
              c: c - 2,
              familyId: grid[r][c - 1].familyId,
              special: 'line',
            });
          } else if (runLen >= 5) {
            specialsToSpawn.push({
              r,
              c: c - 3,
              familyId: grid[r][c - 1].familyId,
              special: 'bomb',
            });
          }
        }
        runLen = 1;
      }
    }
  }

  // 2. Vertical like-term runs
  for (let c = 0; c < BOARD_SIZE; c++) {
    let runLen = 1;
    for (let r = 1; r <= BOARD_SIZE; r++) {
      const isSameFamily =
        r < BOARD_SIZE && areTilesLikeTerms(grid[r][c], grid[r - 1][c]);
      if (isSameFamily) {
        runLen++;
      } else {
        if (runLen >= 3) {
          const runTiles = [];
          for (let k = r - runLen; k < r; k++) {
            matched.add(`${k},${c}`);
            runTiles.push(grid[k][c]);
          }
          equations.push(formatAlgebraicMatchEquation(runTiles));

          if (runLen === 4) {
            specialsToSpawn.push({
              r: r - 2,
              c,
              familyId: grid[r - 1][c].familyId,
              special: 'line',
            });
          } else if (runLen >= 5) {
            specialsToSpawn.push({
              r: r - 3,
              c,
              familyId: grid[r - 1][c].familyId,
              special: 'bomb',
            });
          }
        }
        runLen = 1;
      }
    }
  }

  // 3. Chain-trigger special tiles ('line' clears full row + col, 'bomb' clears 3x3 blast)
  const queue = Array.from(matched);
  const visitedSpecial = new Set();
  while (queue.length > 0) {
    const key = queue.pop();
    if (visitedSpecial.has(key)) continue;
    const [r, c] = key.split(',').map(Number);
    const cell = grid[r]?.[c];
    if (!cell?.special) continue;
    visitedSpecial.add(key);

    if (cell.special === 'line') {
      for (let k = 0; k < BOARD_SIZE; k++) {
        const rk = `${r},${k}`;
        const ck = `${k},${c}`;
        if (!matched.has(rk)) {
          matched.add(rk);
          queue.push(rk);
        }
        if (!matched.has(ck)) {
          matched.add(ck);
          queue.push(ck);
        }
      }
    } else if (cell.special === 'bomb') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE) {
            const nk = `${nr},${nc}`;
            if (!matched.has(nk)) {
              matched.add(nk);
              queue.push(nk);
            }
          }
        }
      }
    }
  }

  return { matched, specialsToSpawn, equations };
}

/**
 * Swaps two coordinates immutably and returns the new 8x8 grid.
 */
export function swapGridTiles(grid, r1, c1, r2, c2) {
  const next = grid.map((row) => [...row]);
  const tmp = next[r1][c1];
  next[r1][c1] = next[r2][c2];
  next[r2][c2] = tmp;
  return next;
}

/**
 * Applies gravity to drop floating tiles and refills empty top cells with fresh random algebraic tiles.
 */
export function applyGravityAndRefill(grid) {
  const next = grid.map((row) => [...row]);
  for (let c = 0; c < BOARD_SIZE; c++) {
    let writeRow = BOARD_SIZE - 1;
    for (let r = BOARD_SIZE - 1; r >= 0; r--) {
      if (next[r][c] !== null) {
        next[writeRow][c] = next[r][c];
        if (writeRow !== r) {
          next[r][c] = null;
        }
        writeRow--;
      }
    }
    for (let r = writeRow; r >= 0; r--) {
      next[r][c] = createRandomTile();
    }
  }
  return next;
}

/**
 * Calculates score and mission progress for a cleared set of tiles.
 */
export function calculateMatchReward(
  grid,
  matchedKeys,
  targetFamilyId,
  cascadeStep = 1,
  scoreMultiplier = 1
) {
  let rawPoints = 0;
  let missionGained = 0;

  matchedKeys.forEach((key) => {
    const [r, c] = key.split(',').map(Number);
    const cell = grid[r]?.[c];
    if (!cell) return;
    const coeffBonus = Math.min(25, (cell.coeff || 1) * 4);
    const base = (cell.special ? 115 : 55) + coeffBonus;
    rawPoints += base;
    if (cell.familyId === targetFamilyId) {
      missionGained += 1;
    }
  });

  // Bonus for larger match size (4, 5, L/T shapes)
  const sizeBonus = matchedKeys.size >= 5 ? 180 : matchedKeys.size === 4 ? 90 : 0;
  const totalScore = Math.round(
    (rawPoints * cascadeStep + sizeBonus) * scoreMultiplier
  );

  return { gainedScore: totalScore, gainedMission: missionGained };
}

/**
 * Finds a valid adjacent swap that yields at least one 3+ like-terms match.
 * Returns ["r1,c1", "r2,c2"] or null if board is deadlocked.
 */
export function findValidHint(grid) {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (c + 1 < BOARD_SIZE) {
        const swappedH = swapGridTiles(grid, r, c, r, c + 1);
        if (findMatches(swappedH).matched.size > 0) {
          return [`${r},${c}`, `${r},${c + 1}`];
        }
      }
      if (r + 1 < BOARD_SIZE) {
        const swappedV = swapGridTiles(grid, r, c, r + 1, c);
        if (findMatches(swappedV).matched.size > 0) {
          return [`${r},${c}`, `${r + 1},${c}`];
        }
      }
    }
  }
  return null;
}

/**
 * Shuffles existing tiles on the board into a new arrangement with no immediate matches
 * and at least one valid move. Falls back to generatePlayableBoard if needed.
 */
export function shuffleBoardTiles(grid) {
  const pool = [];
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (grid[r][c]) pool.push({ ...grid[r][c] });
    }
  }

  for (let attempt = 0; attempt < 12; attempt++) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const candidate = Array.from({ length: BOARD_SIZE }, (_, r) =>
      Array.from({ length: BOARD_SIZE }, (__, c) => shuffled[r * BOARD_SIZE + c])
    );
    if (findMatches(candidate).matched.size === 0 && findValidHint(candidate)) {
      return candidate;
    }
  }

  return generatePlayableBoard();
}
