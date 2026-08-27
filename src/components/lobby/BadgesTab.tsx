'use client';

import React, { useState, useEffect } from 'react';
import { UserProfile, MatchRecord } from '../auth/AuthScreen';
import { BADGES_DATA, Badge } from '../../lib/data/badgesData';
import { evaluateRealtimeUnlockedBadges } from '../../lib/utils/badgeEvaluator';

interface BadgesTabProps {
  user: UserProfile;
}

export default function BadgesTab({ user }: BadgesTabProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [matches, setMatches] = useState<MatchRecord[]>(user.matches || []);

  useEffect(() => {
    async function fetchMatches() {
      try {
        const res = await fetch('/api/match-history');
        if (res.ok) {
          const data = await res.json();
          if (data.matches && data.matches.length > 0) {
            setMatches(data.matches);
          }
        }
      } catch (e) {}
    }
    fetchMatches();
  }, []);

  const realUnlockedList = evaluateRealtimeUnlockedBadges(user, matches);
  const unlockedBadgeIds = new Set(realUnlockedList);
  const totalBadgesCount = BADGES_DATA.length;
  const unlockedCount = BADGES_DATA.filter((b) => unlockedBadgeIds.has(b.id)).length;
  const progressPercent = Math.round((unlockedCount / totalBadgesCount) * 100);

  const totalPoints = BADGES_DATA.reduce((sum, b) => {
    return unlockedBadgeIds.has(b.id) ? sum + b.points : sum;
  }, 0);

  const mythicCount = BADGES_DATA.filter(
    (b) => unlockedBadgeIds.has(b.id) && (b.rarity === 'MYTHIC' || b.rarity === 'LEGENDARY')
  ).length;

  const categories = [
    { id: 'ALL', label: 'SEMUA (50)', icon: '🌟' },
    { id: 'UNLOCKED', label: `TERBUKA (${unlockedCount})`, icon: '🔓' },
    { id: 'COMBAT', label: 'PERTEMPURAN', icon: '⚔️' },
    { id: 'RANK', label: 'RANKING', icon: '🏆' },
    { id: 'HERO', label: 'HEROES', icon: '🦸' },
    { id: 'WEALTH', label: 'KEKAYAAN', icon: '🪙' },
    { id: 'SPECIAL', label: 'SPESIAL', icon: '✨' },
  ];

  const filteredBadges = BADGES_DATA.filter((b) => {
    if (activeCategory === 'ALL') return true;
    if (activeCategory === 'UNLOCKED') return unlockedBadgeIds.has(b.id);
    return b.category === activeCategory;
  });

  const getRarityStyle = (rarity: Badge['rarity'], isUnlocked: boolean) => {
    if (!isUnlocked) {
      return {
        border: 'border-gray-800',
        bg: 'bg-[#0b0e18]/60 opacity-60 grayscale',
        text: 'text-gray-400',
        badgeBg: 'bg-gray-800/60 text-gray-400',
        glow: '',
      };
    }
    switch (rarity) {
      case 'MYTHIC':
        return {
          border: 'border-red-500/80',
          bg: 'bg-gradient-to-br from-red-950/80 via-[#120a1c] to-[#0a0d18]',
          text: 'text-red-400 font-black',
          badgeBg: 'bg-red-500/20 text-red-300 border border-red-500/50',
          glow: 'shadow-[0_0_25px_rgba(239,68,68,0.5)] animate-pulse',
        };
      case 'LEGENDARY':
        return {
          border: 'border-amber-400/80',
          bg: 'bg-gradient-to-br from-amber-950/80 via-[#1a1407] to-[#0a0d18]',
          text: 'text-amber-300 font-black',
          badgeBg: 'bg-amber-400/20 text-amber-300 border border-amber-400/50',
          glow: 'shadow-[0_0_20px_rgba(245,196,67,0.45)]',
        };
      case 'EPIC':
        return {
          border: 'border-purple-400/80',
          bg: 'bg-gradient-to-br from-purple-950/80 via-[#150a24] to-[#0a0d18]',
          text: 'text-purple-300 font-black',
          badgeBg: 'bg-purple-500/20 text-purple-300 border border-purple-400/50',
          glow: 'shadow-[0_0_18px_rgba(168,85,247,0.4)]',
        };
      case 'RARE':
        return {
          border: 'border-cyan-400/80',
          bg: 'bg-gradient-to-br from-cyan-950/70 via-[#0a1824] to-[#0a0d18]',
          text: 'text-cyan-300 font-extrabold',
          badgeBg: 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50',
          glow: 'shadow-[0_0_15px_rgba(56,189,248,0.35)]',
        };
      default:
        return {
          border: 'border-emerald-500/60',
          bg: 'bg-gradient-to-br from-emerald-950/50 via-[#081712] to-[#0a0d18]',
          text: 'text-emerald-300 font-bold',
          badgeBg: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
          glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
        };
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 text-white select-none">
      {/* Top Header & Progress Summary Card */}
      <div className="bg-[#0a0d18]/85 border border-purple-500/30 p-6 rounded-3xl backdrop-blur-2xl shadow-[0_0_50px_rgba(124,58,237,0.25)] cosmic-card-glow flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 w-full md:w-auto">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#f5c443] via-purple-600 to-cyan-400 p-1 shadow-[0_0_30px_rgba(245,196,67,0.4)] flex-shrink-0 animate-float-logo">
            <div className="w-full h-full rounded-[14px] bg-[#070b14] flex flex-col items-center justify-center">
              <span className="text-3xl">🏅</span>
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015] tracking-wider">
              LENCANA PEJUANG (50 BADGES)
            </h1>
            <p className="text-xs text-purple-200/80 font-bold mt-0.5">
              Selesaikan pencapaian arena untuk mengoleksi lencana kehormatan 3D!
            </p>

            {/* Progress Bar */}
            <div className="w-full md:w-80 bg-[#12172a] h-3 rounded-full overflow-hidden mt-3 border border-purple-500/30">
              <div
                className="bg-gradient-to-r from-[#f5c443] via-purple-500 to-cyan-400 h-full transition-all duration-500 shadow-[0_0_15px_rgba(245,196,67,0.6)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Pills Grid */}
        <div className="grid grid-cols-3 gap-4 bg-[#12172a]/90 p-4 rounded-2xl border border-purple-500/20 text-center min-w-[280px] w-full md:w-auto shadow-inner">
          <div>
            <div className="text-2xl font-black text-[#f5c443]">
              {unlockedCount} <span className="text-xs text-purple-300">/ {totalBadgesCount}</span>
            </div>
            <div className="text-[10px] text-purple-300 font-extrabold uppercase mt-0.5">Terbuka ({progressPercent}%)</div>
          </div>
          <div>
            <div className="text-2xl font-black text-cyan-300">{totalPoints}</div>
            <div className="text-[10px] text-purple-300 font-extrabold uppercase mt-0.5">Poin Prestasi</div>
          </div>
          <div>
            <div className="text-2xl font-black text-amber-400">{mythicCount}</div>
            <div className="text-[10px] text-purple-300 font-extrabold uppercase mt-0.5">Mythic & Legend</div>
          </div>
        </div>
      </div>

      {/* Category Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none bg-[#0a0d18]/70 p-2 rounded-2xl border border-purple-500/20">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#f5c443] via-[#ffc73b] to-[#d69615] text-[#1a1306] shadow-[0_0_15px_rgba(245,196,67,0.6)] scale-[1.03]'
                  : 'bg-[#12172a]/80 text-purple-200 border border-purple-500/20 hover:border-purple-400 hover:text-white'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* 50 Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {filteredBadges.map((badge) => {
          const isUnlocked = unlockedBadgeIds.has(badge.id);
          const style = getRarityStyle(badge.rarity, isUnlocked);

          return (
            <div
              key={badge.id}
              onClick={() => setSelectedBadge(badge)}
              className={`relative p-4 rounded-2xl border flex flex-col items-center justify-between text-center cursor-pointer transition-all hover:scale-[1.04] min-h-[145px] ${style.bg} ${style.border} ${style.glow}`}
            >
              {/* Badge Icon Emblem */}
              <div className="relative mb-2">
                <div className="w-14 h-14 rounded-full bg-[#0b0e18]/80 border border-white/10 flex items-center justify-center text-3xl shadow-inner">
                  {badge.icon}
                </div>
                {isUnlocked ? (
                  <span className="absolute -top-1 -right-1 bg-emerald-500 text-black text-[9px] font-black px-1.5 py-0.2 rounded-full border border-black shadow">
                    ✓
                  </span>
                ) : (
                  <span className="absolute -top-1 -right-1 bg-gray-900 text-gray-400 text-[10px] p-0.5 rounded-full border border-gray-700">
                    🔒
                  </span>
                )}
              </div>

              {/* Badge Info */}
              <div className="w-full">
                <div className={`text-xs font-black truncate max-w-full ${style.text}`}>
                  {badge.name}
                </div>
                <div className="flex items-center justify-center gap-1.5 mt-1">
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${style.badgeBg}`}>
                    {badge.rarity}
                  </span>
                  <span className="text-[9px] font-bold text-amber-300">
                    +{badge.points} Pts
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Popup Details when Badge is Clicked */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-[#03050a]/90 backdrop-blur-xl p-4">
          <div className="relative w-full max-w-md p-6 rounded-3xl bg-[#0a0d18] border border-purple-500/40 backdrop-blur-2xl shadow-[0_0_60px_rgba(168,85,247,0.4)] cosmic-card-glow text-center">
            <button
              onClick={() => setSelectedBadge(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Badge Icon */}
            <div className="inline-block p-4 rounded-3xl bg-gradient-to-br from-purple-500/20 via-cyan-500/20 to-amber-500/20 border border-purple-500/40 mb-3 shadow-[0_0_30px_rgba(168,85,247,0.5)] animate-float-logo">
              <span className="text-5xl">{selectedBadge.icon}</span>
            </div>

            <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015]">
              {selectedBadge.name}
            </h3>

            <div className="flex items-center justify-center gap-2 my-2">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/50 text-purple-300 font-black text-xs">
                Kategori: {selectedBadge.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 font-black text-xs">
                {selectedBadge.rarity} (+{selectedBadge.points} Pts)
              </span>
            </div>

            <p className="text-xs text-purple-200/90 leading-relaxed my-3 px-2">
              {selectedBadge.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-[#12172a] border border-purple-500/30 text-left my-4">
              <div className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1">
                🎯 CARA MENDAPATKAN LENCANA:
              </div>
              <div className="text-xs text-gray-300 font-extrabold">
                {selectedBadge.howToUnlock}
              </div>
            </div>

            {/* Status Footer */}
            {unlockedBadgeIds.has(selectedBadge.id) ? (
              <div className="w-full py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-black text-xs flex items-center justify-center gap-2 shadow-lg">
                <span>🟢</span> STATUS: LENCANA SUDAH TERBUKA!
              </div>
            ) : (
              <div className="w-full py-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-400 font-black text-xs flex items-center justify-center gap-2">
                <span>🔒</span> STATUS: MASIH TERKUNCI
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
