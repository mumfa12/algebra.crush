import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Gamepad2,
  ClipboardCheck,
  ArrowRight,
  Star,
  CheckCircle2,
  Trophy,
  Sparkles,
  Zap,
  Layers,
  Brain,
  BarChart3,
  Puzzle,
} from 'lucide-react';
import { GRADE_CATEGORIES, ALL_CHAPTERS, getChapterById } from '../data/chapters/index.js';
import { ALL_LEVELS } from '../data/levels.js';
import { tkaQuestions } from '../data/tkaQuestions.js';
import { useProgress } from '../hooks/useProgress.js';
import MascotAlgi from '../assets/MascotAlgi.jsx';
import { audioEngine } from '../utils/audioEngine.js';

export default function HomePage() {
  const navigate = useNavigate();
  const { progress, summaryStats, getGradeProgress, getChapterProgress } =
    useProgress();

  const lastChapter = getChapterById(progress.lastStudiedChapterId || 'k10-bab1');
  const lastChapterPct = getChapterProgress(lastChapter);

  const nextLevelId = Math.min(
    ALL_LEVELS.length,
    (summaryStats.highestLevel || 0) + 1
  );

  const totalSubmateriCount = ALL_CHAPTERS.reduce(
    (sum, ch) => sum + (ch.subbab?.length || 0),
    0
  );
  const totalExercisesCount =
    ALL_CHAPTERS.reduce((sum, ch) => sum + (ch.latihanSoal?.length || 0), 0) +
    tkaQuestions.length;

  const FEATURES = [
    {
      icon: BookOpen,
      title: 'Interactive Learning',
      bg: '#DDD6FE',
      accent: '#8B5CF6',
      desc: 'Materi lengkap Kelas 10, 11, dan 12 dengan rumus KaTeX rapi, contoh soal bertingkat, pembahasan langkah demi langkah, dan Quick Quiz tiap submateri.',
      action: () => navigate('/learning'),
      cta: 'Jelajahi Materi',
    },
    {
      icon: Puzzle,
      title: 'Match-3 Puzzle',
      bg: '#F9A8D4',
      accent: '#DB2777',
      desc: 'Papan 8×8 penuh tile aljabar (x, y, 2x, 3x, 4x, 2y, 3y, x², y², angka 1–9). Cocokkan suku sejenis yang valid secara matematis dan ledakkan kombo!',
      action: () => navigate('/play'),
      cta: 'Main Puzzle',
    },
    {
      icon: Brain,
      title: 'Math Challenge',
      bg: '#FDE68A',
      accent: '#D97706',
      desc: 'Setiap kombo mengisi energi tantangan matematika ber-timer! Jawab soal aljabar dengan tepat untuk meraih bonus skor, bintang, dan ekstra langkah.',
      action: () => navigate(`/play?level=${nextLevelId}`),
      cta: 'Uji Ketangkasan',
    },
    {
      icon: ClipboardCheck,
      title: 'TKA Simulation',
      bg: '#7DD3FC',
      accent: '#0284C7',
      desc: 'Simulasi ujian CBT persiapan TKA berdasarkan kelas, tingkat kesulitan, dan 10 topik matematika lengkap dengan timer, penanda soal, serta pembahasan.',
      action: () => navigate('/tka-practice'),
      cta: 'Mulai Simulasi TKA',
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      bg: '#86EFAC',
      accent: '#059669',
      desc: 'Pantau XP, total bintang, akurasi latihan, penguasaan bab, achievement badges, dan peringkatmu secara otomatis tersimpan di LocalStorage.',
      action: () => navigate('/profile'),
      cta: 'Lihat Profil & Progres',
    },
  ];

  return (
    <div className="ac-page home-page">
      {/* B. HERO SECTION */}
      <section className="hero-banner-v3">
        <div className="hero-v3-grid">
          <div className="hero-v3-left">
            <div className="hero-pill-tagline">
              <Sparkles size={15} />
              <span>ALGEBRA CRUSH • &ldquo;Match, Solve, and Master Algebra!&rdquo;</span>
            </div>

            <h1 className="hero-v3-headline">
              ASAH LOGIKA,{' '}
              <span className="hero-v3-highlight">TAKLUKKAN ALJABAR!</span>
            </h1>

            <p className="hero-v3-subheadline">
              Belajar matematika jadi lebih seru! Mainkan puzzle, pecahkan
              tantangan, dan persiapkan dirimu menghadapi TKA bersama{' '}
              <strong>ALGEBRA CRUSH</strong>.
            </p>

            <div className="hero-v3-ctas">
              <button
                type="button"
                className="btn-candy-play"
                onClick={() => {
                  audioEngine.playClick();
                  navigate(`/play?level=${nextLevelId}`);
                }}
              >
                <Gamepad2 size={21} />
                <span>PLAY NOW</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="btn-candy-explore"
                onClick={() => {
                  audioEngine.playClick();
                  navigate('/learning');
                }}
              >
                <BookOpen size={20} />
                <span>EXPLORE MATERIALS</span>
              </button>
            </div>

            <div className="hero-player-mini-strip">
              <span>
                Halo, <strong>{progress.username}</strong>!
              </span>
              <span>⭐ {summaryStats.totalStars} Bintang</span>
              <span>⚡ {progress.xp.toLocaleString('id-ID')} XP</span>
              <span>📚 {summaryStats.overallMaterialPercentage}% Materi</span>
            </div>
          </div>

          {/* MASCOT & PUZZLE TILES ILLUSTRATION */}
          <div className="hero-v3-visual">
            <div className="hero-puzzle-card">
              <MascotAlgi
                size={175}
                mood="cheering"
                speech="Yuk cocokkan suku sejenis: 2x + 3x = 5x!"
              />

              <div className="hero-mini-board" aria-hidden="true">
                <div className="hmb-tile t-purple">2x</div>
                <div className="hmb-tile t-purple match-glow">3x</div>
                <div className="hmb-tile t-purple match-glow">x</div>
                <div className="hmb-tile t-pink">x²</div>
                <div className="hmb-tile t-sky">2y</div>
                <div className="hmb-tile t-yellow">7</div>
                <div className="hmb-tile t-green">y²</div>
                <div className="hmb-tile t-sky">y</div>
              </div>
              <div className="hero-combo-chip">
                🔥 COMBO SUKU SEJENIS: 2x + 3x + x = 6x (+350 PTS)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. STATISTIK PLATFORM */}
      <section className="platform-stats-strip" aria-label="Statistik Platform">
        <div className="pstat-card">
          <div className="pstat-icon" style={{ background: '#DDD6FE', color: '#6D28D9' }}>
            <Layers size={24} />
          </div>
          <div>
            <strong className="pstat-num">{totalSubmateriCount} Submateri</strong>
            <span className="pstat-lbl">Jumlah Materi Lengkap</span>
          </div>
        </div>

        <div className="pstat-card">
          <div className="pstat-icon" style={{ background: '#F9A8D4', color: '#9D174D' }}>
            <Gamepad2 size={24} />
          </div>
          <div>
            <strong className="pstat-num">{ALL_LEVELS.length} Level</strong>
            <span className="pstat-lbl">Jumlah Level Match-3</span>
          </div>
        </div>

        <div className="pstat-card">
          <div className="pstat-icon" style={{ background: '#FDE68A', color: '#92400E' }}>
            <Zap size={24} />
          </div>
          <div>
            <strong className="pstat-num">{totalExercisesCount}+ Soal</strong>
            <span className="pstat-lbl">Jumlah Latihan Soal A–E</span>
          </div>
        </div>

        <div className="pstat-card">
          <div className="pstat-icon" style={{ background: '#86EFAC', color: '#065F46' }}>
            <BookOpen size={24} />
          </div>
          <div>
            <strong className="pstat-num">{ALL_CHAPTERS.length} Chapter</strong>
            <span className="pstat-lbl">Jumlah Chapter Kelas 10–12</span>
          </div>
        </div>
      </section>

      {/* QUICK RESUME BAR */}
      {lastChapter && (
        <section className="resume-strip">
          <div className="resume-left">
            <span className="resume-icon">{lastChapter.icon}</span>
            <div>
              <div className="resume-eyebrow">LANJUTKAN BELAJAR TERAKHIR</div>
              <h3 className="resume-title">
                Kelas {lastChapter.grade} • Bab {lastChapter.chapterNumber}:{' '}
                {lastChapter.title}
              </h3>
              <div className="resume-progress-row">
                <div className="mini-progress-bar">
                  <div
                    className="mini-progress-fill"
                    style={{
                      width: `${lastChapterPct}%`,
                      background: '#8B5CF6',
                    }}
                  />
                </div>
                <span className="resume-pct">{lastChapterPct}% dikuasai</span>
              </div>
            </div>
          </div>
          <div className="resume-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate(`/learning/${lastChapter.id}`)}
            >
              Buka Materi Bab
            </button>
            <button
              type="button"
              className="btn-accent"
              onClick={() =>
                navigate(`/play?level=${lastChapter.relatedLevelRange?.[0] || 1}`)
              }
            >
              Main Level Bab Ini
            </button>
          </div>
        </section>
      )}

      {/* D. HOW TO PLAY — 3 SIMPLE STEPS */}
      <section className="section-block">
        <div className="section-header-center">
          <span className="section-tag">CARA BERMAIN &amp; BELAJAR</span>
          <h2 className="section-title">3 Langkah Seru Menguasai Matematika</h2>
          <p className="section-desc">
            Kombinasi sempurna antara belajar konsep terstruktur dan petualangan puzzle Match-3!
          </p>
        </div>

        <div className="how-to-play-grid">
          <div className="htp-card">
            <div className="htp-step-badge" style={{ background: '#DDD6FE', color: '#5B21B6' }}>
              LANGKAH 1
            </div>
            <div className="htp-emoji">📖</div>
            <h3>1. Learn</h3>
            <p>
              <strong>Pelajari materi matematika</strong> Kelas 10, 11, dan 12
              lengkap dengan konsep, rumus, contoh soal bertahap, dan Quick Quiz.
            </p>
          </div>

          <div className="htp-card">
            <div className="htp-step-badge" style={{ background: '#F9A8D4', color: '#9D174D' }}>
              LANGKAH 2
            </div>
            <div className="htp-emoji">🧩</div>
            <h3>2. Play</h3>
            <p>
              <strong>Mainkan puzzle dan selesaikan tantangan</strong> Match-3
              suku sejenis pada grid 8×8 serta taklukkan popup Math Challenge!
            </p>
          </div>

          <div className="htp-card">
            <div className="htp-step-badge" style={{ background: '#86EFAC', color: '#065F46' }}>
              LANGKAH 3
            </div>
            <div className="htp-emoji">🏆</div>
            <h3>3. Master</h3>
            <p>
              <strong>Dapatkan skor dan kuasai matematika!</strong> Kumpulkan 3
              bintang di tiap level, raih achievement, dan taklukkan Simulasi TKA.
            </p>
          </div>
        </div>
      </section>

      {/* E. FEATURE SECTION (5 CORE FEATURES) */}
      <section className="section-block">
        <div className="section-header-center">
          <span className="section-tag">FITUR UNGGULAN ALGEBRA CRUSH</span>
          <h2 className="section-title">Satu Platform untuk Belajar, Bermain &amp; Simulasi TKA</h2>
        </div>

        <div className="features-5-grid">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="feature-v3-card">
                <div
                  className="fv3-icon"
                  style={{ background: feat.bg, color: feat.accent }}
                >
                  <Icon size={24} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
                <button
                  type="button"
                  className="fv3-link-btn"
                  style={{ color: feat.accent }}
                  onClick={feat.action}
                >
                  <span>{feat.cta}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* GRADE TRACKS PREVIEW (GRADE 10, 11, 12) */}
      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="section-tag">KURIKULUM LENGKAP SMA/SMK</span>
            <h2 className="section-title">
              Pilih Jenjang Kelasmu &amp; Mulai Petualangan
            </h2>
          </div>
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate('/learning')}
          >
            <span>Buka Seluruh 26 Bab</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grade-overview-grid">
          {GRADE_CATEGORIES.map((cat) => {
            const gp = getGradeProgress(cat.grade);
            return (
              <div
                key={cat.grade}
                className="grade-hero-card"
                style={{ '--grade-color': cat.color }}
              >
                <div
                  className="ghc-top-accent"
                  style={{ background: cat.gradient }}
                />
                <div className="ghc-header">
                  <span className="ghc-emoji">{cat.badgeIcon}</span>
                  <span className="ghc-code">Grade {cat.grade} — {cat.code}</span>
                </div>
                <h3 className="ghc-title">{cat.label}</h3>
                <p className="ghc-tagline">{cat.tagline}</p>

                <div className="ghc-meta">
                  <span>📚 {cat.chapters.length} Bab Lengkap</span>
                  <span>
                    <CheckCircle2 size={14} /> {gp.completedCount}/
                    {gp.totalCount} Selesai
                  </span>
                </div>

                <div className="ghc-progress-wrap">
                  <div className="ghc-progress-label">
                    <span>Progres Kelas {cat.grade}</span>
                    <strong>{gp.percentage}%</strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${gp.percentage}%`,
                        background: cat.gradient,
                      }}
                    />
                  </div>
                </div>

                <div className="ghc-chapter-chips">
                  {cat.chapters.slice(0, 4).map((ch) => (
                    <span key={ch.id} className="chapter-mini-chip">
                      {ch.icon} {ch.title}
                    </span>
                  ))}
                  {cat.chapters.length > 4 && (
                    <span className="chapter-mini-chip more-chip">
                      +{cat.chapters.length - 4} bab lainnya
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="btn-grade-enter"
                  style={{ background: cat.gradient }}
                  onClick={() => navigate(`/learning?grade=${cat.grade}`)}
                >
                  <span>Pelajari Grade {cat.grade}</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
