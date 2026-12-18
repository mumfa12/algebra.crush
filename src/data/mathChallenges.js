// Dedicated In-Game Math Challenge Bank & Dynamic Generator for ALGEBRA CRUSH
// Covers like-terms simplification, substitution, linear equations, quadratics, functions,
// exponents/logarithms, sequences, trigonometry, matrices, derivatives, integrals, and probability.

import { getChapterById } from './chapters/index.js';

export const STATIC_MATH_CHALLENGES = [
  {
    id: 'mc-10-01',
    grade: 10,
    chapterId: 'k10-bab1',
    tingkat: 'Mudah',
    timerSec: 25,
    pertanyaan: String.raw`Sederhanakan bentuk aljabar suku sejenis berikut: $3x + 5x$`,
    pilihan: [
      String.raw`$8x$`,
      String.raw`$15x$`,
      String.raw`$8x^2$`,
      String.raw`$2x$`,
      String.raw`$5x$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Karena $3x$ dan $5x$ merupakan suku sejenis (sama-sama bervariabel $x$ berpangkat $1$), jumlahkan koefisiennya: $(3 + 5)x = 8x$.`
  },
  {
    id: 'mc-10-02',
    grade: 10,
    chapterId: 'k10-bab1',
    tingkat: 'Mudah',
    timerSec: 25,
    pertanyaan: String.raw`Jika $x = 3$, tentukan nilai dari bentuk aljabar $2x + 5$.`,
    pilihan: [
      String.raw`$8$`,
      String.raw`$9$`,
      String.raw`$11$`,
      String.raw`$15$`,
      String.raw`$10$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Substitusikan $x = 3$ ke dalam ekspresi: $2(3) + 5 = 6 + 5 = 11$.`
  },
  {
    id: 'mc-10-03',
    grade: 10,
    chapterId: 'k10-bab1',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Sederhanakan ekspresi $4x^2 + 3y - x^2 + 2y$.`,
    pilihan: [
      String.raw`$3x^2 + 5y$`,
      String.raw`$5x^2 + 5y$`,
      String.raw`$8x^2y$`,
      String.raw`$3x^4 + 5y^2$`,
      String.raw`$3x + 5y$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Kelompokkan hanya suku yang benar-benar sejenis: $(4x^2 - x^2) + (3y + 2y) = 3x^2 + 5y$. Ingat bahwa $x^2$ dan $y$ bukan suku sejenis!`
  },
  {
    id: 'mc-10-04',
    grade: 10,
    chapterId: 'k10-bab2',
    tingkat: 'Mudah',
    timerSec: 25,
    pertanyaan: String.raw`Tentukan penyelesaian dari persamaan linear $4x - 7 = 13$.`,
    pilihan: [
      String.raw`$x = 2$`,
      String.raw`$x = 3$`,
      String.raw`$x = 4$`,
      String.raw`$x = 5$`,
      String.raw`$x = 6$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Tambahkan $7$ ke kedua ruas: $4x = 20 \implies x = \frac{20}{4} = 5$.`
  },
  {
    id: 'mc-10-05',
    grade: 10,
    chapterId: 'k10-bab6',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Sederhanakan bentuk pangkat $\frac{2^7 \cdot 2^3}{2^6}$.`,
    pilihan: [
      String.raw`$8$`,
      String.raw`$16$`,
      String.raw`$32$`,
      String.raw`$64$`,
      String.raw`$4$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Gunakan sifat eksponen: $2^{7 + 3 - 6} = 2^4 = 16$.`
  },
  {
    id: 'mc-11-01',
    grade: 11,
    chapterId: 'k11-bab1',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Diketahui $f(x) = 2x + 3$ dan $g(x) = x - 1$. Nilai $(f \circ g)(4)$ adalah ...`,
    pilihan: [
      String.raw`$7$`,
      String.raw`$9$`,
      String.raw`$10$`,
      String.raw`$11$`,
      String.raw`$12$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Hitung $g(4) = 4 - 1 = 3$, lalu substitusikan ke $f$: $f(3) = 2(3) + 3 = 9$.`
  },
  {
    id: 'mc-11-02',
    grade: 11,
    chapterId: 'k11-bab4',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Determinan dari matriks $A = \begin{pmatrix} 5 & 2 \\ 3 & 4 \end{pmatrix}$ adalah ...`,
    pilihan: [
      String.raw`$10$`,
      String.raw`$12$`,
      String.raw`$14$`,
      String.raw`$26$`,
      String.raw`$-14$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`$\det(A) = ad - bc = (5)(4) - (2)(3) = 20 - 6 = 14$.`
  },
  {
    id: 'mc-12-01',
    grade: 12,
    chapterId: 'k12-bab1',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Nilai dari $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$ adalah ...`,
    pilihan: [
      String.raw`$0$`,
      String.raw`$3$`,
      String.raw`$6$`,
      String.raw`$9$`,
      String.raw`$12$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Faktorkan pembilang: $\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 3 + 3 = 6$.`
  },
  {
    id: 'mc-12-02',
    grade: 12,
    chapterId: 'k12-bab2',
    tingkat: 'Sedang',
    timerSec: 30,
    pertanyaan: String.raw`Jika $f(x) = 3x^2 - 4x + 7$, maka nilai turunan pertama $f'(2)$ adalah ...`,
    pilihan: [
      String.raw`$6$`,
      String.raw`$8$`,
      String.raw`$10$`,
      String.raw`$11$`,
      String.raw`$12$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`$f'(x) = 6x - 4$. Substitusikan $x = 2$: $f'(2) = 6(2) - 4 = 8$.`
  }
];

export function getMathChallengeForLevel(level, sequenceIndex = 0) {
  const chapter = getChapterById(level.chapterId);
  const chapterPool = chapter?.latihanSoal || [];
  const staticPool = STATIC_MATH_CHALLENGES.filter(
    (q) => q.chapterId === level.chapterId || q.grade === level.grade
  );

  // Alternate between curated algebraic speed questions and the level's exact chapter latihanSoal
  if (sequenceIndex % 2 === 0 && staticPool.length > 0) {
    const picked = staticPool[(level.id + sequenceIndex) % staticPool.length];
    return {
      ...picked,
      timerSec: picked.timerSec || 30,
      bonusScore: picked.tingkat === 'Sulit' ? 600 : picked.tingkat === 'Sedang' ? 450 : 350,
    };
  }

  if (chapterPool.length > 0) {
    const offset = (level.miniChallengeQuestionOffset + sequenceIndex * 3) % chapterPool.length;
    const q = chapterPool[offset];
    const timerSec = q.tingkat === 'Sulit' ? 45 : q.tingkat === 'Sedang' ? 35 : 28;
    const bonusScore = q.tingkat === 'Sulit' ? 650 : q.tingkat === 'Sedang' ? 500 : 380;
    return {
      ...q,
      timerSec,
      bonusScore,
    };
  }

  return STATIC_MATH_CHALLENGES[0];
}
