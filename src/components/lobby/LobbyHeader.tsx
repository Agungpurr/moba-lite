'use client';

import React from 'react';
import { UserProfile } from '../auth/AuthScreen';

export type LobbyTabType = 'PLAY' | 'LEADERBOARD' | 'SHOP' | 'HEROES' | 'BADGES' | 'EVENTS' | 'PROFILE';

interface LobbyHeaderProps {
  user: UserProfile;
  activeTab: LobbyTabType;
  onSelectTab: (tab: LobbyTabType) => void;
  onLogout: () => void;
  onOpenShop: () => void;
}

export default function LobbyHeader({
  user,
  activeTab,
  onSelectTab,
  onLogout,
  onOpenShop,
}: LobbyHeaderProps) {
  const tabs: { id: LobbyTabType; label: string; icon: string }[] = [
    { id: 'PLAY', label: 'MATCHMAKING', icon: '⚔️' },
    { id: 'HEROES', label: 'HEROES', icon: '🦸' },
    { id: 'SHOP', label: 'SHOP', icon: '🛒' },
    { id: 'LEADERBOARD', label: 'RANKINGS', icon: '🏆' },
    { id: 'BADGES', label: 'LENCANA', icon: '🏅' },
    { id: 'EVENTS', label: 'EVENTS', icon: '🎁' },
    { id: 'PROFILE', label: 'PROFILE', icon: '👤' },
  ];

  return (
    <header className="w-full bg-[#080c14ee] border-b border-[#273046] px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 shadow-2xl backdrop-blur-md select-none">
      {/* User Info Bar */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div
          onClick={() => onSelectTab('PROFILE')}
          className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
        >
          {/* Avatar Circle */}
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#f5c443] to-[#121724] p-0.5 shadow-[0_0_15px_#f5c44344]">
              <div className="w-full h-full rounded-[14px] bg-[#0b0f19] flex items-center justify-center text-2xl">
                {user.avatar}
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 bg-[#f5c443] text-[#1a1306] font-black text-[9px] px-1.5 py-0.2 rounded-full border border-black">
              Lv.{user.level}
            </span>
          </div>

          {/* Username & Rank */}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-white">{user.username}</span>
              <span className="text-[10px] font-black text-[#f5c443] px-2 py-0.5 rounded bg-[#f5c443]/15 border border-[#f5c443]/30">
                {user.rank} ({user.stars}★)
              </span>
            </div>
            {/* Level EXP Bar */}
            <div className="w-32 bg-[#121724] h-1.5 rounded-full overflow-hidden mt-1 border border-white/10">
              <div
                className="bg-gradient-to-r from-[#f5c443] to-[#3aa0e0] h-full"
                style={{ width: `${(user.exp / user.maxExp) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Logout Button (Mobile View) */}
        <button
          onClick={onLogout}
          title="Keluar Akun"
          className="md:hidden p-2 rounded-lg bg-red-950/40 border border-red-500/30 text-red-400 text-xs hover:bg-red-900/60"
        >
          🚪
        </button>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-xs tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#f5c443] to-[#d69f20] text-[#1a1306] shadow-[0_0_15px_#f5c44366] scale-[1.03]'
                  : 'bg-[#101622] text-gray-300 border border-[#273046] hover:border-[#405075] hover:text-white'
              }`}
            >
              <span className="text-sm">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Currencies & Controls (Gold, Diamonds, Top-up) */}
      <div className="hidden md:flex items-center gap-3">
        {/* Battle Points / Gold */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#101622] border border-[#273046]">
          <span className="text-sm">🪙</span>
          <span className="text-xs font-black text-white">{user.gold.toLocaleString()}</span>
        </div>

        {/* Diamonds */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#101622] border border-[#273046]">
          <span className="text-sm">💎</span>
          <span className="text-xs font-black text-[#70c9ff]">{user.diamonds.toLocaleString()}</span>
          <button
            onClick={onOpenShop}
            title="Beli Diamond"
            className="ml-1 w-4 h-4 rounded-full bg-[#3aa0e0] text-black font-black text-[10px] flex items-center justify-center hover:scale-110"
          >
            +
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          title="Keluar Akun"
          className="p-2 rounded-xl bg-[#101622] border border-[#273046] text-gray-400 hover:text-red-400 hover:border-red-500/40 transition-colors"
        >
          🚪
        </button>
      </div>
    </header>
  );
}
