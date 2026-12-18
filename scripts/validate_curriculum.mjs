import katex from 'katex';
import { ALL_CHAPTERS, KELAS_10_CHAPTERS, KELAS_11_CHAPTERS, KELAS_12_CHAPTERS } from '../src/data/chapters/index.js';
import { tkaPackages, tkaQuestions } from '../src/data/tkaQuestions.js';
import { ALL_LEVELS } from '../src/data/levels.js';
import { STATIC_MATH_CHALLENGES } from '../src/data/mathChallenges.js';
import {
  generatePlayableBoard,
  findMatches,
  findValidHint,
  areTilesLikeTerms,
  createRandomTile,
} from '../src/game-engine/matchEngine.js';

let errors = 0;
let warnings = 0;
let totalSubbabs = 0;
let totalExamples = 0;
let totalChapterQuestions = 0;
let totalLatexChecked = 0;

function checkControlChars(str, context) {
  if (typeof str !== 'string') return;
  if (/[\x08\x0c]/.test(str)) {
    console.error(`[CTRL-CHAR ERROR] ${context}: contains \\b or \\f control char (missing String.raw!)`);
    errors++;
  }
}

function checkLatexInText(str, context) {
  if (typeof str !== 'string') return;
  checkControlChars(str, context);
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  const matches = str.match(regex) || [];
  for (const m of matches) {
    const isDisplay = m.startsWith('$$');
    const expr = isDisplay ? m.slice(2, -2) : m.slice(1, -1);
    try {
      katex.renderToString(expr.trim(), { displayMode: isDisplay, throwOnError: true, strict: false });
      totalLatexChecked++;
    } catch (err) {
      console.warn(`[KATEX WARN] ${context}: "${expr}" -> ${err.message}`);
      warnings++;
    }
  }
}

function checkRawFormula(expr, context) {
  if (!expr) return;
  checkControlChars(expr, context);
  const clean = expr.trim().replace(/^\$\$?|\$\$?$/g, '');
  try {
    katex.renderToString(clean, { displayMode: true, throwOnError: true, strict: false });
    totalLatexChecked++;
  } catch (err) {
    console.warn(`[KATEX FORMULA WARN] ${context}: "${clean}" -> ${err.message}`);
    warnings++;
  }
}

console.log('=== VALIDATING ALGEBRA CRUSH CURRICULUM ===');
console.log(`Kelas 10 Chapters: ${KELAS_10_CHAPTERS.length} (expected 9)`);
console.log(`Kelas 11 Chapters: ${KELAS_11_CHAPTERS.length} (expected 10)`);
console.log(`Kelas 12 Chapters: ${KELAS_12_CHAPTERS.length} (expected 7)`);
console.log(`Total Chapters: ${ALL_CHAPTERS.length} (expected 26)`);
console.log(`Total Game Levels: ${ALL_LEVELS.length} (expected 130)`);

if (ALL_LEVELS.length !== 130) {
  console.error(`[ERROR] Expected 130 levels (5 per chapter x 26), got ${ALL_LEVELS.length}`);
  errors++;
}

// Verify Match-3 Algebraic Engine rules
const tileX = createRandomTile('term_x');
const tileY = createRandomTile('term_y');
const tileX2 = createRandomTile('term_x2');
const tileY2 = createRandomTile('term_y2');
if (!areTilesLikeTerms(tileX, createRandomTile('term_x'))) {
  console.error('[ERROR] Like terms in x should match!');
  errors++;
}
if (areTilesLikeTerms(tileX, tileX2) || areTilesLikeTerms(tileX, tileY) || areTilesLikeTerms(tileX2, tileY2)) {
  console.error('[ERROR] Unlike terms falsely matched!');
  errors++;
}
const testBoard = generatePlayableBoard();
if (findMatches(testBoard).matched.size !== 0 || !findValidHint(testBoard)) {
  console.error('[ERROR] Initial board must have 0 immediate matches and >= 1 valid move!');
  errors++;
}

STATIC_MATH_CHALLENGES.forEach((mc, idx) => {
  checkLatexInText(mc.pertanyaan, `MathChallenge[${idx}].pertanyaan`);
  mc.pilihan.forEach((p, pIdx) => checkLatexInText(p, `MathChallenge[${idx}].opt[${pIdx}]`));
  checkLatexInText(mc.pembahasan, `MathChallenge[${idx}].pembahasan`);
});

if (KELAS_10_CHAPTERS.length !== 9 || KELAS_11_CHAPTERS.length !== 10 || KELAS_12_CHAPTERS.length !== 7) {
  console.error('[ERROR] Chapter count mismatch!');
  errors++;
}

for (const ch of ALL_CHAPTERS) {
  const ctx = `${ch.id} (${ch.title})`;
  if (!ch.pengantar?.ringkasan || ch.pengantar.ringkasan.length < 80) {
    console.error(`[ERROR] ${ctx}: pengantar.ringkasan missing or too short`);
    errors++;
  }
  checkLatexInText(ch.pengantar?.ringkasan, `${ctx} pengantar`);

  if (!Array.isArray(ch.tujuanPembelajaran) || ch.tujuanPembelajaran.length < 3) {
    console.error(`[ERROR] ${ctx}: tujuanPembelajaran < 3`);
    errors++;
  }

  if (!Array.isArray(ch.subbab) || ch.subbab.length < 3) {
    console.error(`[ERROR] ${ctx}: subbab < 3`);
    errors++;
  } else {
    totalSubbabs += ch.subbab.length;
    ch.subbab.forEach((s, idx) => {
      if (!s.materi || s.materi.length < 60) {
        console.error(`[ERROR] ${ctx} subbab[${idx}] (${s.judul}): materi too short!`);
        errors++;
      }
      checkLatexInText(s.materi, `${ctx} subbab[${idx}].materi`);
      checkLatexInText(s.catatanPenting, `${ctx} subbab[${idx}].catatanPenting`);
      (s.rumus || []).forEach((r, rIdx) => {
        checkRawFormula(r.formula, `${ctx} subbab[${idx}].rumus[${rIdx}]`);
        checkLatexInText(r.keterangan, `${ctx} subbab[${idx}].rumus[${rIdx}].ket`);
      });
    });
  }

  if (!Array.isArray(ch.contohSoal) || ch.contohSoal.length < 3) {
    console.error(`[ERROR] ${ctx}: contohSoal < 3 (got ${ch.contohSoal?.length || 0})`);
    errors++;
  } else {
    totalExamples += ch.contohSoal.length;
    ch.contohSoal.forEach((cs, idx) => {
      checkLatexInText(cs.soal, `${ctx} contohSoal[${idx}].soal`);
      if (!Array.isArray(cs.langkahPembahasan) || cs.langkahPembahasan.length < 2) {
        console.error(`[ERROR] ${ctx} contohSoal[${idx}]: langkahPembahasan < 2`);
        errors++;
      }
      (cs.langkahPembahasan || []).forEach((st, sIdx) =>
        checkLatexInText(st, `${ctx} contohSoal[${idx}].step[${sIdx}]`)
      );
      checkLatexInText(cs.jawabanAkhir, `${ctx} contohSoal[${idx}].jawabanAkhir`);
    });
  }

  if (!Array.isArray(ch.latihanSoal) || ch.latihanSoal.length < 10) {
    console.error(`[ERROR] ${ctx}: latihanSoal < 10 (got ${ch.latihanSoal?.length || 0})`);
    errors++;
  } else {
    totalChapterQuestions += ch.latihanSoal.length;
    ch.latihanSoal.forEach((q, qIdx) => {
      checkLatexInText(q.pertanyaan, `${ctx} q[${qIdx}].pertanyaan`);
      if (!Array.isArray(q.pilihan) || q.pilihan.length !== 5) {
        console.error(`[ERROR] ${ctx} q[${qIdx}]: pilihan must have 5 options A-E`);
        errors++;
      } else {
        q.pilihan.forEach((p, pIdx) => checkLatexInText(p, `${ctx} q[${qIdx}].opt[${pIdx}]`));
      }
      if (typeof q.kunciIndex !== 'number' || q.kunciIndex < 0 || q.kunciIndex > 4) {
        console.error(`[ERROR] ${ctx} q[${qIdx}]: invalid kunciIndex ${q.kunciIndex}`);
        errors++;
      }
      if (!q.pembahasan || q.pembahasan.length < 20) {
        console.error(`[ERROR] ${ctx} q[${qIdx}]: pembahasan too short`);
        errors++;
      }
      checkLatexInText(q.pembahasan, `${ctx} q[${qIdx}].pembahasan`);
    });
  }

  if (!Array.isArray(ch.rangkuman) || ch.rangkuman.length < 2) {
    console.error(`[ERROR] ${ctx}: rangkuman < 2`);
    errors++;
  } else {
    ch.rangkuman.forEach((rk, rIdx) => {
      checkLatexInText(rk.poin, `${ctx} rangkuman[${rIdx}].poin`);
      if (rk.rumusKunci) checkRawFormula(rk.rumusKunci, `${ctx} rangkuman[${rIdx}].rumusKunci`);
    });
  }
}

console.log(`TKA Packages: ${tkaPackages.length}, TKA Questions: ${tkaQuestions.length}`);
if (tkaQuestions.length < 30) {
  console.error(`[ERROR] TKA Questions < 30 (got ${tkaQuestions.length})`);
  errors++;
}
tkaQuestions.forEach((tq, idx) => {
  checkLatexInText(tq.pertanyaan, `TKA[${idx}].pertanyaan`);
  if (!Array.isArray(tq.pilihan) || tq.pilihan.length !== 5) {
    console.error(`[ERROR] TKA[${idx}]: pilihan !== 5`);
    errors++;
  } else {
    tq.pilihan.forEach((p, pIdx) => checkLatexInText(p, `TKA[${idx}].opt[${pIdx}]`));
  }
  if (typeof tq.kunciIndex !== 'number' || tq.kunciIndex < 0 || tq.kunciIndex > 4) {
    console.error(`[ERROR] TKA[${idx}]: invalid kunciIndex`);
    errors++;
  }
  checkLatexInText(tq.pembahasan, `TKA[${idx}].pembahasan`);
});

console.log('-------------------------------------------');
console.log(`Total Subbabs: ${totalSubbabs}`);
console.log(`Total Worked Examples: ${totalExamples}`);
console.log(`Total Chapter Practice Questions (A-E): ${totalChapterQuestions}`);
console.log(`Total TKA Simulation Questions (A-E): ${tkaQuestions.length}`);
console.log(`Total KaTeX Formulas Verified: ${totalLatexChecked}`);
console.log(`Errors: ${errors} | KaTeX Warnings: ${warnings}`);

if (errors > 0) {
  process.exit(1);
}
console.log('✅ ALL CURRICULUM & MATH VALIDATION CHECKS PASSED!');
