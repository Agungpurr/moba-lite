'use client';

import React, { useState, useEffect } from 'react';
import { UserProfile, MatchRecord } from '../auth/AuthScreen';
import { BADGES_DATA } from '../../lib/data/badgesData';
import { evaluateRealtimeUnlockedBadges } from '../../lib/utils/badgeEvaluator';

interface ProfileTabProps {
  user: UserProfile;
}

export default function ProfileTab({ user }: ProfileTabProps) {
  const [subTab, setSubTab] = useState<'PROFIL' | 'HISTORY' | 'STATS'>('PROFIL');
  const [matches, setMatches] = useState<MatchRecord[]>(user.matches || []);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch('/api/match-history');
        if (res.ok) {
          const data = await res.json();
          if (data.matches && data.matches.length > 0) {
            setMatches(data.matches);
          } else if (user.matches && user.matches.length > 0) {
            setMatches(user.matches);
          }
        }
      } catch (e) {
        if (user.matches && user.matches.length > 0) setMatches(user.matches);
      }
    }
    fetchHistory();
  }, [user.matches]);

  const totalBattles = matches.length;
  const victoryCount = matches.filter(m => m.result === 'VICTORY').length;
  const mvpCount = matches.filter(m => m.mvp || m.result === 'VICTORY').length;
  const winRate = totalBattles > 0 ? ((victoryCount / totalBattles) * 100).toFixed(1) : '0';

  // Calculate Hero Usage stats dynamically from matches history
  const heroUsageMap: Record<string, { name: string; count: number; wins: number }> = {};
  matches.forEach(m => {
    const hName = m.hero || 'Hero';
    if (!heroUsageMap[hName]) {
      heroUsageMap[hName] = { name: hName, count: 0, wins: 0 };
    }
    heroUsageMap[hName].count += 1;
    if (m.result === 'VICTORY') heroUsageMap[hName].wins += 1;
  });

  const top3Heroes = Object.values(heroUsageMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  // Dynamic Records calculation
  const highestKill = matches.reduce((max, m) => {
    const k = parseInt((m.kda || '0 / 0 / 0').split('/')[0]) || 0;
    return k > max ? k : max;
  }, 0);

  const highestAssist = matches.reduce((max, m) => {
    const a = parseInt((m.kda || '0 / 0 / 0').split('/')[2]) || 0;
    return a > max ? a : max;
  }, 0);

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full w-full bg-[#070b14] text-white select-none overflow-hidden font-sans">
      {/* MLBB Left Sidebar Navigation */}
      <aside className="w-full md:w-56 bg-[#0b101d] border-b md:border-b-0 md:border-r border-[#1c273e] flex md:flex-col p-3 gap-1.5 z-10 shrink-0">
        <div className="hidden md:flex items-center gap-2 px-3 py-3 border-b border-[#1c273e] mb-2">
          <span className="text-xl">🛡️</span>
          <span className="font-black text-sm text-[#f5c443] tracking-widest uppercase">MLBB PROFIL</span>
        </div>

        {[
          { id: 'PROFIL', label: 'Profil Utama', icon: '👤' },
          { id: 'HISTORY', label: 'Hasil Pertandingan', icon: '📜' },
          { id: 'STATS', label: 'Battlefield (Statistik)', icon: '⚔️' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSubTab(item.id as any)}
            className={`flex-1 md:flex-none px-4 py-3 rounded-xl font-extrabold text-xs transition-all flex items-center gap-2.5 ${
              subTab === item.id
                ? 'bg-gradient-to-r from-[#2173c4] to-[#12427a] text-white border-l-4 border-[#3aa0e0] shadow-[0_0_15px_#3aa0e055]'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-gradient-to-br from-[#080d19] via-[#050810] to-[#0c1424] relative">
        {/* Ambient Orbs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-[#3aa0e0]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#f5c443]/10 rounded-full blur-3xl pointer-events-none" />

        {/* SUBTAB 1: PROFIL UTAMA */}
        {subTab === 'PROFIL' && (
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Player Header Banner */}
            <div className="bg-gradient-to-r from-[#0d1627] via-[#121e36] to-[#090f1d] border border-[#273859] p-6 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5 z-10">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#f5c443] via-[#3aa0e0] to-[#b300ff] p-1 shadow-[0_0_30px_#3aa0e044]">
                    <div className="w-full h-full rounded-[14px] bg-[#070b14] flex items-center justify-center text-4xl">
                      {user.avatar || '👑'}
                    </div>
                  </div>
                  <span className="absolute -bottom-2 -right-2 bg-[#f5c443] text-[#1a1306] font-black text-xs px-2 py-0.5 rounded-full border border-black shadow">
                    Lvl.{user.level}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-black text-white">{user.username}</h1>
                    <span className="text-lg">🇮🇩</span>
                  </div>
                  <p className="text-xs text-gray-400 font-bold mb-2">
                    ID: #{user.uid ? user.uid.substring(0, 8) : '129934771'} • {user.email || 'Pemain MLBB'}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-[#f5c443]/20 text-[#f5c443] border border-[#f5c443]/40">
                      {user.rank} ({user.stars}★)
                    </span>
                    <span className="text-xs font-bold text-gray-400">Squad: [MYTHIC_LEGENDS]</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 bg-[#070c17]/80 p-4 rounded-2xl border border-white/5 text-center min-w-[260px] z-10">
                <div>
                  <div className="text-xl font-black text-[#f5c443]">{user.unlockedHeroes ? user.unlockedHeroes.length : 3}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Hero</div>
                </div>
                <div>
                  <div className="text-xl font-black text-[#70c9ff]">0</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Skin</div>
                </div>
                <div>
                  <div className="text-xl font-black text-emerald-400">{totalBattles}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Main</div>
                </div>
              </div>
            </div>

            {/* 3 HERO FAVORIT DIBIASAKAN (Favorite Heroes Row) */}
            <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl shadow-xl">
              <h3 className="text-xs font-black text-[#f5c443] tracking-wider uppercase mb-4 flex items-center gap-2">
                <span>⭐</span> 3 HERO FAVORIT (PALING SERING DIMAINKAN)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[0, 1, 2].map((idx) => {
                  const h = top3Heroes[idx];
                  return (
                    <div key={idx} className="bg-[#070d1a] border border-[#233557] p-4 rounded-2xl flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#121a2c] border border-[#f5c443]/30 flex items-center justify-center text-2xl shrink-0">
                        {h ? '⚔️' : '❓'}
                      </div>
                      <div>
                        <div className="font-extrabold text-sm text-white">{h ? h.name : 'Tidak Ada (None)'}</div>
                        <div className="text-[11px] text-gray-400 font-bold">
                          {h ? `${h.count}x Pertandingan • WR: ${((h.wins / h.count) * 100).toFixed(0)}%` : 'Belum Pernah Main'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3 Rank Medals Row */}
            <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl shadow-xl">
              <h3 className="text-xs font-black text-gray-400 tracking-wider uppercase mb-6 flex items-center gap-2">
                <span>🏅</span> ANUGERAH RANK & MEDAL
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                {/* Current Rank */}
                <div className="bg-[#070d1a] border border-[#233557] p-5 rounded-2xl flex flex-col items-center shadow-lg relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#3aa0e0] to-[#12427a] p-0.5 mb-2 shadow-[0_0_20px_#3aa0e044] flex items-center justify-center text-3xl">
                    🛡️
                  </div>
                  <div className="text-xs text-gray-400 font-bold mb-1">Rank Saat Ini</div>
                  <div className="text-base font-black text-[#f5c443]">{user.rank}</div>
                  <div className="text-[11px] text-gray-400 font-extrabold mt-0.5">{user.stars} Bintang</div>
                </div>

                {/* Highest Rank */}
                <div className="bg-[#070d1a] border border-[#233557] p-5 rounded-2xl flex flex-col items-center shadow-lg relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#233557] to-[#0c1424] p-0.5 mb-2 flex items-center justify-center text-3xl opacity-50">
                    🔒
                  </div>
                  <div className="text-xs text-gray-400 font-bold mb-1">Rank Tertinggi</div>
                  <div className="text-base font-black text-gray-400">None (-)</div>
                  <div className="text-[11px] text-gray-500 font-extrabold mt-0.5">Belum Terbuka</div>
                </div>

                {/* Mythic Medal */}
                <div className="bg-[#070d1a] border border-[#233557] p-5 rounded-2xl flex flex-col items-center shadow-lg relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#233557] to-[#0c1424] p-0.5 mb-2 flex items-center justify-center text-3xl opacity-50">
                    🔒
                  </div>
                  <div className="text-xs text-gray-400 font-bold mb-1">Mythic Medal</div>
                  <div className="text-base font-black text-gray-400">None (-)</div>
                  <div className="text-[11px] text-gray-500 font-extrabold mt-0.5">Butuh Rank Mythic</div>
                </div>
              </div>
            </div>

            {/* UNLOCKED BADGES SHOWCASE ROW */}
            {(() => {
              const realtimeUnlockedIds = evaluateRealtimeUnlockedBadges(user, matches);
              return (
                <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015] tracking-wider uppercase flex items-center gap-2">
                      <span>🏅</span> LENCANA KEHORMATAN DIDAFTAR (BADGES UNLOCKED)
                    </h3>
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-[#f5c443]/20 text-[#f5c443] border border-[#f5c443]/40">
                      {realtimeUnlockedIds.length} / {BADGES_DATA.length} Terbuka
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {BADGES_DATA.filter((b) => realtimeUnlockedIds.includes(b.id)).map((badge) => (
                      <div
                        key={badge.id}
                        title={`${badge.name}: ${badge.description}`}
                        className="bg-[#070d1a] border border-purple-500/30 p-3 rounded-2xl flex flex-col items-center text-center shadow-lg hover:border-[#f5c443] hover:scale-105 transition-all group"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/30 to-amber-500/30 border border-[#f5c443]/40 flex items-center justify-center text-2xl mb-1 shadow-md group-hover:scale-110 transition-transform">
                          {badge.icon}
                        </div>
                        <div className="font-extrabold text-[11px] text-white truncate max-w-full">
                          {badge.name}
                        </div>
                        <div className="text-[9px] font-bold text-amber-400">
                          +{badge.points} Pts
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* SUBTAB 2: HASIL PERTANDINGAN */}
        {subTab === 'HISTORY' && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="text-xl font-black text-[#f5c443] mb-4 flex items-center gap-2">
              <span>📜</span> RIWAYAT PERTANDINGAN (SQLITE & FIREBASE)
            </h2>

            {matches.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-400 bg-[#0b1222] rounded-3xl border border-[#1e2d4a]">
                Belum ada riwayat pertandingan. Tekan ⚔️ MULAI BERMAIN di Homescreen untuk memulai match 3D!
              </div>
            ) : (
              matches.map((m, idx) => (
                <div
                  key={m.id || idx}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all bg-[#0b1222ee] ${
                    m.result === 'VICTORY'
                      ? 'border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                      : 'border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.1)]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`px-3 py-1.5 rounded-xl font-black text-xs ${
                        m.result === 'VICTORY' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/50' : 'bg-red-950 text-red-400 border border-red-500/50'
                      }`}
                    >
                      {m.result}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-white">{m.hero}</span>
                        {m.mvp && (
                          <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-[#f5c443] text-[#1a1306]">
                            MVP 👑
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-gray-400">{m.mode || 'Classic 5v5'} • {m.date || 'Hari ini'}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-black text-white">{m.kda || '0 / 0 / 0'}</div>
                    <div className="text-[10px] text-gray-400 font-bold">K / D / A</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* SUBTAB 3: BATTLEFIELD STATISTIK */}
        {subTab === 'STATS' && (
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Header Season Filter */}
            <div className="flex justify-between items-center border-b border-[#1c273e] pb-3">
              <div className="flex items-center gap-2">
                <span className="px-4 py-1.5 rounded-full bg-[#1b2842] text-[#f5c443] font-black text-xs border border-[#3aa0e0]/40">
                  Semua Musim (All Seasons)
                </span>
              </div>
              <span className="text-xs text-gray-400 font-bold">Semua Game (All Games)</span>
            </div>

            {/* 3 MLBB Glowing Circular Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {/* Pink Circle: Matches */}
              <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl flex flex-col items-center shadow-xl">
                <div className="w-28 h-28 rounded-full border-4 border-pink-500 shadow-[0_0_25px_rgba(236,72,153,0.3)] flex flex-col items-center justify-center mb-2 bg-[#070c17]">
                  <span className="text-2xl font-black text-white">{totalBattles}</span>
                  <span className="text-[10px] font-bold text-pink-400 uppercase">Matches</span>
                </div>
                <span className="text-xs text-gray-400 font-bold">Total Pertandingan</span>
              </div>

              {/* Yellow Circle: Win Rate */}
              <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl flex flex-col items-center shadow-xl">
                <div className="w-28 h-28 rounded-full border-4 border-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.3)] flex flex-col items-center justify-center mb-2 bg-[#070c17]">
                  <span className="text-2xl font-black text-[#f5c443]">{winRate}%</span>
                  <span className="text-[10px] font-bold text-yellow-400 uppercase">Win Rate</span>
                </div>
                <span className="text-xs text-gray-400 font-bold">Persentase Kemenangan</span>
              </div>

              {/* Green Circle: MVP */}
              <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl flex flex-col items-center shadow-xl">
                <div className="w-28 h-28 rounded-full border-4 border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.3)] flex flex-col items-center justify-center mb-2 bg-[#070c17]">
                  <span className="text-2xl font-black text-emerald-400">{mvpCount}</span>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase">MVP</span>
                </div>
                <span className="text-xs text-gray-400 font-bold">Gelar MVP Diterima</span>
              </div>
            </div>

            {/* Grid Layout: Stats List on Left & MLBB Hexagon Radar Chart on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Stat Summary Grid */}
              <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl shadow-xl space-y-3">
                <h4 className="text-xs font-black text-[#f5c443] tracking-widest uppercase mb-4">REKOR KELANJUTAN PERTEMPURAN</h4>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Legendary</span>
                    <span className="font-black text-white">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Savage</span>
                    <span className="font-black text-[#f5c443]">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Maniac</span>
                    <span className="font-black text-white">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Triple Kill</span>
                    <span className="font-black text-white">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Double Kill</span>
                    <span className="font-black text-white">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">MVP-Loss</span>
                    <span className="font-black text-red-400">0</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Highest Kill</span>
                    <span className="font-black text-emerald-400">{highestKill}</span>
                  </div>
                  <div className="flex justify-between bg-[#070d1a] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400">Highest Assist</span>
                    <span className="font-black text-[#70c9ff]">{highestAssist}</span>
                  </div>
                </div>
              </div>

              {/* Exact MLBB Hexagon Radar Chart (SVG) */}
              <div className="bg-[#0b1222] border border-[#1e2d4a] p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center relative min-h-[320px]">
                <h4 className="text-xs font-black text-[#3aa0e0] tracking-widest uppercase mb-2">GRAFIK ATRIBUT BATTLEFIELD (RADAR)</h4>

                {/* SVG Hexagon Radar Chart */}
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 200 200">
                    {/* Outer Hexagon Grid Lines */}
                    <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="#233557" strokeWidth="1.5" />
                    <polygon points="100,45 147,72 147,127 100,155 53,127 53,72" fill="none" stroke="#1c2b47" strokeWidth="1" />
                    <polygon points="100,70 125,85 125,115 100,130 75,115 75,85" fill="none" stroke="#17233c" strokeWidth="1" />

                    {/* Axes */}
                    <line x1="100" y1="100" x2="100" y2="20" stroke="#233557" strokeWidth="1" />
                    <line x1="100" y1="100" x2="170" y2="60" stroke="#233557" strokeWidth="1" />
                    <line x1="100" y1="100" x2="170" y2="140" stroke="#233557" strokeWidth="1" />
                    <line x1="100" y1="100" x2="100" y2="180" stroke="#233557" strokeWidth="1" />
                    <line x1="100" y1="100" x2="30" y2="140" stroke="#233557" strokeWidth="1" />
                    <line x1="100" y1="100" x2="30" y2="60" stroke="#233557" strokeWidth="1" />

                    {/* Dynamic Blue Filled Polygon */}
                    <polygon
                      points={totalBattles > 0 ? "100,35 155,70 150,132 100,165 45,130 42,70" : "100,70 125,85 125,115 100,130 75,115 75,85"}
                      fill="rgba(58, 160, 224, 0.4)"
                      stroke="#3aa0e0"
                      strokeWidth="2.5"
                    />

                    {/* Vertex Dots */}
                    <circle cx="100" cy={totalBattles > 0 ? "35" : "70"} r="4" fill="#70c9ff" />
                    <circle cx={totalBattles > 0 ? "155" : "125"} cy={totalBattles > 0 ? "70" : "85"} r="4" fill="#70c9ff" />
                    <circle cx={totalBattles > 0 ? "150" : "125"} cy={totalBattles > 0 ? "132" : "115"} r="4" fill="#70c9ff" />
                    <circle cx="100" cy={totalBattles > 0 ? "165" : "130"} r="4" fill="#70c9ff" />
                    <circle cx={totalBattles > 0 ? "45" : "75"} cy={totalBattles > 0 ? "130" : "115"} r="4" fill="#70c9ff" />
                    <circle cx={totalBattles > 0 ? "42" : "75"} cy={totalBattles > 0 ? "70" : "85"} r="4" fill="#70c9ff" />
                  </svg>

                  {/* Labels on SVG Vertices */}
                  <span className="absolute -top-3 text-[10px] font-black text-white uppercase">Push</span>
                  <span className="absolute top-10 -right-4 text-[10px] font-black text-[#f5c443] uppercase">KDA</span>
                  <span className="absolute bottom-10 -right-7 text-[10px] font-black text-white uppercase">Survival</span>
                  <span className="absolute -bottom-3 text-[10px] font-black text-white uppercase">Team Fight</span>
                  <span className="absolute bottom-10 -left-6 text-[10px] font-black text-white uppercase">Farm</span>
                  <span className="absolute top-10 -left-8 text-[10px] font-black text-white uppercase">Damage</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
