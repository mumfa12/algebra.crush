import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Gamepad2,
  ClipboardCheck,
  Trophy,
  User,
  Volume2,
  VolumeX,
  Music,
  Star,
  Zap,
  Menu,
  X,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress.js';
import { audioEngine } from '../utils/audioEngine.js';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, exact: true },
  { to: '/learning', label: 'Learning Center', icon: BookOpen },
  { to: '/play', label: 'Play Game', icon: Gamepad2 },
  { to: '/tka-practice', label: 'TKA Practice', icon: ClipboardCheck },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  const { progress, summaryStats, toggleSound, toggleMusic } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isMenuActive = (item) => {
    if (item.to === '/') return location.pathname === '/';
    return location.pathname.startsWith(item.to);
  };

  return (
    <header className="ac-navbar-wrapper">
      <div className="ac-navbar-inner">
        {/* BRAND LOGO */}
        <button
          type="button"
          className="ac-brand"
          onClick={() => {
            audioEngine.playClick();
            setMobileMenuOpen(false);
            navigate('/');
          }}
        >
          <div className="ac-brand-logo" aria-hidden="true">
            <span className="ac-logo-gem">x²</span>
          </div>
          <div className="ac-brand-text">
            <span className="ac-brand-title">ALGEBRA CRUSH</span>
            <span className="ac-brand-sub">Match, Solve, and Master Algebra!</span>
          </div>
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="ac-nav-links desktop-nav" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isMenuActive(item);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => audioEngine.playClick()}
                className={`ac-nav-btn ${active ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* RIGHT HUD: XP, STARS, AUDIO MUTE/UNMUTE, PROFILE CHIP */}
        <div className="ac-nav-stats">
          <div className="ac-stat-pill pill-xp" title="Total Experience Points (XP)">
            <Zap size={14} fill="currentColor" />
            <span>{progress.xp.toLocaleString('id-ID')} XP</span>
          </div>

          <div className="ac-stat-pill pill-star" title="Total Bintang Terkumpul">
            <Star size={14} fill="currentColor" />
            <span>{summaryStats.totalStars}</span>
          </div>

          <button
            type="button"
            className={`ac-icon-toggle ${progress.soundEnabled ? 'on' : 'off'}`}
            onClick={toggleSound}
            title={progress.soundEnabled ? 'Suara Efek Aktif (Klik untuk Mute)' : 'Suara Efek Mute (Klik untuk Unmute)'}
            aria-label="Toggle Sound Effects"
          >
            {progress.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            className={`ac-icon-toggle ${progress.musicEnabled ? 'on-music' : 'off'}`}
            onClick={toggleMusic}
            title={progress.musicEnabled ? 'Musik Latar Aktif (Klik untuk Matikan)' : 'Nyalakan Musik Latar'}
            aria-label="Toggle Background Music"
          >
            <Music size={16} />
          </button>

          <button
            type="button"
            className="ac-avatar-chip"
            onClick={() => {
              audioEngine.playClick();
              navigate('/profile');
            }}
            title={`Profil: ${progress.username}`}
          >
            <span
              className="ac-avatar-mini"
              style={{ background: summaryStats.currentAvatar.bg }}
            >
              {summaryStats.currentAvatar.emoji}
            </span>
          </button>

          <button
            type="button"
            className="ac-mobile-menu-btn"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Buka Menu Navigasi"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <nav className="ac-mobile-drawer" aria-label="Navigasi Mobile">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isMenuActive(item);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => {
                  audioEngine.playClick();
                  setMobileMenuOpen(false);
                }}
                className={`ac-mobile-nav-btn ${active ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
