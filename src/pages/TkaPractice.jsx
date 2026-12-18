import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  Clock,
  Flag,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Award,
  Sliders,
  Play,
  BookOpen,
  Info,
} from 'lucide-react';
import {
  tkaPackages,
  tkaQuestions,
  TKA_TOPIC_OPTIONS,
  matchQuestionToTopic,
} from '../data/tkaQuestions.js';
import { ALL_CHAPTERS } from '../data/chapters/index.js';
import { MathText } from '../components/MathText.jsx';
import { useProgress } from '../hooks/useProgress.js';
import { audioEngine } from '../utils/audioEngine.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function mapChapterToTkaCategory(ch) {
  const t = ch.title.toLowerCase();
  if (t.includes('persamaan') && !t.includes('kuadrat') && !t.includes('lingkaran')) {
    return 'Persamaan dan Pertidaksamaan';
  }
  if (t.includes('fungsi') || t.includes('relasi')) return 'Fungsi';
  if (t.includes('eksponen') || t.includes('logaritma') || t.includes('keuangan')) {
    return 'Eksponen dan Logaritma';
  }
  if (t.includes('barisan') || t.includes('deret')) return 'Barisan dan Deret';
  if (t.includes('trigonometri')) return 'Trigonometri';
  if (
    t.includes('vektor') ||
    t.includes('transformasi') ||
    t.includes('lingkaran') ||
    t.includes('ruang') ||
    t.includes('dimensi')
  ) {
    return 'Geometri';
  }
  if (t.includes('statistika')) return 'Statistika';
  if (t.includes('peluang')) return 'Peluang';
  if (t.includes('limit') || t.includes('turunan') || t.includes('integral')) {
    return 'Kalkulus';
  }
  return 'Aljabar';
}

function formatDuration(sec) {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(
      2,
      '0'
    )}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function TkaPractice() {
  const navigate = useNavigate();
  const { progress, recordTkaAttempt } = useProgress();

  // mode: 'lobby' | 'exam' | 'result'
  const [mode, setMode] = useState('lobby');

  // Custom Practice Config: Grade (10, 11, 12, ALL), Difficulty, Topic (10 required categories)
  const [customGrade, setCustomGrade] = useState('ALL');
  const [customTopic, setCustomTopic] = useState('ALL');
  const [customDifficulty, setCustomDifficulty] = useState('ALL');
  const [customCount, setCustomCount] = useState(15);
  const [customContextOnly, setCustomContextOnly] = useState(false);

  // Active Exam States
  const [examTitle, setExamTitle] = useState('');
  const [examPackageId, setExamPackageId] = useState('');
  const [examQuestions, setExamQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [totalDurationSec, setTotalDurationSec] = useState(2700);
  const [remainingSec, setRemainingSec] = useState(2700);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Result States
  const [examResult, setExamResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState('ALL');

  const timerRef = useRef(null);

  // Unified rich question bank: 50 dedicated TKA questions + 260 chapter A-E questions normalized with grade, topic & difficulty!
  const unifiedTkaBank = useMemo(() => {
    const chapterDerived = [];
    ALL_CHAPTERS.forEach((ch) => {
      const mappedCat = mapChapterToTkaCategory(ch);
      (ch.latihanSoal || []).forEach((q) => {
        chapterDerived.push({
          id: `ch-${q.id}`,
          paket: 'bank-kurikulum',
          kategori: mappedCat,
          konteks: q.tipe === 'Kontekstual',
          kelas: ch.grade,
          tingkat: q.tingkat || 'Sedang',
          topik: ch.title,
          tipeSoal: q.tipe || 'Pemahaman Konsep',
          pertanyaan: q.pertanyaan,
          pilihan: q.pilihan,
          kunciIndex: q.kunciIndex,
          pembahasan: q.pembahasan,
        });
      });
    });
    return [...tkaQuestions, ...chapterDerived];
  }, []);

  const startExamSession = (pkgId, title, questionsList, durationMinutes) => {
    audioEngine.playClick();
    const durSec = durationMinutes * 60;
    setExamPackageId(pkgId);
    setExamTitle(title);
    setExamQuestions(questionsList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setTotalDurationSec(durSec);
    setRemainingSec(durSec);
    setShowConfirmModal(false);
    setExamResult(null);
    setReviewFilter('ALL');
    setMode('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPackage = (pkg) => {
    const list =
      pkg.filterIds === 'ALL'
        ? [...tkaQuestions].slice(0, pkg.jumlahSoal)
        : tkaQuestions.filter((q) => q.paket === pkg.id).slice(0, pkg.jumlahSoal);
    startExamSession(
      pkg.id,
      pkg.nama,
      list.length > 0 ? list : [...tkaQuestions].slice(0, pkg.jumlahSoal),
      pkg.durasiMenit
    );
  };

  const handleStartCustomExam = () => {
    let pool = [...unifiedTkaBank];

    if (customGrade !== 'ALL') {
      pool = pool.filter((q) => Number(q.kelas) === Number(customGrade));
    }
    if (customTopic !== 'ALL') {
      pool = pool.filter((q) => matchQuestionToTopic(q, customTopic));
    }
    if (customDifficulty !== 'ALL') {
      pool = pool.filter((q) => q.tingkat === customDifficulty);
    }
    if (customContextOnly) {
      pool = pool.filter((q) => Boolean(q.konteks));
    }

    // Fallback gracefully if a very narrow combination had 0 exact matches
    if (pool.length === 0) {
      pool = unifiedTkaBank.filter((q) =>
        customGrade === 'ALL' ? true : Number(q.kelas) === Number(customGrade)
      );
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(customCount, shuffled.length));
    const minutes = Math.max(12, Math.round(selected.length * 2.2));
    const gradeLbl = customGrade === 'ALL' ? 'Kelas 10–12' : `Kelas ${customGrade}`;
    const topicLbl =
      TKA_TOPIC_OPTIONS.find((t) => t.id === customTopic)?.label || 'Campuran';

    startExamSession(
      'custom',
      `Simulasi TKA (${gradeLbl} • ${topicLbl} • ${selected.length} Soal)`,
      selected,
      minutes
    );
  };

  const finalizeExam = (usedSecondsOverride = null) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    let correct = 0;
    let wrong = 0;
    let empty = 0;
    const catMap = {};

    examQuestions.forEach((q) => {
      const cat = q.kategori || 'Aljabar';
      if (!catMap[cat]) {
        catMap[cat] = { total: 0, correct: 0 };
      }
      catMap[cat].total += 1;

      const userAns = answers[q.id];
      if (userAns === undefined) {
        empty += 1;
      } else if (userAns === q.kunciIndex) {
        correct += 1;
        catMap[cat].correct += 1;
      } else {
        wrong += 1;
      }
    });

    const total = examQuestions.length || 1;
    const score100 = Math.round((correct / total) * 100);
    const score1000 = Math.round(200 + (correct / total) * 800);
    const durationSec =
      usedSecondsOverride !== null
        ? usedSecondsOverride
        : Math.max(1, totalDurationSec - remainingSec);

    const resultPayload = {
      packageId: examPackageId,
      packageName: examTitle,
      score100,
      score1000,
      correct,
      wrong,
      empty,
      total,
      durationSec,
      categoryStats: catMap,
    };

    audioEngine.playVictory();
    recordTkaAttempt(resultPayload);
    setExamResult(resultPayload);
    setShowConfirmModal(false);
    setMode('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (mode !== 'exam') return undefined;
    timerRef.current = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [mode]);

  useEffect(() => {
    if (mode === 'exam' && remainingSec === 0) {
      finalizeExam(totalDurationSec);
    }
  }, [remainingSec, mode]);

  // ==================== VIEW 1: TKA LOBBY ====================
  if (mode === 'lobby') {
    return (
      <div className="ac-page tka-lobby-page">
        <section className="tka-hero">
          <div className="hero-pill-tagline">
            <ClipboardCheck size={16} />
            <span>TKA PRACTICE — SIMULASI LATIHAN TES KEMAMPUAN AKADEMIK</span>
          </div>
          <h1>Simulasi Ujian Matematika TKA SMA/SMK</h1>
          <p>
            Berlatih menghadapi Tes Kemampuan Akademik (TKA) dengan sistem CBT
            real-time: pilih Kelas (10, 11, 12), tingkat kesulitan, dan 10 topik
            matematika mulai dari Aljabar, Fungsi, Eksponen, Trigonometri,
            Geometri, Statistika, Peluang, hingga Kalkulus!
          </p>

          <div className="tka-disclaimer-banner">
            <Info size={18} />
            <span>
              <strong>Catatan Transparansi:</strong> Seluruh soal pada fitur TKA
              Practice merupakan <strong>soal latihan orisinal</strong> yang
              dirancang mandiri mencakup pemahaman konsep, perhitungan,
              penalaran matematika, numerasi, dan soal kontekstual (bukan soal
              resmi berhak cipta).
            </span>
          </div>

          <div className="tka-domain-chips">
            {TKA_TOPIC_OPTIONS.filter((t) => t.id !== 'ALL').map((topic) => (
              <button
                key={topic.id}
                type="button"
                className="tka-domain-chip clickable"
                onClick={() => {
                  setCustomTopic(topic.id);
                  const el = document.getElementById('tka-custom-builder');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                📌 {topic.label}
              </button>
            ))}
          </div>
        </section>

        {/* CUSTOM SIMULATION BUILDER (GRADE 10/11/12 + DIFFICULTY + 10 TOPICS) */}
        <section id="tka-custom-builder" className="section-block tka-custom-box">
          <div className="tcb-header">
            <Sliders size={22} color="#8B5CF6" />
            <div>
              <h2>Konfigurasi Simulasi Latihan TKA (Kelas, Kesulitan &amp; Topik)</h2>
              <p>
                Tersedia total <strong>{unifiedTkaBank.length} soal latihan A–E</strong>{' '}
                siap uji! Sesuaikan kelas, tingkat kesulitan, dan topik yang
                ingin kamu latih.
              </p>
            </div>
          </div>

          <div className="tcb-controls">
            <label className="tcb-field">
              <span>1. Pilih Kelas</span>
              <select
                value={customGrade}
                onChange={(e) => setCustomGrade(e.target.value)}
              >
                <option value="ALL">Semua Kelas (Kelas 10, 11 &amp; 12)</option>
                <option value="10">Kelas 10 — Foundation</option>
                <option value="11">Kelas 11 — Intermediate</option>
                <option value="12">Kelas 12 — Advanced</option>
              </select>
            </label>

            <label className="tcb-field">
              <span>2. Pilih Topik Matematika</span>
              <select
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
              >
                {TKA_TOPIC_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="tcb-field">
              <span>3. Tingkat Kesulitan</span>
              <select
                value={customDifficulty}
                onChange={(e) => setCustomDifficulty(e.target.value)}
              >
                <option value="ALL">Semua Tingkat (Mudah–Sulit)</option>
                <option value="Mudah">Mudah (Pemahaman &amp; Perhitungan)</option>
                <option value="Sedang">Sedang (Aplikasi &amp; Numerasi)</option>
                <option value="Sulit">Sulit (Penalaran HOTS)</option>
              </select>
            </label>

            <label className="tcb-field">
              <span>4. Jumlah Soal Simulasi</span>
              <select
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value))}
              >
                <option value={5}>5 Soal Latihan Cepat</option>
                <option value={10}>10 Soal Standar</option>
                <option value={15}>15 Soal</option>
                <option value={20}>20 Soal Simulasi</option>
                <option value={30}>30 Soal Komprehensif</option>
                <option value={40}>40 Soal Tryout Penuh</option>
              </select>
            </label>

            <label className="tcb-checkbox">
              <input
                type="checkbox"
                checked={customContextOnly}
                onChange={(e) => setCustomContextOnly(e.target.checked)}
              />
              <span>Fokus Soal Kontekstual &amp; Numerasi Sehari-hari</span>
            </label>
          </div>

          <button
            type="button"
            className="btn-primary btn-lg"
            onClick={handleStartCustomExam}
          >
            <Play size={18} />
            <span>Mulai Simulasi Ujian TKA</span>
          </button>
        </section>

        {/* READY-TO-PLAY TRYOUT PACKAGES */}
        <section className="section-block">
          <h2 className="section-title">Paket Tryout Simulasi TKA Siap Pakai</h2>
          <div className="tka-packages-grid">
            {tkaPackages.map((pkg) => (
              <div key={pkg.id} className="tka-pkg-card">
                <div className="tpk-top">
                  <span className="tpk-tag">PAKET SIMULASI CBT</span>
                  <span className="tpk-time">
                    <Clock size={15} /> {pkg.durasiMenit} Menit
                  </span>
                </div>
                <h3>{pkg.nama}</h3>
                <p>{pkg.deskripsi}</p>

                <div className="tpk-meta">
                  <span>📝 {pkg.jumlahSoal} Soal PG (A–E)</span>
                  <span>🎯 Kelas 10, 11 &amp; 12</span>
                </div>

                <button
                  type="button"
                  className="btn-accent btn-block"
                  onClick={() => handleStartPackage(pkg)}
                >
                  <Play size={17} />
                  <span>Mulai Paket Ini</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* RECENT TKA ATTEMPTS */}
        {progress.tkaHistory.length > 0 && (
          <section className="section-block">
            <h2 className="section-title">Riwayat Simulasi TKA Terakhir</h2>
            <div className="tka-history-list">
              {progress.tkaHistory.slice(0, 5).map((item) => (
                <div key={item.id} className="tka-history-row">
                  <div>
                    <strong>{item.packageName}</strong>
                    <span>
                      {new Date(item.completedAt).toLocaleString('id-ID')} •
                      Durasi {formatDuration(item.durationSec)}
                    </span>
                  </div>
                  <div className="thr-scores">
                    <span className="thr-badge">
                      Benar {item.correct} • Salah {item.wrong ?? item.total - item.correct} ({item.score100}%)
                    </span>
                    <strong className="thr-score1000">
                      Nilai TKA: {item.score1000}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ==================== VIEW 2: ACTIVE CBT EXAM SIMULATOR ====================
  if (mode === 'exam') {
    const currentQ = examQuestions[currentIdx];
    const answeredTotal = Object.keys(answers).length;
    const flaggedTotal = Object.values(flagged).filter(Boolean).length;
    const unansweredTotal = examQuestions.length - answeredTotal;
    const isUrgent = remainingSec <= 300;

    return (
      <div className="ac-page tka-exam-page">
        {/* STICKY CBT HEADER */}
        <div className="cbt-topbar">
          <div className="cbt-title-col">
            <span className="cbt-tag">SIMULASI UJIAN TKA BERLANGSUNG</span>
            <h2>{examTitle}</h2>
          </div>

          <div className={`cbt-timer-box ${isUrgent ? 'urgent' : ''}`}>
            <Clock size={20} />
            <span>{formatDuration(remainingSec)}</span>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => setShowConfirmModal(true)}
          >
            <CheckCircle2 size={17} />
            <span>Selesai</span>
          </button>
        </div>

        <div className="cbt-layout">
          {/* QUESTION WORKSPACE */}
          <div className="cbt-question-panel">
            <div className="cbt-q-header">
              <div className="cbt-q-num">
                SOAL NOMOR {currentIdx + 1} DARI {examQuestions.length}
              </div>
              <div className="cbt-q-badges">
                <span className="qq-type-badge">{currentQ.kategori}</span>
                {currentQ.konteks && (
                  <span className="enrichment-badge">🌍 Kontekstual</span>
                )}
                <span
                  className={`diff-badge ${
                    currentQ.tingkat === 'Mudah'
                      ? 'diff-easy'
                      : currentQ.tingkat === 'Sedang'
                      ? 'diff-medium'
                      : 'diff-hard'
                  }`}
                >
                  {currentQ.tingkat}
                </span>
                <span className="cd-bab-pill">Kelas {currentQ.kelas}</span>
              </div>
            </div>

            {currentQ.topik && (
              <div className="cbt-topic-line">Topik: {currentQ.topik}</div>
            )}

            <div className="cbt-q-body">
              <MathText text={currentQ.pertanyaan} />
            </div>

            <div className="qq-options-list">
              {(currentQ.pilihan || []).map((opt, idx) => {
                const isSelected = answers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`qq-option-btn ${
                      isSelected ? 'opt-selected' : ''
                    }`}
                    onClick={() => {
                      audioEngine.playSelect();
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
                    }}
                  >
                    <span className="opt-letter">{OPTION_LETTERS[idx]}</span>
                    <span className="opt-content">
                      <MathText text={opt} inline />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* BOTTOM QUESTION CONTROLS */}
            <div className="cbt-q-controls">
              <button
                type="button"
                className="btn-outline"
                disabled={currentIdx === 0}
                onClick={() => {
                  audioEngine.playClick();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
              >
                <ArrowLeft size={17} />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                className={`btn-flag ${flagged[currentQ.id] ? 'flagged' : ''}`}
                onClick={() => {
                  audioEngine.playClick();
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQ.id]: !prev[currentQ.id],
                  }));
                }}
              >
                <Flag size={16} />
                <span>
                  {flagged[currentQ.id]
                    ? 'Ditandai Ragu-ragu'
                    : 'Penanda Soal'}
                </span>
              </button>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    audioEngine.playClick();
                    setCurrentIdx((i) =>
                      Math.min(examQuestions.length - 1, i + 1)
                    );
                  }}
                >
                  <span>Selanjutnya</span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => setShowConfirmModal(true)}
                >
                  <CheckCircle2 size={17} />
                  <span>Selesai &amp; Nilai</span>
                </button>
              )}
            </div>
          </div>

          {/* QUESTION NUMBER NAVIGATOR SIDEBAR */}
          <aside className="cbt-nav-sidebar">
            <h3>Navigasi Nomor Soal</h3>
            <div className="cbt-nav-summary">
              <span className="cns-item done">
                Terjawab: <strong>{answeredTotal}</strong>
              </span>
              <span className="cns-item flag">
                Ditandai: <strong>{flaggedTotal}</strong>
              </span>
              <span className="cns-item empty">
                Kosong: <strong>{unansweredTotal}</strong>
              </span>
            </div>

            <div className="cbt-number-grid">
              {examQuestions.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const isAns = answers[q.id] !== undefined;
                const isFlg = Boolean(flagged[q.id]);

                let btnCls = 'cbt-num-btn';
                if (isCurrent) btnCls += ' current';
                if (isFlg) btnCls += ' flagged';
                else if (isAns) btnCls += ' answered';

                return (
                  <button
                    key={q.id}
                    type="button"
                    className={btnCls}
                    onClick={() => {
                      audioEngine.playClick();
                      setCurrentIdx(idx);
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="cbt-legend">
              <div>
                <span className="lg-dot answered" /> Sudah Dijawab
              </div>
              <div>
                <span className="lg-dot flagged" /> Ditandai Ragu-ragu
              </div>
              <div>
                <span className="lg-dot" /> Belum Dijawab
              </div>
            </div>
          </aside>
        </div>

        {/* SUBMIT CONFIRMATION MODAL */}
        {showConfirmModal && (
          <div className="ac-modal-overlay">
            <div className="ac-modal-card">
              <h3>Konfirmasi Selesai Simulasi TKA</h3>
              <p className="acm-sub">
                Periksa kembali ringkasan pengerjaanmu sebelum mengakhiri ujian.
              </p>

              <div className="acm-score-breakdown">
                <div>
                  <span>Sudah Dijawab</span>
                  <strong>
                    {answeredTotal} / {examQuestions.length}
                  </strong>
                </div>
                <div>
                  <span>Penanda Soal</span>
                  <strong>{flaggedTotal}</strong>
                </div>
                <div>
                  <span>Belum Dijawab</span>
                  <strong>{unansweredTotal}</strong>
                </div>
              </div>

              {unansweredTotal > 0 && (
                <div className="cbt-warn-box">
                  <AlertTriangle size={18} />
                  <span>
                    Masih terdapat <strong>{unansweredTotal} soal</strong> belum
                    dijawab. Tidak ada penalti untuk jawaban salah!
                  </span>
                </div>
              )}

              <div className="acm-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowConfirmModal(false)}
                >
                  Kembali ke Soal
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => finalizeExam()}
                >
                  Ya, Selesai &amp; Lihat Nilai
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== VIEW 3: EXAM RESULT & COMPLETE REVIEW ====================
  const filteredReviewQuestions = examQuestions.filter((q) => {
    if (reviewFilter === 'WRONG') return answers[q.id] !== q.kunciIndex;
    if (reviewFilter === 'FLAGGED') return Boolean(flagged[q.id]);
    return true;
  });

  return (
    <div className="ac-page tka-result-page">
      <section className="tka-result-hero">
        <div className="trh-main">
          <Award size={48} className="text-amber" />
          <div>
            <span className="section-tag">HASIL UJIAN SIMULASI TKA</span>
            <h1>{examTitle}</h1>
            <p>
              Durasi pengerjaan: {formatDuration(examResult?.durationSec || 0)}{' '}
              • Kamu mendapatkan bonus XP dan +1 Score Booster Power-Up!
            </p>
          </div>
        </div>

        <div className="trh-score-cards">
          <div className="trh-card highlight">
            <span>Nilai Akhir (Skala TKA)</span>
            <strong>{examResult?.score1000}</strong>
            <small>Skala 200 – 1000</small>
          </div>
          <div className="trh-card">
            <span>Nilai Akhir (0–100)</span>
            <strong>{examResult?.score100}</strong>
            <small>Akurasi {examResult?.score100}%</small>
          </div>
          <div className="trh-card">
            <span>Jumlah Benar &amp; Salah</span>
            <strong>
              {examResult?.correct} Benar / {examResult?.wrong} Salah
            </strong>
            <small>{examResult?.empty} Kosong dari {examResult?.total} Soal</small>
          </div>
        </div>

        {/* CATEGORY PERFORMANCE BREAKDOWN */}
        <div className="trh-domain-grid">
          {Object.entries(examResult?.categoryStats || {}).map(
            ([cat, stat]) => {
              const pct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div key={cat} className="trh-domain-item">
                  <div className="tdi-top">
                    <strong>{cat}</strong>
                    <span>
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        background:
                          pct >= 75
                            ? '#10B981'
                            : pct >= 50
                            ? '#F59E0B'
                            : '#EF4444',
                      }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>

        <div className="trh-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => setMode('lobby')}
          >
            <RotateCcw size={17} />
            <span>Simulasi Lagi</span>
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate('/learning')}
          >
            <BookOpen size={17} />
            <span>Pelajari Materi di Learning Center</span>
          </button>
        </div>
      </section>

      {/* STEP-BY-STEP QUESTION REVIEW */}
      <section className="section-block">
        <div className="cd-subbab-toolbar">
          <h2>Pembahasan Lengkap Setiap Soal</h2>
          <div className="lc-grade-pills">
            <button
              type="button"
              className={`pill-tab ${reviewFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setReviewFilter('ALL')}
            >
              Semua ({examQuestions.length})
            </button>
            <button
              type="button"
              className={`pill-tab ${reviewFilter === 'WRONG' ? 'active' : ''}`}
              onClick={() => setReviewFilter('WRONG')}
            >
              Salah / Kosong (
              {(examResult?.wrong || 0) + (examResult?.empty || 0)})
            </button>
            <button
              type="button"
              className={`pill-tab ${
                reviewFilter === 'FLAGGED' ? 'active' : ''
              }`}
              onClick={() => setReviewFilter('FLAGGED')}
            >
              Penanda Soal
            </button>
          </div>
        </div>

        <div className="cd-content-stack">
          {filteredReviewQuestions.map((q) => {
            const origIndex = examQuestions.findIndex(
              (item) => item.id === q.id
            );
            const userAns = answers[q.id];
            const isCorrect = userAns === q.kunciIndex;

            return (
              <div
                key={q.id}
                className={`cd-panel quiz-question-card ${
                  isCorrect ? 'card-correct' : 'card-wrong'
                }`}
              >
                <div className="qq-top">
                  <span className="qq-number">Nomor {origIndex + 1}</span>
                  <div className="qq-badges">
                    <span className="qq-type-badge">{q.kategori}</span>
                    <span className="cd-bab-pill">Kelas {q.kelas}</span>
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
                  </div>
                </div>

                <div className="qq-prompt">
                  <MathText text={q.pertanyaan} />
                </div>

                <div className="qq-options-list">
                  {(q.pilihan || []).map((opt, optIdx) => {
                    const isRight = q.kunciIndex === optIdx;
                    const isUser = userAns === optIdx;
                    let cls = 'qq-option-btn';
                    if (isRight) cls += ' opt-correct';
                    else if (isUser && !isRight) cls += ' opt-wrong';

                    return (
                      <div key={optIdx} className={cls}>
                        <span className="opt-letter">
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="opt-content">
                          <MathText text={opt} inline />
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div
                  className={`qq-explanation-box ${
                    isCorrect ? 'exp-correct' : 'exp-wrong'
                  }`}
                >
                  <div className="qq-exp-header">
                    <strong>
                      {isCorrect
                        ? `✅ Jawaban Benar (${OPTION_LETTERS[q.kunciIndex]})`
                        : userAns === undefined
                        ? `⚠️ Tidak Dijawab • Kunci Jawaban: ${
                            OPTION_LETTERS[q.kunciIndex]
                          }`
                        : `❌ Jawabanmu: ${
                            OPTION_LETTERS[userAns]
                          } • Kunci Jawaban: ${OPTION_LETTERS[q.kunciIndex]}`}
                    </strong>
                  </div>
                  <div className="qq-exp-body">
                    <MathText text={q.pembahasan} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
