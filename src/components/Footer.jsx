import React from 'react';
import { Link } from 'react-router-dom';
import { ALL_CHAPTERS } from '../data/chapters/index.js';
import { ALL_LEVELS } from '../data/levels.js';
import { tkaQuestions } from '../data/tkaQuestions.js';

export default function Footer() {
  const totalExercises =
    ALL_CHAPTERS.reduce((sum, ch) => sum + (ch.latihanSoal?.length || 0), 0) +
    tkaQuestions.length;

  return (
    <footer className="ac-footer">
      <div className="ac-footer-grid">
        <div className="ac-footer-brand">
          <div className="ac-footer-logo-row">
            <span className="ac-logo-gem-sm">x²</span>
            <strong>ALGEBRA CRUSH</strong>
          </div>
          <p className="ac-footer-tagline">
            &ldquo;Match, Solve, and Master Algebra!&rdquo;
          </p>
          <p className="ac-footer-desc">
            Platform pembelajaran matematika interaktif dan Game-Based Learning
            untuk siswa SMA/SMK Kelas 10, 11, dan 12 dalam mempersiapkan diri
            menghadapi Tes Kemampuan Akademik (TKA).
          </p>
        </div>

        <div className="ac-footer-col">
          <h4>Navigasi Platform</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/learning">Learning Center (Kelas 10–12)</Link></li>
            <li><Link to="/play">Play Game (Match-3 Puzzle)</Link></li>
            <li><Link to="/tka-practice">TKA Practice Simulator</Link></li>
            <li><Link to="/leaderboard">Leaderboard</Link></li>
            <li><Link to="/profile">Profile &amp; Achievements</Link></li>
          </ul>
        </div>

        <div className="ac-footer-col">
          <h4>Cakupan Konten</h4>
          <ul>
            <li>📚 {ALL_CHAPTERS.length} Bab Matematika Lengkap</li>
            <li>🎮 {ALL_LEVELS.length} Level Match-3 (3 World)</li>
            <li>✍️ {totalExercises}+ Soal Latihan &amp; Pembahasan</li>
            <li>💾 Penyimpanan Progres Otomatis (LocalStorage)</li>
          </ul>
          <p className="ac-footer-note">
            Catatan Kurikulum: Materi mencakup pembelajaran inti &amp; pengayaan
            matematika SMA/SMK. Seluruh soal TKA Practice merupakan soal latihan
            orisinal untuk kesiapan akademik.
          </p>
        </div>
      </div>

      <div className="ac-footer-bottom">
        <span>© {new Date().getFullYear()} ALGEBRA CRUSH — Educational Mathematics Game for TKA Preparation</span>
      </div>
    </footer>
  );
}
