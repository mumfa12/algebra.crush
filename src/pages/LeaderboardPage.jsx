import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Trophy,
  Star,
  Award,
  Crown,
  Gamepad2,
  Info,
  Zap,
  User,
} from 'lucide-react';
import { DEMO_LEADERBOARD_PLAYERS } from '../data/leaderboardData.js';
import { useProgress } from '../hooks/useProgress.js';
import MascotAlgi from '../assets/MascotAlgi.jsx';

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const { progress, summaryStats } = useProgress();
  const [sortBy, setSortBy] = useState('score'); // 'score' | 'stars' | 'xp'

  const rankedEntries = useMemo(() => {
    const userEntry = {
      id: 'current-user',
      isCurrentUser: true,
      name: `${progress.username} (${progress.schoolLabel || 'Kamu'})`,
      avatarEmoji: summaryStats.currentAvatar.emoji,
      avatarBg: summaryStats.currentAvatar.bg,
      totalScore: progress.totalGameScore,
      highestLevel: Math.max(1, summaryStats.highestLevel || 1),
      totalStars: summaryStats.totalStars,
      xp: progress.xp,
      achievementsCount: summaryStats.unlockedAchievementsCount,
      badgeTitle:
        summaryStats.unlockedAchievementsCount >= 6
          ? 'Master Aljabar'
          : summaryStats.totalStars >= 10
          ? 'Kolektor Bintang'
          : 'Pejuang TKA Aktif',
    };

    const combined = [...DEMO_LEADERBOARD_PLAYERS, userEntry];
    combined.sort((a, b) => {
      if (sortBy === 'stars') {
        return b.totalStars - a.totalStars || b.totalScore - a.totalScore;
      }
      if (sortBy === 'xp') {
        return b.xp - a.xp || b.totalScore - a.totalScore;
      }
      return b.totalScore - a.totalScore || b.totalStars - a.totalStars;
    });

    return combined.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
    }));
  }, [progress, summaryStats, sortBy]);

  const userRankObj = rankedEntries.find((e) => e.isCurrentUser);
  const topThree = rankedEntries.slice(0, 3);

  return (
    <div className="ac-page leaderboard-page">
      <section className="lb-hero">
        <div className="lb-hero-left">
          <div className="hero-pill-tagline">
            <Trophy size={15} />
            <span>HALL OF FAME — PAPAN PERINGKAT ALGEBRA CRUSH</span>
          </div>
          <h1>Leaderboard Para Penakluk Aljabar</h1>
          <p>
            Kumpulkan skor Match-3, raih 3 Bintang di setiap level, selesaikan
            Math Challenge, dan tingkatkan peringkatmu di antara pelajar SMA/SMK!
          </p>

          <div className="lb-sim-notice">
            <Info size={17} />
            <span>
              <strong>Keterangan Simulasi Lokal:</strong> Papan peringkat ini
              menggabungkan progres aslimu di LocalStorage dengan data pemain
              demo lokal sebagai simulasi kompetisi sebelum terhubung ke server
              backend daring.
            </span>
          </div>
        </div>

        <div className="lb-hero-right">
          <MascotAlgi
            size={125}
            mood="crown"
            speech={`Peringkatmu saat ini: #${userRankObj?.rank || '-'}!`}
          />
        </div>
      </section>

      {/* USER CURRENT RANK SPOTLIGHT */}
      {userRankObj && (
        <section className="lb-my-spotlight">
          <div className="lb-my-left">
            <span className="lb-my-rank">#{userRankObj.rank}</span>
            <span
              className="lb-avatar-circle"
              style={{ background: userRankObj.avatarBg }}
            >
              {userRankObj.avatarEmoji}
            </span>
            <div>
              <strong>{userRankObj.name}</strong>
              <span>{userRankObj.badgeTitle} • Level Akun {summaryStats.playerRankLevel}</span>
            </div>
          </div>

          <div className="lb-my-metrics">
            <div>
              <span>Total Skor</span>
              <strong>{userRankObj.totalScore.toLocaleString('id-ID')}</strong>
            </div>
            <div>
              <span>Level Tertinggi</span>
              <strong>Lv.{userRankObj.highestLevel}</strong>
            </div>
            <div>
              <span>Bintang</span>
              <strong>⭐ {userRankObj.totalStars}</strong>
            </div>
            <div>
              <span>Achievement</span>
              <strong>🏅 {userRankObj.achievementsCount}</strong>
            </div>
          </div>

          <div className="lb-my-actions">
            <button
              type="button"
              className="btn-accent btn-sm"
              onClick={() => navigate('/play')}
            >
              <Gamepad2 size={16} />
              <span>Kejar Skor</span>
            </button>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() => navigate('/profile')}
            >
              <User size={15} />
              <span>Edit Profil</span>
            </button>
          </div>
        </section>
      )}

      {/* TOP 3 PODIUM */}
      <section className="lb-podium-grid">
        {topThree.map((p) => {
          const medal =
            p.rank === 1 ? '🥇 Juara 1' : p.rank === 2 ? '🥈 Juara 2' : '🥉 Juara 3';
          return (
            <div
              key={p.id}
              className={`lb-podium-card rank-${p.rank} ${
                p.isCurrentUser ? 'is-me' : ''
              }`}
            >
              <div className="lb-podium-medal">
                {p.rank === 1 && <Crown size={16} />}
                <span>{medal}</span>
              </div>
              <div
                className="lb-podium-avatar"
                style={{ background: p.avatarBg }}
              >
                {p.avatarEmoji}
              </div>
              <h3>{p.name}</h3>
              <span className="lb-badge-pill">{p.badgeTitle}</span>
              <div className="lb-podium-score">
                {p.totalScore.toLocaleString('id-ID')} pts
              </div>
              <div className="lb-podium-sub">
                <span>⭐ {p.totalStars} Bintang</span>
                <span>🎮 Lv.{p.highestLevel}</span>
                <span>🏅 {p.achievementsCount} Badge</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* SORT CONTROLS & FULL LEADERBOARD TABLE */}
      <section className="section-block">
        <div className="cd-subbab-toolbar">
          <h2>Daftar Peringkat Lengkap</h2>
          <div className="lc-grade-pills">
            <button
              type="button"
              className={`pill-tab ${sortBy === 'score' ? 'active' : ''}`}
              onClick={() => setSortBy('score')}
            >
              <Trophy size={14} /> Urutkan Skor
            </button>
            <button
              type="button"
              className={`pill-tab ${sortBy === 'stars' ? 'active' : ''}`}
              onClick={() => setSortBy('stars')}
            >
              <Star size={14} /> Urutkan Bintang
            </button>
            <button
              type="button"
              className={`pill-tab ${sortBy === 'xp' ? 'active' : ''}`}
              onClick={() => setSortBy('xp')}
            >
              <Zap size={14} /> Urutkan XP
            </button>
          </div>
        </div>

        <div className="lb-table-card">
          <div className="lb-table-scroll">
            <table className="lb-table">
              <thead>
                <tr>
                  <th>Ranking</th>
                  <th>Nama Pemain</th>
                  <th>Total Skor</th>
                  <th>Level Tertinggi</th>
                  <th>Jumlah Bintang</th>
                  <th>Achievement</th>
                </tr>
              </thead>
              <tbody>
                {rankedEntries.map((row) => (
                  <tr
                    key={row.id}
                    className={row.isCurrentUser ? 'lb-row-me' : ''}
                  >
                    <td>
                      <span className={`lb-rank-chip r-${row.rank}`}>
                        #{row.rank}
                      </span>
                    </td>
                    <td>
                      <div className="lb-player-cell">
                        <span
                          className="lb-avatar-sm"
                          style={{ background: row.avatarBg }}
                        >
                          {row.avatarEmoji}
                        </span>
                        <div>
                          <strong>
                            {row.name}{' '}
                            {row.isCurrentUser && (
                              <span className="you-tag">KAMU</span>
                            )}
                          </strong>
                          <small>{row.badgeTitle} • {row.xp.toLocaleString('id-ID')} XP</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong className="lb-score-val">
                        {row.totalScore.toLocaleString('id-ID')}
                      </strong>
                    </td>
                    <td>
                      <span className="cd-bab-pill">Level {row.highestLevel}</span>
                    </td>
                    <td>
                      <span className="lb-star-cell">
                        <Star size={15} fill="#F59E0B" color="#F59E0B" />
                        <strong>{row.totalStars}</strong>
                      </span>
                    </td>
                    <td>
                      <span className="lb-ach-cell">
                        <Award size={15} />
                        <span>{row.achievementsCount} Badge</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
