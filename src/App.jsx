import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import LearningCenter from './pages/LearningCenter.jsx';
import ChapterDetail from './pages/ChapterDetail.jsx';
import AlgebraCrushGame from './pages/AlgebraCrushGame.jsx';
import TkaPractice from './pages/TkaPractice.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learning" element={<LearningCenter />} />
            <Route path="/learning/:chapterId" element={<ChapterDetail />} />
            <Route path="/play" element={<AlgebraCrushGame />} />
            <Route path="/tka-practice" element={<TkaPractice />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </ProgressProvider>
    </BrowserRouter>
  );
}
