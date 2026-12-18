import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Zap,
  Trophy,
  Star,
  Target,
  BookOpen,
  Gamepad2,
  Volume2,
  VolumeX,
  Music,
  Trash2,
  CheckCircle2,
  Edit3,
  Save,
  Award,
  Clock,
} from 'lucide-react';
import { AVATAR_CATALOG } from '../data/leaderboardData.js';
import { GRADE_CATEGORIES } from '../data/chapters/index.js';
import { useProgress } from '../hooks/useProgress.js';
import { audioEngine } from '../utils/audioEngine.js';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    progress,
    summaryStats,
    achievementsList,
    updateProfile,
    toggleSound,
    toggleMusic,
    resetAllProgress,
    getGradeProgress,
    getChapterProgress,
  } = useProgress();

  const [nameInput, setNameInput] = useState(progress.username);
  const [schoolInput, setSchoolInput] = useState(
    progress.schoolLabel || 'Siswa SMA/SMK Indonesia'
  );
  const [selectedAvatar, setSelectedAvatar] = useState(progress.avatarId);
  const [savedToast, setSavedToast] = useState(false);
  const [confirmResetModal, setConfirmResetModal] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      username: nameInput,
      schoolLabel: schoolInput,
      avatarId: selectedAvatar,
    });
    audioEngine.playCorrect();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2400);
  };

  const xpInCurrentLevel = (progress.xp || 0) % 250;
  const xpProgressPct = Math.round((xpInCurrentLevel / 250) * 100);

  return (
    <div className="ac-page profile-page">
      {/* PROFILE HERO CARD */}
      <section className="profile-hero-card">
        <div className="phc-main">
          <div
            className="phc-avatar-big"
            style={{ background: summaryStats.currentAvatar.bg }}
          >
            <span>{summaryStats.currentAvatar.emoji}</span>
          </div>

          <div className="phc-identity">
            <div className="phc-badges">
              <span className="cd-grade-pill">
                LEVEL AKUN {summaryStats.playerRankLevel}
              </span>
              <span className="enrichment-badge">
                {summaryStats.currentAvatar.label}
              </span>
            </div>
            <h1>{progress.username}</h1>
            <p className="phc-school">{progress.schoolLabel}</p>

            <div className="phc-xp-bar-wrap">
              <div className="phc-xp-labels">
                <span>
                  <Zap size={14} /> Total XP:{' '}
                  <strong>{progress.xp.toLocaleString('id-ID')} XP</strong>
                </span>
                <span>{250 - xpInCurrentLevel} XP menuju Level {summaryStats.playerRankLevel + 1}</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${xpProgressPct}%`,
                    background: 'linear-gradient(90deg, #8B5CF6, #EC4899)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 6 CORE PROFILE STATS */}
        <div className="profile-stats-grid">
          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#DDD6FE', color: '#6D28D9' }}>
              <Zap size={20} />
            </div>
            <div>
              <span className="pm-label">Total XP</span>
              <strong className="pm-value">
                {progress.xp.toLocaleString('id-ID')}
              </strong>
              <small>Level Akun {summaryStats.playerRankLevel}</small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#FDE68A', color: '#B45309' }}>
              <Trophy size={20} />
            </div>
            <div>
              <span className="pm-label">Total Skor</span>
              <strong className="pm-value">
                {progress.totalGameScore.toLocaleString('id-ID')}
              </strong>
              <small>Rekor Level: {progress.bestLevelScore.toLocaleString('id-ID')}</small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#F9A8D4', color: '#BE185D' }}>
              <Gamepad2 size={20} />
            </div>
            <div>
              <span className="pm-label">Level Tertinggi</span>
              <strong className="pm-value">
                {summaryStats.highestLevel > 0
                  ? `Level ${summaryStats.highestLevel}`
                  : 'Level 1'}
              </strong>
              <small>
                {summaryStats.completedLevelsCount}/{summaryStats.totalLevelsCount} level lulus
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#FDE68A', color: '#D97706' }}>
              <Star size={20} />
            </div>
            <div>
              <span className="pm-label">Jumlah Bintang</span>
              <strong className="pm-value">{summaryStats.totalStars} ⭐</strong>
              <small>Dari maks. {summaryStats.maxPossibleStars} ⭐</small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#86EFAC', color: '#047857' }}>
              <BookOpen size={20} />
            </div>
            <div>
              <span className="pm-label">Materi Diselesaikan</span>
              <strong className="pm-value">
                {summaryStats.completedChaptersCount} / {summaryStats.totalChaptersCount} Bab
              </strong>
              <small>
                {summaryStats.totalStudiedSubbabsCount}/{summaryStats.totalAllSubbabsCount} submateri ({summaryStats.overallMaterialPercentage}%)
              </small>
            </div>
          </div>

          <div className="pm-card">
            <div className="pm-icon" style={{ background: '#7DD3FC', color: '#0369A1' }}>
              <Target size={20} />
            </div>
            <div>
              <span className="pm-label">Akurasi Latihan</span>
              <strong className="pm-value">{summaryStats.accuracy}%</strong>
              <small>
                {progress.totalExercisesCorrect}/{progress.totalExercisesAnswered} soal benar
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* SETTINGS & CUSTOMIZATION PANEL */}
      <div className="profile-two-col">
        <section className="cd-panel">
          <div className="cd-panel-header">
            <Edit3 size={20} color="#8B5CF6" />
            <h2>Pengaturan Profil &amp; Avatar</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="profile-form">
            <label className="pf-field">
              <span>Nama Pengguna</span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Masukkan nama panggilanmu..."
                maxLength={32}
                required
              />
            </label>

            <label className="pf-field">
              <span>Sekolah / Kelas</span>
              <input
                type="text"
                value={schoolInput}
                onChange={(e) => setSchoolInput(e.target.value)}
                placeholder="Contoh: Kelas 12 SMAN 1..."
                maxLength={48}
              />
            </label>

            <div className="pf-field">
              <span>Pilih Karakter Avatar</span>
              <div className="avatar-picker-grid">
                {AVATAR_CATALOG.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    className={`avatar-option-btn ${
                      selectedAvatar === av.id ? 'selected' : ''
                    }`}
                    onClick={() => {
                      audioEngine.playClick();
                      setSelectedAvatar(av.id);
                    }}
                  >
                    <span
                      className="av-opt-circle"
                      style={{ background: av.bg }}
                    >
                      {av.emoji}
                    </span>
                    <small>{av.label}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="pf-submit-row">
              <button type="submit" className="btn-primary">
                <Save size={17} />
                <span>Simpan Perubahan Profil</span>
              </button>
              {savedToast && (
                <span className="pf-saved-badge">
                  <CheckCircle2 size={16} /> Profil berhasil disimpan!
                </span>
              )}
            </div>
          </form>
        </section>

        {/* AUDIO, POWER-UPS & RESET SETTINGS */}
        <section className="cd-panel">
          <div className="cd-panel-header">
            <User size={20} color="#8B5CF6" />
            <h2>Pengaturan Audio, Power-Up &amp; Data</h2>
          </div>

          <div className="settings-list">
            <div className="setting-item">
              <div>
                <strong>Efek Suara Permainan (SFX)</strong>
                <p>Suara match tile, combo, jawaban benar/salah &amp; kemenangan</p>
              </div>
              <button
                type="button"
                className={`toggle-pill-btn ${progress.soundEnabled ? 'active' : ''}`}
                onClick={toggleSound}
              >
                {progress.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                <span>{progress.soundEnabled ? 'Aktif (ON)' : 'Mati (OFF)'}</span>
              </button>
            </div>

            <div className="setting-item">
              <div>
                <strong>Musik Latar Belajar &amp; Puzzle</strong>
                <p>Melodi instrumental lembut selama bermain</p>
              </div>
              <button
                type="button"
                className={`toggle-pill-btn ${progress.musicEnabled ? 'active' : ''}`}
                onClick={toggleMusic}
              >
                <Music size={16} />
                <span>{progress.musicEnabled ? 'Aktif (ON)' : 'Mati (OFF)'}</span>
              </button>
            </div>

            <div className="powerup-inventory-box">
              <h4>🎒 Inventori Power-Up Kamu</h4>
              <div className="pu-inv-grid">
                <div>💡 Hint: <strong>{progress.powerUps?.hint ?? 0}</strong></div>
                <div>🔀 Shuffle: <strong>{progress.powerUps?.shuffle ?? 0}</strong></div>
                <div>➕ Extra Moves: <strong>{progress.powerUps?.extraMoves ?? 0}</strong></div>
                <div>🚀 Score Booster: <strong>{progress.powerUps?.scoreBooster ?? 0}</strong></div>
              </div>
            </div>

            <div className="setting-item danger-zone">
              <div>
                <strong>Reset Seluruh Progres</strong>
                <p>Menghapus skor, bintang, riwayat TKA &amp; progres belajar</p>
              </div>
              <button
                type="button"
                className="btn-danger-sm"
                onClick={() => setConfirmResetModal(true)}
              >
                <Trash2 size={15} />
                <span>Reset Progres</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ACHIEVEMENTS SECTION */}
      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="section-tag">PENCAPAIAN &amp; BADGE</span>
            <h2 className="section-title">
              🏅 Koleksi Achievement ({summaryStats.unlockedAchievementsCount}/
              {summaryStats.totalAchievementsCount} Terbuka)
            </h2>
          </div>
        </div>

        <div className="achievements-grid">
          {achievementsList.map((ach) => (
            <div
              key={ach.id}
              className={`achievement-card ${
                ach.unlocked ? 'unlocked' : 'locked'
              }`}
            >
              <span className="ach-icon">{ach.icon}</span>
              <div>
                <strong>
                  {ach.title} {ach.unlocked && '✅'}
                </strong>
                <p>{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GAME & TKA HISTORY */}
      <div className="profile-two-col">
        <section className="cd-panel">
          <div className="cd-panel-header">
            <Gamepad2 size={20} color="#8B5CF6" />
            <h2>Riwayat Permainan Match-3</h2>
          </div>
          {(!progress.gameHistory || progress.gameHistory.length === 0) ? (
            <p className="pct-muted">
              Belum ada riwayat level yang dimainkan. Yuk mulai bermain di menu{' '}
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => navigate('/play')}
              >
                Play Game
              </button>
              !
            </p>
          ) : (
            <div className="history-mini-stack">
              {progress.gameHistory.slice(0, 6).map((gh) => (
                <div key={gh.id} className="history-mini-item">
                  <div>
                    <strong>{gh.levelTitle}</strong>
                    <small>
                      <Clock size={12} />{' '}
                      {new Date(gh.playedAt).toLocaleString('id-ID')}
                    </small>
                  </div>
                  <div className="hmi-right">
                    <span>{gh.score.toLocaleString('id-ID')} pts</span>
                    <strong>{gh.won ? `${'⭐'.repeat(gh.stars)}` : 'Belum Lulus'}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="cd-panel">
          <div className="cd-panel-header">
            <Award size={20} color="#8B5CF6" />
            <h2>Riwayat Simulasi TKA Practice</h2>
          </div>
          {progress.tkaHistory.length === 0 ? (
            <p className="pct-muted">
              Belum ada simulasi TKA yang diselesaikan. Yuk uji kesiapanmu di{' '}
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => navigate('/tka-practice')}
              >
                TKA Practice
              </button>
              !
            </p>
          ) : (
            <div className="history-mini-stack">
              {progress.tkaHistory.slice(0, 6).map((th) => (
                <div key={th.id} className="history-mini-item">
                  <div>
                    <strong>{th.packageName}</strong>
                    <small>
                      Benar {th.correct}/{th.total} ({th.score100}%)
                    </small>
                  </div>
                  <div className="hmi-right">
                    <strong className="thr-score1000">Skor {th.score1000}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* CURRICULUM MASTERY BY GRADE */}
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
                          {(ch.subbab || []).length} Submateri • Level{' '}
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
                            background: isDone ? '#10B981' : '#8B5CF6',
                          }}
                        />
                      </div>
                      <span>{pct}%</span>
                    </div>

                    <div className="pct-quiz-col">
                      {qz ? (
                        <span className="thr-badge">
                          Latihan: {qz.bestScore}% ({qz.attempts}x)
                        </span>
                      ) : (
                        <span className="pct-muted">Latihan belum dikerjakan</span>
                      )}
                    </div>

                    <div className="pct-actions-col">
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => navigate(`/learning/${ch.id}`)}
                      >
                        <BookOpen size={14} />
                        <span>Materi</span>
                      </button>
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => navigate(`/play?level=${firstLv}`)}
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

      {/* RESET CONFIRMATION MODAL */}
      {confirmResetModal && (
        <div className="ac-modal-overlay">
          <div className="ac-modal-card">
            <h3>⚠️ Konfirmasi Reset Seluruh Progres</h3>
            <p className="acm-sub">
              Apakah kamu yakin ingin mengatur ulang seluruh progres belajar,
              skor permainan, bintang, XP, dan riwayat simulasi TKA? Tindakan
              ini tidak dapat dibatalkan.
            </p>
            <div className="acm-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setConfirmResetModal(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn-danger-solid"
                onClick={() => {
                  resetAllProgress();
                  setNameInput('Pejuang TKA');
                  setSchoolInput('Siswa SMA/SMK Indonesia');
                  setSelectedAvatar('algi-crown');
                  setConfirmResetModal(false);
                }}
              >
                Ya, Hapus &amp; Reset Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
