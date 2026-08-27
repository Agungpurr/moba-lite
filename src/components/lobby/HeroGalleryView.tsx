'use client';

import React, { useState, useEffect } from 'react';
import {
  Hero,
  HEROES,
  ROLE_ICON,
  heroFinalStats,
  HERO_LORE,
  HERO_SKILLS,
  generateHeroBustDataURL,
  playHeroVoice,
} from '../../lib/data/heroesData';

interface HeroGalleryViewProps {
  onSelectHeroForGame?: (heroId: string) => void;
  activeHeroId?: string;
}

export default function HeroGalleryView({ onSelectHeroForGame, activeHeroId }: HeroGalleryViewProps) {
  const [selectedHero, setSelectedHero] = useState<Hero>(HEROES[0]);
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [portraits, setPortraits] = useState<Record<string, string>>({});

  // Sync selected hero if activeHeroId changes
  useEffect(() => {
    if (activeHeroId) {
      const found = HEROES.find((h) => h.id === activeHeroId);
      if (found) setSelectedHero(found);
    }
  }, [activeHeroId]);

  // Generate 3D Portraits on mount
  useEffect(() => {
    const generated: Record<string, string> = {};
    HEROES.forEach((h) => {
      generated[h.id] = generateHeroBustDataURL(h);
    });
    setPortraits(generated);
  }, []);

  const rolesList = ['ALL', 'Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'];

  const filteredHeroes = HEROES.filter((hero) => {
    const matchesRole =
      selectedRole === 'ALL' || hero.roles.includes(selectedRole);
    const matchesSearch = hero.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const stats = heroFinalStats(selectedHero);
  const lore = HERO_LORE[selectedHero.id] || {
    title: 'Hero Perang Arena',
    quote: 'Kehormatan dan keberanian di atas segalanya!',
    story: 'Hero tangguh yang siap bertarung di arena 3D.',
  };
  const skills = HERO_SKILLS[selectedHero.id];

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-5 text-white">
      {/* Top Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0a0d18]/90 border border-purple-500/30 p-4 rounded-3xl backdrop-blur-2xl shadow-[0_0_40px_rgba(124,58,237,0.25)]">
        {/* Role Filters */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto py-1 scrollbar-none">
          {rolesList.map((role) => {
            const isActive = selectedRole === role;
            const icon = role === 'ALL' ? '🌟' : ROLE_ICON[role] || '⚔️';
            return (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f5c443] to-[#d4971c] text-[#1a1306] shadow-[0_0_15px_rgba(245,196,67,0.6)] scale-[1.03]'
                    : 'bg-[#12172a]/90 text-purple-200 border border-purple-500/20 hover:border-purple-400 hover:text-white'
                }`}
              >
                <span>{icon}</span>
                <span>{role}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Cari Hero..."
            className="w-full px-4 py-2 rounded-xl bg-[#12172a]/90 border border-purple-500/30 text-xs text-white placeholder-purple-300/50 focus:outline-none focus:border-[#f5c443] focus:ring-1 focus:ring-[#f5c443] transition-all"
          />
        </div>
      </div>

      {/* Main Showcase Layout: Left Grid + Right Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Hero Selection Roster Grid (5 Cols) */}
        <div className="lg:col-span-5 bg-[#0a0d18]/85 border border-purple-500/30 p-4 rounded-3xl backdrop-blur-2xl shadow-[0_0_40px_rgba(124,58,237,0.2)] flex flex-col h-[580px]">
          <div className="text-xs font-black text-purple-300 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>DAFTAR HERO ({filteredHeroes.length})</span>
            <span className="text-[10px] text-amber-400 font-bold">PILIH HERO UNTUK DETAIL</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 overflow-y-auto pr-1 flex-1 scrollbar-thin">
            {filteredHeroes.map((hero) => {
              const isSelected = selectedHero.id === hero.id;
              const hexColor = `#${hero.c1.toString(16).padStart(6, '0')}`;
              const portraitUrl = portraits[hero.id];

              return (
                <div
                  key={hero.id}
                  onClick={() => setSelectedHero(hero)}
                  style={{ borderColor: isSelected ? '#f5c443' : undefined }}
                  className={`relative p-2 rounded-2xl cursor-pointer flex flex-col items-center justify-center transition-all group ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#f5c443]/20 via-[#161c32] to-[#0a0d18] border-2 shadow-[0_0_20px_rgba(245,196,67,0.4)] scale-[1.04] z-10'
                      : 'bg-[#12172a]/80 border border-purple-500/20 hover:border-purple-400 hover:scale-[1.02]'
                  }`}
                >
                  {/* Hero 3D Portrait / Avatar */}
                  <div
                    className="relative w-14 h-14 rounded-full overflow-hidden mb-1 flex items-center justify-center border shadow-md transition-transform group-hover:scale-110"
                    style={{ borderColor: hexColor }}
                  >
                    {portraitUrl ? (
                      <img
                        src={portraitUrl}
                        alt={hero.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center font-black text-lg text-white"
                        style={{ backgroundColor: hexColor }}
                      >
                        {hero.name[0]}
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 bg-[#0a0d18] text-[9px] p-0.5 rounded-full">
                      {ROLE_ICON[hero.roles[0]] || '⚔️'}
                    </span>
                  </div>

                  <div className="font-extrabold text-xs text-white truncate max-w-full">
                    {hero.name}
                  </div>
                  <div className="text-[9px] font-bold text-purple-300/80">
                    {hero.roles[0]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Hero Showcase Panel (7 Cols) */}
        <div className="lg:col-span-7 bg-[#0a0d18]/85 border border-purple-500/30 p-6 rounded-3xl backdrop-blur-2xl shadow-[0_0_50px_rgba(124,58,237,0.3)] flex flex-col justify-between cosmic-card-glow min-h-[580px]">
          {/* Header Info with Hero Avatar, Name & Voice Player */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-500/20 pb-4">
            <div className="flex items-center gap-4">
              <div
                className="w-20 h-20 rounded-2xl p-1 bg-gradient-to-br from-purple-500 via-[#f5c443] to-cyan-500 shadow-[0_0_25px_rgba(245,196,67,0.5)] flex-shrink-0 animate-float-logo"
              >
                <div className="w-full h-full rounded-[14px] bg-[#0b0f19] overflow-hidden flex items-center justify-center">
                  {portraits[selectedHero.id] ? (
                    <img
                      src={portraits[selectedHero.id]}
                      alt={selectedHero.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-black text-amber-400">
                      {selectedHero.name[0]}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015] tracking-wider">
                    {selectedHero.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f5c443]/20 border border-[#f5c443]/40 text-[#f5c443] font-black text-[10px]">
                    {selectedHero.gender === 'F' ? '♀ HERO' : '♂ HERO'}
                  </span>
                </div>
                <div className="text-xs font-bold text-cyan-300 mt-0.5">
                  {lore.title}
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  {selectedHero.roles.map((r) => (
                    <span
                      key={r}
                      className="px-2.5 py-0.5 rounded-md bg-[#12172a] border border-purple-500/30 text-purple-200 font-extrabold text-[10px] flex items-center gap-1"
                    >
                      <span>{ROLE_ICON[r] || '⚔️'}</span>
                      <span>{r}</span>
                    </span>
                  ))}
                  <span className="px-2.5 py-0.5 rounded-md bg-[#12172a] border border-amber-500/30 text-amber-300 font-extrabold text-[10px] uppercase">
                    🗡️ {selectedHero.weapon}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons: Voice Quote + Use Hero for Game */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => playHeroVoice(selectedHero)}
                className="px-3.5 py-2 rounded-xl bg-[#12172a] border border-purple-400/40 hover:border-amber-400 text-purple-200 hover:text-white font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>🔊</span> SUARA HERO
              </button>

              {onSelectHeroForGame && (
                <button
                  onClick={() => onSelectHeroForGame(selectedHero.id)}
                  className={`px-4 py-2 rounded-xl font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-lg ${
                    activeHeroId === selectedHero.id
                      ? 'bg-emerald-500 text-black border border-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                      : 'bg-gradient-to-r from-[#f5c443] to-[#d4971c] text-[#1a1306] border border-amber-300 hover:scale-105'
                  }`}
                >
                  <span>{activeHeroId === selectedHero.id ? '✓' : '⚔️'}</span>
                  <span>{activeHeroId === selectedHero.id ? 'HERO AKTIF' : 'PAKAI HERO INI'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Lore & Quote */}
          <div className="my-3 p-3.5 rounded-2xl bg-[#12172a]/90 border border-purple-500/20 text-xs italic text-amber-200/90 leading-relaxed shadow-inner">
            "{lore.quote}"
            <div className="text-[11px] not-italic text-purple-200/80 mt-1 font-sans">
              {lore.story}
            </div>
          </div>

          {/* Stats Bar Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-2">
            <div className="p-2.5 rounded-xl bg-[#12172a]/90 border border-red-500/30 text-center">
              <div className="text-[10px] font-bold text-red-400 uppercase">HP DARAH</div>
              <div className="text-sm font-black text-white">{stats.hp}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#12172a]/90 border border-amber-500/30 text-center">
              <div className="text-[10px] font-bold text-amber-400 uppercase">ATK DAMAGE</div>
              <div className="text-sm font-black text-white">{stats.atk}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#12172a]/90 border border-cyan-500/30 text-center">
              <div className="text-[10px] font-bold text-cyan-400 uppercase">KECEPATAN</div>
              <div className="text-sm font-black text-white">{stats.speed.toFixed(1)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#12172a]/90 border border-purple-500/30 text-center">
              <div className="text-[10px] font-bold text-purple-400 uppercase">JANGKAUAN</div>
              <div className="text-sm font-black text-white">{stats.range.toFixed(1)}m</div>
            </div>
          </div>

          {/* Hero Skills Grid (Q, W, E, R) */}
          <div className="mt-2">
            <div className="text-xs font-black text-[#f5c443] uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
              <span>⚡</span> SKILL & KEMAMPUAN HERO
            </div>

            {skills ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { key: 'q', label: 'SKILL 1 (Q)', data: skills.q },
                  { key: 'w', label: 'SKILL 2 (W)', data: skills.w },
                  { key: 'e', label: 'SKILL 3 (E)', data: skills.e },
                  { key: 'r', label: 'ULTIMATE (R)', data: skills.r, isUlt: true },
                ].map(({ key, label, data, isUlt }) => (
                  <div
                    key={key}
                    className={`p-3 rounded-2xl border transition-all ${
                      isUlt
                        ? 'bg-gradient-to-r from-amber-950/40 via-[#12172a] to-purple-950/40 border-amber-500/40'
                        : 'bg-[#12172a]/90 border-purple-500/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{data.icon}</span>
                        <div>
                          <div className="font-extrabold text-xs text-white">
                            {data.name}
                          </div>
                          <div className="text-[9px] font-bold text-amber-400">
                            {label}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-bold text-cyan-300 block">
                          💧 {data.mp} MP
                        </span>
                        <span className="text-[9px] font-bold text-purple-300 block">
                          ⏱️ {data.cd}s CD
                        </span>
                      </div>
                    </div>
                    <div className="text-[10px] text-purple-200/80 leading-tight mt-1">
                      {data.desc}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#12172a] text-xs text-gray-400">
                Detail skill standar arena 3D.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
