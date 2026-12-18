import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  PenTool,
  CheckCircle2,
  Clock,
  Search,
  Sparkles,
  Gamepad2,
  Layers,
  Award,
  Filter,
  Info,
} from 'lucide-react';
import { GRADE_CATEGORIES, ALL_CHAPTERS } from '../data/chapters/index.js';
import { useProgress } from '../hooks/useProgress.js';
import { audioEngine } from '../utils/audioEngine.js';

const GRADE_DISPLAY_LABELS = {
  10: 'Grade 10 — Foundation',
  11: 'Grade 11 — Intermediate',
  12: 'Grade 12 — Advanced',
};

export default function LearningCenter() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const gradeParam = searchParams.get('grade');

  const [selectedGrade, setSelectedGrade] = useState(
    gradeParam && ['10', '11', '12'].includes(gradeParam)
      ? Number(gradeParam)
      : 'ALL'
  );
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (gradeParam && ['10', '11', '12'].includes(gradeParam)) {
      setSelectedGrade(Number(gradeParam));
    }
  }, [gradeParam]);

  const {
    progress,
    summaryStats,
    getChapterProgress,
    getGradeProgress,
    toggleChapterCompleted,
  } = useProgress();

  const handleSelectGrade = (gradeVal) => {
    audioEngine.playClick();
    setSelectedGrade(gradeVal);
    if (gradeVal === 'ALL') {
      setSearchParams({});
    } else {
      setSearchParams({ grade: String(gradeVal) });
    }
  };

  const visibleCategories = useMemo(() => {
    if (selectedGrade === 'ALL') return GRADE_CATEGORIES;
    return GRADE_CATEGORIES.filter((c) => c.grade === Number(selectedGrade));
  }, [selectedGrade]);

  const filterChapter = (ch) => {
    if (difficultyFilter !== 'ALL' && ch.difficulty !== difficultyFilter) {
      return false;
    }
    const pct = getChapterProgress(ch);
    const isCompleted =
      progress.completedChapters.includes(ch.id) || pct === 100;

    if (statusFilter === 'COMPLETED' && !isCompleted) return false;
    if (statusFilter === 'IN_PROGRESS' && (isCompleted || pct === 0))
      return false;
    if (statusFilter === 'NOT_STARTED' && pct > 0) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = ch.title.toLowerCase().includes(q);
      const inSub = (ch.subtitle || '').toLowerCase().includes(q);
      const inSubbabs = (ch.subbab || []).some((s) =>
        s.judul.toLowerCase().includes(q)
      );
      return inTitle || inSub || inSubbabs;
    }
    return true;
  };

  const getDifficultyBadgeClass = (diff) => {
    if (diff === 'Dasar') return 'diff-badge diff-easy';
    if (diff === 'Menengah') return 'diff-badge diff-medium';
    return 'diff-badge diff-hard';
  };

  return (
    <div className="ac-page learning-center-page">
      {/* LEARNING CENTER HEADER */}
      <section className="lc-hero">
        <div className="lc-hero-top">
          <div>
            <div className="hero-pill-tagline">
              <Sparkles size={15} />
              <span>LEARNING CENTER — MATERI MATEMATIKA LENGKAP SMA/SMK</span>
            </div>
            <h1 className="lc-title">Learning Center Matematika</h1>
            <p className="lc-subtitle">
              Pelajari seluruh materi Matematika Kelas 10, 11, dan 12 secara
              mendalam: Pengertian, Konsep Dasar, Rumus &amp; Keterangan, Contoh
              Soal Mudah–Sulit, Pembahasan Langkah demi Langkah, 10 Soal Latihan
              A–E, Rangkuman, dan Quick Quiz.
            </p>

            <div className="lc-curriculum-disclaimer">
              <Info size={16} />
              <span>
                <strong>Catatan Kurikulum:</strong> Daftar 26 bab ini mencakup
                pembelajaran luas dan pengayaan matematika SMA/SMK yang dapat
                disesuaikan dengan kurikulum serta fase pembelajaran sekolah
                (bukan klaim kisi-kisi resmi TKA).
              </span>
            </div>
          </div>

          <div className="lc-overall-ring-card">
            <div className="lc-overall-pct">
              {summaryStats.overallMaterialPercentage}%
            </div>
            <div className="lc-overall-lbl">Penguasaan Kurikulum</div>
            <div className="lc-overall-sub">
              {summaryStats.completedChaptersCount} dari {ALL_CHAPTERS.length}{' '}
              Bab Selesai
            </div>
            <div className="progress-track mt-2">
              <div
                className="progress-fill"
                style={{
                  width: `${summaryStats.overallMaterialPercentage}%`,
                  background:
                    'linear-gradient(90deg, #8B5CF6, #EC4899, #10B981)',
                }}
              />
            </div>
          </div>
        </div>

        {/* 3 GRADE CATEGORY CARDS */}
        <div className="lc-grade-cards">
          {GRADE_CATEGORIES.map((cat) => {
            const gp = getGradeProgress(cat.grade);
            const isActive = Number(selectedGrade) === cat.grade;
            return (
              <button
                key={cat.grade}
                type="button"
                className={`lc-grade-card ${isActive ? 'selected' : ''}`}
                style={{ '--cat-color': cat.color }}
                onClick={() =>
                  handleSelectGrade(isActive ? 'ALL' : cat.grade)
                }
              >
                <div className="lc-gc-header">
                  <span
                    className="lc-gc-badge"
                    style={{ background: cat.gradient }}
                  >
                    {cat.badgeIcon} {GRADE_DISPLAY_LABELS[cat.grade]}
                  </span>
                  <span className="lc-gc-pct">{gp.percentage}%</span>
                </div>
                <p className="lc-gc-tagline">{cat.tagline}</p>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${gp.percentage}%`,
                      background: cat.gradient,
                    }}
                  />
                </div>
                <div className="lc-gc-footer">
                  <span>
                    ✅ {gp.completedCount}/{gp.totalCount} Bab Selesai
                  </span>
                  <span>
                    🎯 Rata-rata Latihan:{' '}
                    {gp.avgQuizScore > 0 ? `${gp.avgQuizScore}%` : '-'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* FILTER & SEARCH TOOLBAR */}
        <div className="lc-toolbar">
          <div className="lc-grade-pills">
            <button
              type="button"
              className={`pill-tab ${selectedGrade === 'ALL' ? 'active' : ''}`}
              onClick={() => handleSelectGrade('ALL')}
            >
              Semua Kelas (26 Bab)
            </button>
            {GRADE_CATEGORIES.map((cat) => (
              <button
                key={cat.grade}
                type="button"
                className={`pill-tab ${
                  Number(selectedGrade) === cat.grade ? 'active' : ''
                }`}
                onClick={() => handleSelectGrade(cat.grade)}
              >
                {cat.badgeIcon} {GRADE_DISPLAY_LABELS[cat.grade]} ({cat.chapters.length})
              </button>
            ))}
          </div>

          <div className="lc-filters-right">
            <div className="lc-search-box">
              <Search size={16} />
              <input
                type="text"
                placeholder="Cari bab atau submateri (mis. matriks, limit, SPLTV)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="lc-select-group">
              <Filter size={15} />
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                aria-label="Filter Tingkat Kesulitan"
              >
                <option value="ALL">Semua Kesulitan</option>
                <option value="Dasar">Dasar</option>
                <option value="Menengah">Menengah</option>
                <option value="Lanjutan">Lanjutan</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter Status Penyelesaian"
              >
                <option value="ALL">Semua Status</option>
                <option value="COMPLETED">Sudah Selesai</option>
                <option value="IN_PROGRESS">Sedang Dipelajari</option>
                <option value="NOT_STARTED">Belum Dimulai</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* GRADE SECTIONS & CHAPTER CARDS */}
      {visibleCategories.map((cat) => {
        const filteredChapters = cat.chapters.filter(filterChapter);
        const gp = getGradeProgress(cat.grade);

        return (
          <section key={cat.grade} className="lc-category-section">
            <div
              className="lc-cat-banner"
              style={{ '--cat-color': cat.color, borderLeftColor: cat.color }}
            >
              <div className="lc-cat-banner-left">
                <span
                  className="lc-cat-icon-box"
                  style={{ background: cat.gradient }}
                >
                  {cat.badgeIcon}
                </span>
                <div>
                  <h2 className="lc-cat-title">
                    {GRADE_DISPLAY_LABELS[cat.grade]}
                  </h2>
                  <p className="lc-cat-desc">{cat.tagline}</p>
                </div>
              </div>

              <div className="lc-cat-banner-right">
                <div className="lc-cat-stat">
                  <span>Progres Kelas {cat.grade}</span>
                  <strong>
                    {gp.percentage}% ({gp.completedCount}/{gp.totalCount} Bab)
                  </strong>
                </div>
                <div className="mini-progress-bar wide">
                  <div
                    className="mini-progress-fill"
                    style={{
                      width: `${gp.percentage}%`,
                      background: cat.gradient,
                    }}
                  />
                </div>
              </div>
            </div>

            {filteredChapters.length === 0 ? (
              <div className="empty-filter-box">
                Tidak ada bab di Kelas {cat.grade} yang cocok dengan filter
                pencarian saat ini.
              </div>
            ) : (
              <div className="chapter-cards-grid">
                {filteredChapters.map((ch) => {
                  const pct = getChapterProgress(ch);
                  const isCompleted =
                    progress.completedChapters.includes(ch.id) || pct === 100;
                  const quizInfo = progress.chapterQuizzes[ch.id];
                  const doneSubsCount = (progress.studiedSubbabs[ch.id] || [])
                    .length;
                  const totalSubsCount = (ch.subbab || []).length;
                  const firstGameLevel = ch.relatedLevelRange?.[0] || 1;

                  return (
                    <article
                      key={ch.id}
                      className={`chapter-card ${
                        isCompleted ? 'chapter-completed' : ''
                      }`}
                      style={{ '--ch-color': ch.color || cat.color }}
                    >
                      <div
                        className="chapter-card-ribbon"
                        style={{ background: ch.color || cat.color }}
                      />

                      <div className="chapter-card-top">
                        <div className="chapter-num-wrap">
                          <span
                            className="chapter-icon-bubble"
                            style={{
                              background: `${ch.color || cat.color}18`,
                              color: ch.color || cat.color,
                            }}
                          >
                            {ch.icon}
                          </span>
                          <div>
                            <span className="chapter-eyebrow">
                              GRADE {ch.grade} • BAB {ch.chapterNumber}
                            </span>
                            <div className="chapter-badges-row">
                              <span
                                className={getDifficultyBadgeClass(
                                  ch.difficulty
                                )}
                              >
                                {ch.difficulty}
                              </span>
                              {ch.isEnrichment && (
                                <span
                                  className="enrichment-badge"
                                  title={ch.curriculumNote}
                                >
                                  ✨ Pengayaan
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`status-check-badge ${
                            isCompleted ? 'done' : ''
                          }`}
                          onClick={() => {
                            audioEngine.playClick();
                            toggleChapterCompleted(ch.id);
                          }}
                          title={
                            isCompleted
                              ? 'Materi sudah selesai (klik untuk batalkan tanda)'
                              : 'Tandai bab sudah selesai'
                          }
                        >
                          <CheckCircle2 size={16} />
                          <span>{isCompleted ? 'Selesai' : 'Tandai'}</span>
                        </button>
                      </div>

                      <h3 className="chapter-card-title">{ch.title}</h3>
                      <p className="chapter-card-subtitle">{ch.subtitle}</p>

                      {/* CLICKABLE SUBBAB LIST */}
                      <div className="chapter-subtopics-preview">
                        {(ch.subbab || []).map((sub, sIdx) => (
                          <button
                            key={sub.id}
                            type="button"
                            className="subtopic-click-line"
                            onClick={() =>
                              navigate(`/learning/${ch.id}?tab=konsep&sub=${sIdx}`)
                            }
                          >
                            <span className="dot" />
                            <span>{sub.judul.replace(/^\d+\.\s*/, '')}</span>
                          </button>
                        ))}
                      </div>

                      {/* STATS PILLS */}
                      <div className="chapter-meta-row">
                        <span>
                          <Layers size={14} /> {doneSubsCount}/{totalSubsCount}{' '}
                          Submateri
                        </span>
                        <span>
                          <Clock size={14} /> ~{ch.estimatedMinutes || 45} mnt
                        </span>
                        <span>
                          <Award size={14} />{' '}
                          {quizInfo
                            ? `Latihan: ${quizInfo.bestScore}%`
                            : `${(ch.latihanSoal || []).length} Soal A–E`}
                        </span>
                      </div>

                      {/* PROGRESS BAB */}
                      <div className="chapter-progress-box">
                        <div className="cpb-top">
                          <span>Penyelesaian Materi Bab</span>
                          <strong>{pct}%</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${pct}%`,
                              background: isCompleted
                                ? 'linear-gradient(90deg, #10B981, #059669)'
                                : '#8B5CF6',
                            }}
                          />
                        </div>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="chapter-card-actions">
                        <button
                          type="button"
                          className="btn-chapter-study"
                          style={{ background: '#8B5CF6' }}
                          onClick={() => {
                            audioEngine.playClick();
                            navigate(`/learning/${ch.id}`);
                          }}
                        >
                          <BookOpen size={16} />
                          <span>Pelajari Materi</span>
                        </button>

                        <button
                          type="button"
                          className="btn-chapter-quiz"
                          onClick={() => {
                            audioEngine.playClick();
                            navigate(`/learning/${ch.id}?tab=latihan`);
                          }}
                        >
                          <PenTool size={16} />
                          <span>Latihan A–E</span>
                        </button>

                        <button
                          type="button"
                          className="btn-chapter-game"
                          title={`Mainkan Level ${ch.relatedLevelRange?.[0]}–${ch.relatedLevelRange?.[1]} (${ch.title})`}
                          onClick={() => {
                            audioEngine.playClick();
                            navigate(`/play?level=${firstGameLevel}`);
                          }}
                        >
                          <Gamepad2 size={17} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
