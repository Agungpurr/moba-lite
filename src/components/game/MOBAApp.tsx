'use client';

import React, { useEffect, useState } from 'react';
import AuthScreen, { UserProfile } from '../auth/AuthScreen';
import LobbyHeader, { LobbyTabType } from '../lobby/LobbyHeader';
import PlayTab from '../lobby/PlayTab';
import LeaderboardTab from '../lobby/LeaderboardTab';
import ShopTab from '../lobby/ShopTab';
import HeroesTab from '../lobby/HeroesTab';
import EventsTab from '../lobby/EventsTab';
import ProfileTab from '../lobby/ProfileTab';
import { initAudio } from '../../lib/engine/soundSynth';

export default function MOBAApp() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'LOBBY' | 'GAME'>('LOBBY');
  const [activeTab, setActiveTab] = useState<LobbyTabType>('PLAY');
  const [selectedMode, setSelectedMode] = useState<string>('5v5');
  const [selectedStage, setSelectedStage] = useState<number>(1);

  // Load saved user session on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('arena_clash_user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    initAudio();
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('arena_clash_user');
    } catch (err) {
      console.error(err);
    }
    setUser(null);
  };

  const handleStartMatch = (mode: string, stageId: number) => {
    setSelectedMode(mode);
    setSelectedStage(stageId);
    initAudio();
    setCurrentScreen('GAME');
  };

  // 1. Auth / Login Screen if user not logged in
  if (!user) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-[#050608] text-white font-sans flex flex-col">
      {/* ---------------- 2. MAIN LOBBY DASHBOARD WITH TABS ---------------- */}
      {currentScreen === 'LOBBY' && (
        <div className="flex-1 flex flex-col h-full bg-[#050608]">
          {/* Header Bar */}
          <LobbyHeader
            user={user}
            activeTab={activeTab}
            onSelectTab={(tab) => setActiveTab(tab)}
            onLogout={handleLogout}
            onOpenShop={() => setActiveTab('SHOP')}
          />

          {/* Tab Views */}
          <main className="flex-1 flex flex-col overflow-hidden bg-radial-gradient">
            {activeTab === 'PLAY' && <PlayTab onStartMatch={handleStartMatch} />}
            {activeTab === 'LEADERBOARD' && <LeaderboardTab />}
            {activeTab === 'SHOP' && <ShopTab user={user} onUpdateUser={setUser} />}
            {activeTab === 'HEROES' && <HeroesTab />}
            {activeTab === 'EVENTS' && <EventsTab user={user} onUpdateUser={setUser} />}
            {activeTab === 'PROFILE' && <ProfileTab user={user} />}
          </main>
        </div>
      )}

      {/* ---------------- 3. FULL 3D MOBA GAME ARENA ---------------- */}
      {currentScreen === 'GAME' && (
        <div className="relative w-full h-full">
          {/* Top Return to Lobby Overlay Button */}
          <button
            onClick={() => setCurrentScreen('LOBBY')}
            className="absolute top-4 left-4 z-50 px-4 py-2 rounded-xl bg-[#0b0f19ee] border border-[#f5c443] text-[#f5c443] font-black text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>🏠</span>
            <span>KEMBALI KE LOBBY</span>
          </button>

          {/* 3D Game Engine Frame */}
          <iframe
            src={selectedMode ? `/index.html?mode=${selectedMode}&stage=${selectedStage}` : `/index.html?stage=${selectedStage}`}
            title="Arena Clash 3D Game"
            className="w-full h-full border-0 block"
            allow="autoplay; fullscreen"
          />
        </div>
      )}
    </div>
  );
}
