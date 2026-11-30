import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState('Woonkamer');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/dashboard"
          element={
            <MainLayout selectedRoom={selectedRoom} onSelectRoom={setSelectedRoom}>
              <DashboardPage selectedRoom={selectedRoom} />
            </MainLayout>
          }
        />
        <Route
          path="/profile"
          element={
            <MainLayout
              selectedRoom={selectedRoom}
              onSelectRoom={setSelectedRoom}
              title="Profiel & API"
              breadcrumb="Overzicht / Profiel"
            >
              <ProfilePage />
            </MainLayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
