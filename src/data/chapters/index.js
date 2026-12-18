import { kelas10Part1 } from './kelas10_part1.js';
import { kelas10Part2 } from './kelas10_part2.js';
import { kelas10Part3 } from './kelas10_part3.js';
import { kelas10Part4 } from './kelas10_part4.js';

import { kelas11Part1 } from './kelas11_part1.js';
import { kelas11Part2 } from './kelas11_part2.js';
import { kelas11Part3 } from './kelas11_part3.js';
import { kelas11Part4 } from './kelas11_part4.js';

import { kelas12Part1 } from './kelas12_part1.js';
import { kelas12Part2 } from './kelas12_part2.js';
import { kelas12Part3 } from './kelas12_part3.js';

export const KELAS_10_CHAPTERS = [
  ...kelas10Part1,
  ...kelas10Part2,
  ...kelas10Part3,
  ...kelas10Part4,
];

export const KELAS_11_CHAPTERS = [
  ...kelas11Part1,
  ...kelas11Part2,
  ...kelas11Part3,
  ...kelas11Part4,
];

export const KELAS_12_CHAPTERS = [
  ...kelas12Part1,
  ...kelas12Part2,
  ...kelas12Part3,
];

export const ALL_CHAPTERS = [
  ...KELAS_10_CHAPTERS,
  ...KELAS_11_CHAPTERS,
  ...KELAS_12_CHAPTERS,
];

export const GRADE_CATEGORIES = [
  {
    grade: 10,
    code: 'FOUNDATION',
    label: 'KELAS 10 — FOUNDATION',
    shortLabel: 'Kelas 10',
    tagline: 'Pondasi Aljabar, Fungsi, Eksponen, Trigonometri & Statistika Dasar',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
    badgeIcon: '🌱',
    chapters: KELAS_10_CHAPTERS,
  },
  {
    grade: 11,
    code: 'INTERMEDIATE',
    label: 'KELAS 11 — INTERMEDIATE',
    shortLabel: 'Kelas 11',
    tagline: 'Komposisi Fungsi, Polinomial, Matriks, Vektor, Transformasi & Peluang Lanjutan',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 50%, #f59e0b 100%)',
    badgeIcon: '🔥',
    chapters: KELAS_11_CHAPTERS,
  },
  {
    grade: 12,
    code: 'ADVANCED',
    label: 'KELAS 12 — ADVANCED',
    shortLabel: 'Kelas 12',
    tagline: 'Kalkulus (Limit, Turunan, Integral), Dimensi Tiga, Distribusi Peluang & Matematika Kontekstual TKA',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0ea5e9 50%, #6366f1 100%)',
    badgeIcon: '👑',
    chapters: KELAS_12_CHAPTERS,
  },
];

export function getChapterById(id) {
  return ALL_CHAPTERS.find((ch) => ch.id === id) || ALL_CHAPTERS[0];
}

export function getChaptersByGrade(grade) {
  return ALL_CHAPTERS.filter((ch) => ch.grade === Number(grade));
}
