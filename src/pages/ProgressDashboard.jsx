import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Target,
  Trophy,
  Star,
  Gamepad2,
  Award,
  Trash2,
  Flame,
  Layers,
} from 'lucide-react';
import { GRADE_CATEGORIES } from '../data/chapters';
import { useProgress } from '../context/ProgressContext';

export default function ProgressDashboard({ onOpenChapter, onPlayLevel }) {
  const {
    progress,
    summaryStats,
    getGradeProgress,
    getChapterProgress,
    resetAllProgress,
  } = useProgress();

  const [confirmReset, setConfirmReset] = useState(false);

  const achievements = [
    {
      id: 'first-sub',
      icon: '📖',
      title: 'Pembelajar Pertama',
      desc: 'Mempelajari minimal 3 subbab konsep matematika',
      unlocked: summaryStats.totalStudiedSubbabsCount >= 3,
    },
    {
      id: 'chapter-master',
      icon: '🎓',
      title: 'Penakluk Bab',
      desc: 'Menyelesaikan 5 bab materi secara tuntas',
      unlocked: summaryStats.completedChaptersCount >= 5,
    },
    {
      id: 'quiz-sniper',
      icon: '🎯',
      title: 'Akurasi Tajam',
      desc: 'Menjawab minimal 20 soal latihan dengan akurasi ≥ 75%',
      unlocked:
        progress.totalExercisesAnswered >= 20 && summaryStats.accuracy >= 75,
    },
    {
      id: 'crush-star',
      icon: '⭐',
      title: 'Kolektor Bintang',
      desc: 'Mengumpulkan minimal 15 Bintang di Algebra Crush',
      unlocked: summaryStats.totalStars >= 15,
    },
    {
      id: 'tka-warrior',
      icon: '🏆',
      title: 'Pejuang TKA',
      desc: 'Menyelesaikan minimal 1 paket simulasi TKA Practice',
      unlocked: progress.tkaHistory.length >= 1,
    },
    {
      id: 'grandmaster',
      icon: '👑',
      title: 'Grandmaster Matematika SMA',
      desc: 'Menyelesaikan ≥ 80% seluruh materi Kelas 10, 11, dan 12',
      unlocked: summaryStats.overallMaterialPercentage >= 80,
    },
  ];

  return (
    <div className="ac-page progress-page">
      <section className="lc-hero">
        <div className="lc-hero-top">
          <div>
            <div className="hero-badge">
              <BarChart3 size={15} />
              <span>PROGRES PEMBELAJARAN & ANALITIK PERMAINAN</span>
            </div>
            <h1 className="lc-title">Laporan Progres Belajar</h1>
            <p className="lc-subtitle">
              Seluruh pencapaian belajar materi, latihan soal bab, simulasi TKA,
              dan bintang permainan Match-3 tersimpan otomatis di perangkatmu
              (LocalStorage).
            </p>
          </div>

          <div>
            {!confirmReset ? (
              <button
                type="button"
                className="btn-outline btn-sm danger-outline"
                onClick={() => setConfirmReset(true)}
              >
                <Trash2 size={15} />
                <span>Reset Progres</span>
              </button>
            ) : (
              <div className="reset-confirm-inline">
                <span>Hapus semua progres?</span>
                <button
                  type="button"
                  className="btn-danger-sm"
                  onClick={() => {
                    resetAllProgress();
                    setConfirmReset(false);
                  }}
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  className="btn-outline btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 7 CORE METRICS GRID (SECTION H) */}
        <div className="progress-metrics-grid">
          <div className="pm-card">
            <div className="pm-icon bg-indigo">
              <Layers size={22} />
            </div>
            <div>
              <span className="pm-label">Materi Telah Dipelajari</span>
              <strong className="pm-value">
                {summaryStats.totalStudiedSubbabsCount} /{' '}
                {summaryStats.totalAllSubbabsCount} Subbab
              </strong>
              <small>
                {summaryStats.overallMaterialPercentage}% total kurikulum
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-emerald">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <span className="pm-label">Bab Telah Diselesaikan</span>
              <strong className="pm-value">
                {summaryStats.completedChaptersCount} /{' '}
                {summaryStats.totalChaptersCount} Bab
              </strong>
              <small>Kelas 10, 11 &amp; 12 SMA/SMK</small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-pink">
              <Flame size={22} />
            </div>
            <div>
              <span className="pm-label">Jumlah Latihan Dikerjakan</span>
              <strong className="pm-value">
                {progress.totalExercisesAnswered} Soal
              </strong>
              <small>{progress.totalPracticeSessions} sesi kuis &amp; TKA</small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-cyan">
              <Target size={22} />
            </div>
            <div>
              <span className="pm-label">Akurasi Jawaban</span>
              <strong className="pm-value">{summaryStats.accuracy}%</strong>
              <small>
                {progress.totalExercisesCorrect} jawaban benar terverifikasi
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-amber">
              <Trophy size={22} />
            </div>
            <div>
              <span className="pm-label">Skor Permainan</span>
              <strong className="pm-value">
                {progress.totalGameScore.toLocaleString('id-ID')}
              </strong>
              <small>
                Skor Level Tertinggi:{' '}
                {progress.bestLevelScore.toLocaleString('id-ID')}
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-violet">
              <Gamepad2 size={22} />
            </div>
            <div>
              <span className="pm-label">Level Tertinggi</span>
              <strong className="pm-value">
                {summaryStats.highestLevel > 0
                  ? `Level ${summaryStats.highestLevel}`
                  : 'Belum Main'}
              </strong>
              <small>
                {summaryStats.completedLevelsCount} dari{' '}
                {summaryStats.totalLevelsCount} level selesai
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon bg-amber">
              <Star size={22} />
            </div>
            <div>
              <span className="pm-label">Total Bintang</span>
              <strong className="pm-value">
                {summaryStats.totalStars} ⭐
              </strong>
              <small>Dari maksimal {summaryStats.maxPossibleStars} bintang</small>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section-block">
        <h2 className="section-title">🏅 Lencana Pencapaian Siswa</h2>
        <div className="achievements-grid">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`achievement-card ${
                ach.unlocked ? 'unlocked' : 'locked'
              }`}
            >
              <span className="ach-icon">{ach.icon}</span>
              <div>
                <strong>{ach.title}</strong>
                <p>{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BREAKDOWN BY GRADE & CHAPTER */}
      {GRADE_CATEGORIES.map((cat) => {
        const gp = getGradeProgress(cat.grade);
        return (
          <section key={cat.grade} className="section-block">
            <div className="section-header">
              <div>
                <h2 className="section-title">
                  {cat.badgeIcon} {cat.label} — {gp.percentage}% Selesai
                </h2>
                <p className="section-desc">
                  {gp.completedCount} dari {gp.totalCount} bab tuntas • Rata-rata
                  nilai latihan: {gp.avgQuizScore > 0 ? `${gp.avgQuizScore}%` : 'Belum ada'}
                </p>
              </div>
            </div>

            <div className="progress-chapter-table">
              {cat.chapters.map((ch) => {
                const pct = getChapterProgress(ch);
                const qz = progress.chapterQuizzes[ch.id];
                const isDone =
                  progress.completedChapters.includes(ch.id) || pct === 100;
                const firstLv = ch.relatedLevelRange?.[0] || 1;

                return (
                  <div key={ch.id} className="pct-row">
                    <div className="pct-title-col">
                      <span className="pct-icon">{ch.icon}</span>
                      <div>
                        <strong>
                          Bab {ch.chapterNumber}: {ch.title}
                        </strong>
                        <span>
                          {(progress.studiedSubbabs[ch.id] || []).length}/
                          {(ch.subbab || []).length} Subbab • Level{' '}
                          {ch.relatedLevelRange?.[0]}–{ch.relatedLevelRange?.[1]}
                        </span>
                      </div>
                    </div>

                    <div className="pct-bar-col">
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${pct}%`,
                            background: isDone ? '#10b981' : ch.color,
                          }}
                        />
                      </div>
                      <span>{pct}%</span>
                    </div>

                    <div className="pct-quiz-col">
                      {qz ? (
                        <span className="thr-badge">
                          Kuis: {qz.bestScore}% ({qz.attempts}x)
                        </span>
                      ) : (
                        <span className="pct-muted">Kuis belum dikerjakan</span>
                      )}
                    </div>

                    <div className="pct-actions-col">
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => onOpenChapter(ch.id, 'materi')}
                      >
                        <BookOpen size={14} />
                        <span>Materi</span>
                      </button>
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => onPlayLevel(firstLv)}
                      >
                        <Gamepad2 size={14} />
                        <span>Lv.{firstLv}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
