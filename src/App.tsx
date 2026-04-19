/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Analyzer from './components/Analyzer';
import GstSearch from './components/GstSearch';
import MapViewer from './components/MapViewer';
import Profile from './components/Profile';
import { AuthProvider, useAuth } from './contexts/AuthContext';

type ViewMode = 'landing' | 'analyzer' | 'gst' | 'map' | 'profile';

function AppContent() {
  const [view, setView] = useState<ViewMode>('landing');
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onViewChange={setView} currentView={view} />
      <main className="flex-1">
        {view === 'landing' && <LandingPage onGetStarted={() => setView('analyzer')} onViewChange={setView} />}
        {view === 'analyzer' && <Analyzer />}
        {view === 'gst' && <GstSearch />}
        {view === 'map' && <MapViewer />}
        {view === 'profile' && <Profile />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="finsight-theme">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
