import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Target,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  PenTool,
  BookmarkCheck,
  Gamepad2,
  RotateCcw,
  Award,
  Sparkles,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Zap,
} from 'lucide-react';
import { ALL_CHAPTERS, getChapterById } from '../data/chapters/index.js';
import { MathText, FormulaCard } from '../components/MathText.jsx';
import { useProgress } from '../hooks/useProgress.js';
import { getSubbabQuickQuiz } from '../utils/quickQuizHelper.js';
import { audioEngine } from '../utils/audioEngine.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

const SECTION_TABS = [
  { id: 'pengantar', label: '1. Pengantar & Tujuan', icon: BookOpen },
  { id: 'konsep', label: '2. Konsep, Rumus & Quick Quiz', icon: Lightbulb },
  { id: 'contoh', label: '3. Contoh & Pembahasan', icon: HelpCircle },
  { id: 'latihan', label: '4. Latihan Soal (A–E)', icon: PenTool },
  { id: 'rangkuman', label: '5. Rangkuman', icon: BookmarkCheck },
];

export default function ChapterDetail() {
  const { chapterId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const chapter = getChapterById(chapterId || 'k10-bab1');
  const tabParam = searchParams.get('tab');
  const subParam = searchParams.get('sub');

  const {
    progress,
    setLastStudiedChapter,
    toggleSubbabStudied,
    markAllSubbabsStudied,
    markExampleStudied,
    recordQuickQuizSolved,
    toggleChapterCompleted,
    recordChapterQuiz,
    getChapterProgress,
  } = useProgress();

  const [activeSection, setActiveSection] = useState(
    SECTION_TABS.some((t) => t.id === tabParam) ? tabParam : 'pengantar'
  );
  const [openSolutions, setOpenSolutions] = useState({});
  // Quick Quiz per submateri state: { [qqId]: { selected: number, checked: boolean } }
  const [quickQuizState, setQuickQuizState] = useState({});
  // Chapter 10-question Practice State
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (chapter) {
      setLastStudiedChapter(chapter.id);
    }
    const nextTab = SECTION_TABS.some((t) => t.id === tabParam)
      ? tabParam
      : 'pengantar';
    setActiveSection(nextTab);
    setOpenSolutions({});
    setQuickQuizState({});
    setSelectedAnswers({});
    setCheckedQuestions({});
    setQuizSubmitted(false);

    if (nextTab === 'konsep' && subParam !== null) {
      setTimeout(() => {
        const el = document.getElementById(`subbab-card-${subParam}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [chapterId, tabParam, subParam]);

  if (!chapter) return null;

  const chapterIndex = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = chapterIndex > 0 ? ALL_CHAPTERS[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < ALL_CHAPTERS.length - 1
      ? ALL_CHAPTERS[chapterIndex + 1]
      : null;

  const pct = getChapterProgress(chapter);
  const isChapterDone =
    progress.completedChapters.includes(chapter.id) || pct === 100;
  const studiedSubIds = progress.studiedSubbabs[chapter.id] || [];
  const quizRecord = progress.chapterQuizzes[chapter.id];
  const questions = chapter.latihanSoal || [];
  const firstLevel = chapter.relatedLevelRange?.[0] || 1;
  const endLevel = chapter.relatedLevelRange?.[1] || firstLevel;

  const toggleExampleSolution = (exId) => {
    audioEngine.playClick();
    setOpenSolutions((prev) => {
      const nextOpen = !(prev[exId] ?? false);
      if (nextOpen) {
        markExampleStudied(chapter.id, exId);
      }
      return { ...prev, [exId]: nextOpen };
    });
  };

  const handleSelectQuickQuiz = (qqId, optIdx) => {
    if (quickQuizState[qqId]?.checked) return;
    audioEngine.playSelect();
    setQuickQuizState((prev) => ({
      ...prev,
      [qqId]: { selected: optIdx, checked: false },
    }));
  };

  const handleCheckQuickQuiz = (qqItem, subId) => {
    const entry = quickQuizState[qqItem.id];
    if (!entry || entry.selected === undefined) return;
    const isCorrect = entry.selected === qqItem.kunciIndex;
    if (isCorrect) {
      audioEngine.playCorrect();
      if (subId && !studiedSubIds.includes(subId)) {
        toggleSubbabStudied(chapter.id, subId);
      }
    } else {
      audioEngine.playWrong();
    }
    recordQuickQuizSolved(qqItem.id, isCorrect);
    setQuickQuizState((prev) => ({
      ...prev,
      [qqItem.id]: { ...entry, checked: true },
    }));
  };

  const handleSelectAnswer = (qId, optIdx) => {
    if (quizSubmitted || checkedQuestions[qId]) return;
    audioEngine.playSelect();
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleCheckSingleQuestion = (q) => {
    if (selectedAnswers[q.id] === undefined) return;
    const isCorrect = selectedAnswers[q.id] === q.kunciIndex;
    if (isCorrect) audioEngine.playCorrect();
    else audioEngine.playWrong();
    setCheckedQuestions((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleSubmitFullQuiz = () => {
    let correct = 0;
    const allChecked = {};
    questions.forEach((q) => {
      allChecked[q.id] = true;
      if (selectedAnswers[q.id] === q.kunciIndex) {
        correct += 1;
      }
    });
    setCheckedQuestions(allChecked);
    setQuizSubmitted(true);
    if (correct / Math.max(1, questions.length) >= 0.7) {
      audioEngine.playVictory();
    } else {
      audioEngine.playCorrect();
    }
    recordChapterQuiz(chapter.id, correct, questions.length, selectedAnswers);
  };

  const handleResetQuiz = () => {
    audioEngine.playClick();
    setSelectedAnswers({});
    setCheckedQuestions({});
    setQuizSubmitted(false);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const currentCorrectCount = questions.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.kunciIndex ? 1 : 0),
    0
  );

  return (
    <div className="ac-page chapter-detail-page">
      {/* TOP BREADCRUMB & HEADER */}
      <div className="cd-topbar">
        <button
          type="button"
          className="btn-back"
          onClick={() => navigate(`/learning?grade=${chapter.grade}`)}
        >
          <ArrowLeft size={18} />
          <span>Kembali ke Learning Center (Kelas {chapter.grade})</span>
        </button>

        <div className="cd-topbar-right">
          <button
            type="button"
            className="btn-accent btn-sm"
            onClick={() => navigate(`/play?level=${firstLevel}`)}
          >
            <Gamepad2 size={16} />
            <span>
              Main Level {firstLevel}–{endLevel}
            </span>
          </button>

          <button
            type="button"
            className={`btn-complete-toggle ${isChapterDone ? 'done' : ''}`}
            onClick={() => {
              audioEngine.playClick();
              toggleChapterCompleted(chapter.id);
            }}
          >
            <CheckCircle2 size={16} />
            <span>{isChapterDone ? 'Bab Selesai' : 'Tandai Bab Selesai'}</span>
          </button>
        </div>
      </div>

      {/* CHAPTER HERO */}
      <section
        className="cd-hero-card"
        style={{ '--ch-color': chapter.color || '#8B5CF6' }}
      >
        <div className="cd-hero-main">
          <div className="cd-hero-icon">{chapter.icon}</div>
          <div className="cd-hero-info">
            <div className="cd-hero-badges">
              <span className="cd-grade-pill">
                GRADE {chapter.grade} — {chapter.gradeCategory}
              </span>
              <span className="cd-bab-pill">BAB {chapter.chapterNumber}</span>
              <span className="cd-diff-pill">{chapter.difficulty}</span>
              {chapter.isEnrichment && (
                <span className="enrichment-badge">
                  ✨ Materi Pengayaan / Tingkat Lanjut
                </span>
              )}
            </div>

            <h1 className="cd-title">{chapter.title}</h1>
            <p className="cd-subtitle">{chapter.subtitle}</p>

            {chapter.curriculumNote && (
              <div className="cd-curriculum-note">
                <AlertCircle size={15} />
                <span>{chapter.curriculumNote}</span>
              </div>
            )}
          </div>
        </div>

        <div className="cd-hero-progress">
          <div className="cd-hp-row">
            <span>Progres Penguasaan Bab</span>
            <strong>{pct}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${pct}%`,
                background: '#8B5CF6',
              }}
            />
          </div>
          <div className="cd-hp-meta">
            <span>
              📖 {studiedSubIds.length}/{(chapter.subbab || []).length}{' '}
              Submateri Dipahami
            </span>
            <span>
              🏆 Skor Latihan Terbaik:{' '}
              {quizRecord ? `${quizRecord.bestScore}%` : 'Belum dikerjakan'}
            </span>
          </div>
        </div>

        {/* SECTION NAVIGATION TABS */}
        <div className="cd-section-tabs">
          {SECTION_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`cd-tab-btn ${
                  activeSection === tab.id ? 'active' : ''
                }`}
                onClick={() => {
                  audioEngine.playClick();
                  setActiveSection(tab.id);
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: PENGANTAR & TUJUAN ==================== */}
      {activeSection === 'pengantar' && (
        <div className="cd-content-stack">
          <section className="cd-panel">
            <div className="cd-panel-header">
              <BookOpen size={22} color="#8B5CF6" />
              <h2>1. Pengantar Materi</h2>
            </div>
            <div className="cd-prose">
              <MathText text={chapter.pengantar?.ringkasan || ''} />
            </div>

            {chapter.pengantar?.aplikasiNyata?.length > 0 && (
              <div className="cd-realworld-box">
                <h3>🌍 Penerapan dalam Kehidupan Sehari-hari &amp; Konteks TKA</h3>
                <div className="cd-realworld-grid">
                  {chapter.pengantar.aplikasiNyata.map((app, idx) => (
                    <div key={idx} className="realworld-item">
                      <h4>{app.judul}</h4>
                      <MathText text={app.deskripsi} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="cd-panel">
            <div className="cd-panel-header">
              <Target size={22} color="#8B5CF6" />
              <h2>2. Tujuan Pembelajaran</h2>
            </div>
            <p className="cd-panel-intro">
              Setelah mempelajari bab <strong>{chapter.title}</strong> secara
              tuntas, kamu diharapkan mampu:
            </p>
            <ul className="cd-objectives-list">
              {(chapter.tujuanPembelajaran || []).map((obj, idx) => (
                <li key={idx}>
                  <span className="obj-num" style={{ background: '#8B5CF6' }}>
                    {idx + 1}
                  </span>
                  <MathText text={obj} inline />
                </li>
              ))}
            </ul>

            <div className="cd-next-step-bar">
              <span>
                Siap mempelajari Pengertian, Konsep Dasar, Rumus, Sifat, dan
                Quick Quiz setiap submateri?
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  audioEngine.playClick();
                  setActiveSection('konsep');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Lanjut ke Submateri, Rumus &amp; Quick Quiz</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: SUBMATERI (PENGERTIAN, KONSEP, RUMUS, SIFAT & QUICK QUIZ) ==================== */}
      {activeSection === 'konsep' && (
        <div className="cd-content-stack">
          <div className="cd-subbab-toolbar">
            <div>
              <h2>3. Pengertian, Konsep Dasar, Rumus, Sifat &amp; Quick Quiz</h2>
              <p>
                Setiap submateri dilengkapi penjelasan konsep, rumus beserta
                keterangan variabelnya, serta <strong>Quick Quiz</strong> untuk
                menguji pemahamanmu secara langsung!
              </p>
            </div>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() => {
                audioEngine.playCorrect();
                markAllSubbabsStudied(chapter);
              }}
            >
              <CheckCircle2 size={16} />
              <span>Tandai Semua Submateri Paham</span>
            </button>
          </div>

          {(chapter.subbab || []).map((sub, idx) => {
            const isStudied = studiedSubIds.includes(sub.id);
            const quickQuizzes = getSubbabQuickQuiz(chapter, idx);

            return (
              <section
                id={`subbab-card-${idx}`}
                key={sub.id || idx}
                className={`cd-panel subbab-panel ${
                  isStudied ? 'subbab-studied' : ''
                }`}
              >
                <div className="subbab-header">
                  <div className="subbab-title-row">
                    <span
                      className="subbab-badge"
                      style={{ background: '#8B5CF6' }}
                    >
                      Submateri {idx + 1}
                    </span>
                    <h3>{sub.judul}</h3>
                  </div>

                  <button
                    type="button"
                    className={`btn-subbab-check ${isStudied ? 'checked' : ''}`}
                    onClick={() => {
                      audioEngine.playClick();
                      toggleSubbabStudied(chapter.id, sub.id);
                    }}
                  >
                    <CheckCircle2 size={16} />
                    <span>
                      {isStudied ? 'Sudah Paham (+20 XP)' : 'Tandai Sudah Paham'}
                    </span>
                  </button>
                </div>

                {/* PENGERTIAN, KONSEP DASAR & SIFAT/ATURAN */}
                <div className="subbab-section-label">
                  📘 Pengertian, Konsep Dasar &amp; Sifat/Aturan
                </div>
                <div className="cd-prose">
                  <MathText text={sub.materi} />
                </div>

                {/* RUMUS & KETERANGAN RUMUS */}
                {sub.rumus?.length > 0 && (
                  <>
                    <div className="subbab-section-label mt-2">
                      📐 Rumus Matematika &amp; Keterangan Simbol/Variabel
                    </div>
                    <div className="formulas-grid">
                      {sub.rumus.map((r, rIdx) => (
                        <FormulaCard
                          key={rIdx}
                          nama={r.nama}
                          formula={r.formula}
                          keterangan={r.keterangan}
                          accentColor="#8B5CF6"
                        />
                      ))}
                    </div>
                  </>
                )}

                {sub.catatanPenting && (
                  <div className="important-tip-box">
                    <div className="itb-title">
                      <Sparkles size={16} />
                      <span>Catatan Penting &amp; Tips Strategi TKA</span>
                    </div>
                    <MathText text={sub.catatanPenting} />
                  </div>
                )}

                {/* J. QUICK QUIZ PER SUBMATERI */}
                {quickQuizzes.length > 0 && (
                  <div className="subbab-quick-quiz-box">
                    <div className="sqq-header">
                      <Zap size={17} />
                      <strong>
                        Quick Quiz — Uji Pemahaman Submateri {idx + 1}
                      </strong>
                    </div>

                    <div className="sqq-items-stack">
                      {quickQuizzes.slice(0, 1).map((qq) => {
                        const qState = quickQuizState[qq.id] || {};
                        const isRev = Boolean(qState.checked);
                        const isRight = qState.selected === qq.kunciIndex;

                        return (
                          <div key={qq.id} className="sqq-card">
                            <div className="sqq-question">
                              <MathText text={qq.pertanyaan} />
                            </div>
                            <div className="sqq-options">
                              {(qq.pilihan || []).map((opt, oIdx) => {
                                let cls = 'sqq-opt-btn';
                                if (isRev) {
                                  if (oIdx === qq.kunciIndex) cls += ' correct';
                                  else if (qState.selected === oIdx)
                                    cls += ' wrong';
                                } else if (qState.selected === oIdx) {
                                  cls += ' selected';
                                }

                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    className={cls}
                                    disabled={isRev}
                                    onClick={() =>
                                      handleSelectQuickQuiz(qq.id, oIdx)
                                    }
                                  >
                                    <span className="sqq-letter">
                                      {OPTION_LETTERS[oIdx]}
                                    </span>
                                    <MathText text={opt} inline />
                                  </button>
                                );
                              })}
                            </div>

                            {!isRev && qState.selected !== undefined && (
                              <button
                                type="button"
                                className="btn-primary btn-sm mt-2"
                                onClick={() => handleCheckQuickQuiz(qq, sub.id)}
                              >
                                Periksa Quick Quiz
                              </button>
                            )}

                            {isRev && (
                              <div
                                className={`sqq-feedback ${
                                  isRight ? 'ok' : 'err'
                                }`}
                              >
                                <strong>
                                  {isRight
                                    ? `✅ Tepat sekali! (+15 XP) Kunci: ${
                                        OPTION_LETTERS[qq.kunciIndex]
                                      }`
                                    : `💡 Belum tepat. Kunci Jawaban: ${
                                        OPTION_LETTERS[qq.kunciIndex]
                                      }`}
                                </strong>
                                <MathText text={qq.pembahasan} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          <div className="cd-next-step-bar">
            <span>
              Konsep &amp; Quick Quiz selesai! Mari pelajari Contoh Soal
              Mudah–Sulit beserta Pembahasan Langkah demi Langkah.
            </span>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                audioEngine.playClick();
                setActiveSection('contoh');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Lanjut ke Contoh Soal &amp; Pembahasan</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: CONTOH SOAL & PEMBAHASAN ==================== */}
      {activeSection === 'contoh' && (
        <div className="cd-content-stack">
          <div className="cd-subbab-toolbar">
            <div>
              <h2>4. Contoh Soal Bertingkat &amp; Pembahasan Langkah demi Langkah</h2>
              <p>
                Tersedia minimal 3 contoh soal dengan tingkat kesulitan{' '}
                <strong>Mudah</strong>, <strong>Sedang</strong>, dan{' '}
                <strong>Sulit</strong> beserta langkah penyelesaian rinci.
              </p>
            </div>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() => {
                audioEngine.playClick();
                const all = {};
                (chapter.contohSoal || []).forEach((ex) => {
                  all[ex.id] = true;
                  markExampleStudied(chapter.id, ex.id);
                });
                setOpenSolutions(all);
              }}
            >
              Buka Semua Pembahasan
            </button>
          </div>

          {(chapter.contohSoal || []).map((ex, idx) => {
            const isShown =
              openSolutions[ex.id] !== undefined
                ? openSolutions[ex.id]
                : idx === 0;
            const tierClass =
              ex.tingkat === 'Mudah'
                ? 'diff-easy'
                : ex.tingkat === 'Sedang'
                ? 'diff-medium'
                : 'diff-hard';

            return (
              <section key={ex.id || idx} className="cd-panel example-panel">
                <div className="example-header">
                  <div className="example-title-wrap">
                    <span className="example-num">Contoh Soal {idx + 1}</span>
                    <span className={`diff-badge ${tierClass}`}>
                      Tingkat {ex.tingkat}
                    </span>
                    <h3>{ex.judul}</h3>
                  </div>
                </div>

                <div className="example-question-box">
                  <MathText text={ex.soal} />
                </div>

                <button
                  type="button"
                  className="btn-toggle-solution"
                  onClick={() => toggleExampleSolution(ex.id)}
                >
                  <span>
                    {isShown
                      ? 'Sembunyikan Langkah Pembahasan'
                      : 'Lihat Pembahasan Langkah demi Langkah'}
                  </span>
                  {isShown ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>

                {isShown && (
                  <div className="example-solution-box">
                    <h4>📝 Pembahasan Langkah demi Langkah:</h4>
                    <ol className="solution-steps-list">
                      {(ex.langkahPembahasan || []).map((step, sIdx) => (
                        <li key={sIdx}>
                          <span className="step-circle">{sIdx + 1}</span>
                          <div className="step-body">
                            <MathText text={step} />
                          </div>
                        </li>
                      ))}
                    </ol>
                    <div className="example-final-answer">
                      <strong>✅ Jawaban Akhir: </strong>
                      <MathText text={ex.jawabanAkhir} inline />
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          <div className="cd-next-step-bar">
            <span>
              Siap menguji penguasaanmu pada {questions.length} Soal Latihan
              Pilihan Ganda (A, B, C, D, E)?
            </span>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                audioEngine.playClick();
                setActiveSection('latihan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Mulai Latihan Soal Bab Ini</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: LATIHAN SOAL & PEMBAHASAN ==================== */}
      {activeSection === 'latihan' && (
        <div className="cd-content-stack">
          <section className="cd-panel quiz-intro-banner">
            <div className="qib-left">
              <h2>
                5. Latihan Soal Pilihan Ganda &amp; Pembahasan ({questions.length} Soal A–E)
              </h2>
              <p>
                Pilih jawaban A, B, C, D, atau E. Jawaban dan pembahasan
                ditampilkan segera setelah kamu memeriksa jawaban atau menekan{' '}
                <strong>&ldquo;Selesaikan &amp; Nilai Semua Soal&rdquo;</strong>.
              </p>
            </div>

            <div className="qib-stats">
              <div className="qib-stat-box">
                <span>Terjawab</span>
                <strong>
                  {answeredCount} / {questions.length}
                </strong>
              </div>
              {quizRecord && (
                <div className="qib-stat-box best">
                  <span>Rekor Terbaik</span>
                  <strong>{quizRecord.bestScore}%</strong>
                </div>
              )}
            </div>
          </section>

          {quizSubmitted && (
            <section className="quiz-result-summary">
              <div className="qrs-left">
                <Award size={40} className="qrs-icon" />
                <div>
                  <h3>
                    Hasil Latihan Bab {chapter.chapterNumber}:{' '}
                    {Math.round((currentCorrectCount / questions.length) * 100)}
                    % ({currentCorrectCount} Benar dari {questions.length} Soal)
                  </h3>
                  <p>
                    {currentCorrectCount / questions.length >= 0.7
                      ? 'Luar biasa! Kamu memperoleh XP bonus, Hint Power-Up, dan bab ini otomatis ditandai selesai!'
                      : 'Terus berlatih! Pelajari pembahasan rinci setiap soal di bawah, lalu coba ulangi latihan.'}
                  </p>
                </div>
              </div>
              <div className="qrs-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleResetQuiz}
                >
                  <RotateCcw size={16} />
                  <span>Ulangi Latihan</span>
                </button>
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => navigate(`/play?level=${firstLevel}`)}
                >
                  <Gamepad2 size={16} />
                  <span>Main Level Bab Ini</span>
                </button>
              </div>
            </section>
          )}

          {questions.map((q, qIdx) => {
            const userChoice = selectedAnswers[q.id];
            const isRevealed = Boolean(checkedQuestions[q.id] || quizSubmitted);
            const isCorrect = userChoice === q.kunciIndex;

            return (
              <section
                key={q.id || qIdx}
                className={`cd-panel quiz-question-card ${
                  isRevealed
                    ? isCorrect
                      ? 'card-correct'
                      : 'card-wrong'
                    : ''
                }`}
              >
                <div className="qq-top">
                  <span className="qq-number">Soal {qIdx + 1}</span>
                  <div className="qq-badges">
                    {q.tipe && <span className="qq-type-badge">{q.tipe}</span>}
                    {q.tingkat && (
                      <span
                        className={`diff-badge ${
                          q.tingkat === 'Mudah'
                            ? 'diff-easy'
                            : q.tingkat === 'Sedang'
                            ? 'diff-medium'
                            : 'diff-hard'
                        }`}
                      >
                        {q.tingkat}
                      </span>
                    )}
                  </div>
                </div>

                <div className="qq-prompt">
                  <MathText text={q.pertanyaan} />
                </div>

                <div className="qq-options-list">
                  {(q.pilihan || []).map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isRightAnswer = q.kunciIndex === optIdx;

                    let optClass = 'qq-option-btn';
                    if (isRevealed) {
                      if (isRightAnswer) optClass += ' opt-correct';
                      else if (isSelected && !isRightAnswer)
                        optClass += ' opt-wrong';
                    } else if (isSelected) {
                      optClass += ' opt-selected';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        className={optClass}
                        disabled={isRevealed}
                        onClick={() => handleSelectAnswer(q.id, optIdx)}
                      >
                        <span className="opt-letter">
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="opt-content">
                          <MathText text={opt} inline />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!isRevealed && userChoice !== undefined && (
                  <div className="qq-check-row">
                    <button
                      type="button"
                      className="btn-outline btn-sm"
                      onClick={() => handleCheckSingleQuestion(q)}
                    >
                      Periksa Jawaban &amp; Lihat Pembahasan Soal {qIdx + 1}
                    </button>
                  </div>
                )}

                {isRevealed && (
                  <div
                    className={`qq-explanation-box ${
                      isCorrect ? 'exp-correct' : 'exp-wrong'
                    }`}
                  >
                    <div className="qq-exp-header">
                      <strong>
                        {isCorrect
                          ? `✅ Benar! Kunci Jawaban: ${
                              OPTION_LETTERS[q.kunciIndex]
                            }`
                          : userChoice === undefined
                          ? `⚠️ Belum Dijawab • Kunci Jawaban: ${
                              OPTION_LETTERS[q.kunciIndex]
                            }`
                          : `❌ Kurang Tepat (Jawabanmu: ${
                              OPTION_LETTERS[userChoice]
                            }) • Kunci Jawaban: ${
                              OPTION_LETTERS[q.kunciIndex]
                            }`}
                      </strong>
                    </div>
                    <div className="qq-exp-body">
                      <MathText text={q.pembahasan} />
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          {!quizSubmitted && questions.length > 0 && (
            <div className="quiz-submit-bar">
              <div>
                <strong>
                  Sudah menjawab {answeredCount} dari {questions.length} soal.
                </strong>
                <p>
                  Kumpulkan latihan untuk memperoleh XP, menyimpan skor ke
                  Profil, dan membuka seluruh pembahasan.
                </p>
              </div>
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={handleSubmitFullQuiz}
              >
                <CheckCircle2 size={19} />
                <span>Selesaikan &amp; Nilai Semua Soal</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 5: RANGKUMAN ==================== */}
      {activeSection === 'rangkuman' && (
        <div className="cd-content-stack">
          <section className="cd-panel">
            <div className="cd-panel-header">
              <BookmarkCheck size={22} color="#8B5CF6" />
              <h2>6. Rangkuman Materi &amp; Rumus Penting</h2>
            </div>
            <p className="cd-panel-intro">
              Ringkasan konsep inti dan rumus kunci pada bab{' '}
              <strong>{chapter.title}</strong> untuk review kilat sebelum
              bermain Match-3 atau mengikuti Simulasi TKA:
            </p>

            <div className="summary-cards-grid">
              {(chapter.rangkuman || []).map((item, idx) => (
                <div
                  key={idx}
                  className="summary-point-card"
                  style={{ '--accent-color': '#8B5CF6' }}
                >
                  <h3>
                    {idx + 1}. {item.judul}
                  </h3>
                  <MathText text={item.poin} />
                  {item.rumusKunci && (
                    <FormulaCard
                      formula={item.rumusKunci}
                      accentColor="#8B5CF6"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="cd-finish-banner">
              <div>
                <h3>🎯 Selesai Mempelajari Bab {chapter.chapterNumber}?</h3>
                <p>
                  Tandai bab ini selesai dan mainkan 5 Level Match-3 khusus bab
                  ini (Level {firstLevel}–{endLevel})!
                </p>
              </div>
              <div className="cd-finish-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    audioEngine.playVictory();
                    markAllSubbabsStudied(chapter);
                    toggleChapterCompleted(chapter.id, true);
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>
                    {isChapterDone
                      ? 'Bab Sudah Ditandai Selesai'
                      : 'Tandai Seluruh Bab Selesai'}
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => navigate(`/play?level=${firstLevel}`)}
                >
                  <Gamepad2 size={18} />
                  <span>
                    Mainkan Level {firstLevel}–{endLevel}
                  </span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* PREV / NEXT CHAPTER NAVIGATION FOOTER */}
      <div className="cd-bottom-chapter-nav">
        {prevChapter ? (
          <button
            type="button"
            className="btn-chapter-switch prev"
            onClick={() => navigate(`/learning/${prevChapter.id}`)}
          >
            <ArrowLeft size={18} />
            <div>
              <small>Bab Sebelumnya</small>
              <strong>
                Kelas {prevChapter.grade} • {prevChapter.title}
              </strong>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextChapter && (
          <button
            type="button"
            className="btn-chapter-switch next"
            onClick={() => navigate(`/learning/${nextChapter.id}`)}
          >
            <div>
              <small>Bab Selanjutnya</small>
              <strong>
                Kelas {nextChapter.grade} • {nextChapter.title}
              </strong>
            </div>
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
