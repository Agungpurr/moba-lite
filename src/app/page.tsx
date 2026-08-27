'use client';

import React, { useState } from 'react';
import { HEROES } from '../lib/data/heroesData';
import AuthScreen, { UserProfile } from '../components/auth/AuthScreen';
import LeaderboardTab from '../components/lobby/LeaderboardTab';
import ProfileTab from '../components/lobby/ProfileTab';
import HeroGalleryView from '../components/lobby/HeroGalleryView';
import BadgesTab from '../components/lobby/BadgesTab';
import { auth } from '../lib/firebase/config';
import { signOut } from 'firebase/auth';
import GalaxyBackground from '../components/common/GalaxyBackground';

export default function Home() {
  const [isPlayingGame, setIsPlayingGame] = useState(false);
  const [activeTab, setActiveTab] = useState<'HOME' | 'HEROES' | 'SHOP' | 'RANKINGS' | 'BADGES' | 'PROFILE'>('HOME');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {}
    setUser(null);
    setIsLoggedIn(false);
    setIsPlayingGame(false);
  };

  const gameIframeSrc = `/index.html?player=${encodeURIComponent(user?.username || 'Player')}`;

  return (
    <main className="w-screen h-screen overflow-hidden bg-[#050608] text-white flex flex-col font-sans select-none relative">
      {/* SHOW AUTH LOGIN/REGISTER SCREEN FIRST IF NOT LOGGED IN */}
      {!isLoggedIn || !user ? (
        <AuthScreen
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser);
            setIsLoggedIn(true);
          }}
        />
      ) : isPlayingGame ? (
        /* If Game is Active: Render Fullscreen index.html */
        <div className="relative w-full h-full">
          <button
            onClick={() => setIsPlayingGame(false)}
            className="fixed top-3 left-3 z-50 px-4 py-2 rounded-xl bg-[#0b0f19ee] border border-[#f5c443]/60 text-[#f5c443] text-xs font-black tracking-wider shadow-2xl hover:bg-[#161f33] active:scale-95 transition-all pointer-events-auto flex items-center gap-2"
          >
            <span>🏰</span> KEMBALI KE LOBBY
          </button>

          <iframe
            src={gameIframeSrc}
            title="ARENA CLASH — Mini MOBA 3D"
            className="w-full h-full border-0 block"
            allow="autoplay; fullscreen"
          />
        </div>
      ) : (
        /* Next.js Home Lobby UI */
        <div className="flex-1 flex flex-col overflow-hidden bg-[#03050a] relative">
          <GalaxyBackground />

          {/* Top Navbar */}
          <header className="h-16 bg-[#090c17]/90 border-b border-purple-500/20 px-6 flex items-center justify-between shadow-2xl z-20 backdrop-blur-xl">
            {/* Player Info & Brand Logo */}
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <img
                  src="/logo.png"
                  alt="AETHERIS Logo"
                  className="relative h-10 w-auto object-contain cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => setActiveTab('HOME')}
                />
              </div>
              <div className="h-6 w-px bg-purple-500/30 hidden sm:block" />
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('PROFILE')}>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f5c443] via-purple-500 to-[#3aa0e0] p-0.5 shadow-[0_0_15px_rgba(245,196,67,0.4)]">
                    <div className="w-full h-full rounded-full bg-[#0b0f19] flex items-center justify-center text-lg">
                      {user.avatar}
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-[#f5c443] text-[#1a1306] text-[9px] font-black px-1.5 py-0.2 rounded-full border border-black shadow-md">
                    Lvl.{user.level}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{user.username}</span>
                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#f5c443]/20 text-[#f5c443] border border-[#f5c443]/40 shadow-sm">
                      {user.rank} ({user.stars}★)
                    </span>
                  </div>
                  <div className="text-[10px] text-purple-300 font-bold">EXP: {user.exp} / {user.maxExp}</div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-2 bg-[#0d1222]/90 p-1.5 rounded-2xl border border-purple-500/20 backdrop-blur-md">
              {[
                { id: 'HOME', label: 'HOMESCREEN', icon: '⚔️' },
                { id: 'HEROES', label: 'HEROES', icon: '🧞' },
                { id: 'SHOP', label: 'SHOP', icon: '🛒' },
                { id: 'RANKINGS', label: 'RANKINGS', icon: '🏆' },
                { id: 'BADGES', label: 'LENCANA', icon: '🏅' },
                { id: 'PROFILE', label: 'PROFILE', icon: '👤' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-1.5 rounded-xl font-black text-xs transition-all flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-[#f5c443] via-[#ffc73b] to-[#d69615] text-[#1a1306] shadow-[0_0_20px_rgba(245,196,67,0.6)] scale-[1.03]'
                      : 'text-purple-200 hover:text-white hover:bg-purple-900/30'
                  }`}
                >
                  <span>{tab.icon}</span> {tab.label}
                </button>
              ))}
            </nav>

            {/* Currencies & Logout */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-[#12172a]/90 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-black shadow-md">
                <span className="text-[#f5c443]">🪙</span>
                <span className="text-white">{user.gold.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#12172a]/90 border border-cyan-500/30 px-3 py-1.5 rounded-xl text-xs font-black shadow-md">
                <span className="text-[#70b5ff]">💎</span>
                <span className="text-white">{user.diamonds}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 font-black text-xs hover:bg-red-900/90 transition-all shadow-md flex items-center gap-1 hover:scale-105"
              >
                🚪 KELUAR
              </button>
            </div>
          </header>

          {/* Main Tab View */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center relative z-10">
            {activeTab === 'HOME' && (
              <div className="max-w-3xl w-full text-center flex flex-col items-center justify-center py-6">
                {/* Hero Banner with Animated Logo */}
                <div className="mb-6 relative flex flex-col items-center">
                  <div className="relative group animate-float-logo">
                    <div className="absolute -inset-3 bg-gradient-to-r from-purple-600 via-cyan-400 to-amber-500 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition duration-700 animate-pulse"></div>
                    <img
                      src="/logo.png"
                      alt="AETHERIS - Rise of the Void"
                      className="relative w-96 md:w-[480px] max-w-full h-auto object-contain rounded-2xl border-2 border-purple-400/50 shadow-[0_0_60px_rgba(168,85,247,0.6)] hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs md:text-sm font-extrabold text-cyan-300 tracking-[0.25em] mt-4 uppercase drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]">
                    ✨ MINI MOBA 3D ARENA PERTEMPURAN HERO ✨
                  </p>
                </div>

                <div className="bg-[#0a0d18]/85 border border-purple-500/30 p-8 rounded-3xl max-w-lg w-full shadow-[0_0_60px_rgba(124,58,237,0.3)] backdrop-blur-2xl mb-8 cosmic-card-glow">
                  <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015] mb-2">
                    Selamat Datang, {user.username}!
                  </div>
                  <p className="text-xs text-purple-200/90 mb-6 leading-relaxed">
                    Masuk ke arena 3D untuk memilih Mode Game (1v1 / 3v3 / 5v5), Stage Arena, dan 22 Hero pilihan Anda!
                  </p>

                  <button
                    onClick={() => setIsPlayingGame(true)}
                    className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#f5c443] via-[#ffb703] to-[#d48b00] text-[#1a1306] font-black text-lg tracking-wider shadow-[0_0_50px_rgba(245,196,67,0.75)] border-2 border-[#ffe899] hover:scale-105 active:scale-95 transition-all animate-pulse flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>⚔️</span> MULAI PERMAINAN (ENTER ARENA)
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'HEROES' && <HeroGalleryView />}

            {activeTab === 'SHOP' && (
              <div className="max-w-2xl w-full text-center bg-[#0a0d18]/85 border border-purple-500/30 p-6 rounded-3xl backdrop-blur-2xl shadow-[0_0_50px_rgba(124,58,237,0.25)]">
                <h2 className="text-xl font-black text-[#f5c443] mb-2 flex items-center justify-center gap-2">
                  <span>🛒</span> SHOP EQUIPMENT & SKINS
                </h2>
                <p className="text-xs text-purple-200/90 mb-6">Gunakan Gold ({user.gold.toLocaleString()}) atau Diamond ({user.diamonds}) untuk membeli item.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#12172a]/90 border border-purple-500/30 p-5 rounded-2xl text-left hover:border-amber-400 transition-all">
                    <div className="font-black text-sm text-white">🔮 Item Power Pack</div>
                    <div className="text-xs text-purple-300 mt-1">Beli Equipment & Boost Stats.</div>
                    <button className="mt-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[#f5c443] to-[#d4971c] text-[#1a1306] font-black text-xs shadow-md hover:scale-105 transition-all">
                      1,500 Gold
                    </button>
                  </div>
                  <div className="bg-[#12172a]/90 border border-purple-500/30 p-5 rounded-2xl text-left hover:border-cyan-400 transition-all">
                    <div className="font-black text-sm text-white">✨ Epic Skin Chest</div>
                    <div className="text-xs text-cyan-300 mt-1">Dapatkan Skin Eksklusif 3D.</div>
                    <button className="mt-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[#70b5ff] to-[#3b82f6] text-[#050608] font-black text-xs shadow-md hover:scale-105 transition-all">
                      250 Diamond
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'RANKINGS' && <LeaderboardTab />}

            {activeTab === 'BADGES' && <BadgesTab user={user} />}

            {activeTab === 'PROFILE' && <ProfileTab user={user} />}
          </div>
        </div>
      )}
    </main>
  );
}
