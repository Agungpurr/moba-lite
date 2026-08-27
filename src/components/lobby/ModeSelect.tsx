'use client';

import React from 'react';

export interface GameModeOption {
  id: '1v1' | '3v3' | '5v5' | 'custom';
  title: string;
  badge: string;
  icon: string;
  desc: string;
}

export const GAME_MODES: GameModeOption[] = [
  { id: '1v1', title: 'SOLO DUEL (1v1)', badge: 'FAST DUEL', icon: '⚔️', desc: 'Pertarungan 1v1 cepat 1 Lane dengan Spawning Minion & 1 Tower Utama.' },
  { id: '3v3', title: 'BRAWL ARENA (3v3)', badge: 'TEAM BRAWL', icon: '🔥', desc: 'Pertempuran 3v3 sengit di 1 Mid Lane luas dengan Jungle Creeps & Boss Lord.' },
  { id: '5v5', title: 'CLASSIC MOBA (5v5)', badge: '5v5 CLASSIC', icon: '🏰', desc: 'Pengalaman MOBA Penuh 3 Lane, 6 Tower, Base Crystal, Jungle Monsters & Boss Lord.' },
  { id: 'custom', title: 'CUSTOM BATTLE', badge: 'SANDBOX', icon: '⚙️', desc: 'Atur jumlah hero bot, AI difficulty, gold instan, & bebas bereksperimen skill hero.' },
];

interface ModeSelectProps {
  selectedMode: string | null;
  onSelectMode: (mode: GameModeOption) => void;
  onNextToHeroSelect: () => void;
}

export default function ModeSelect({ selectedMode, onSelectMode, onNextToHeroSelect }: ModeSelectProps) {
  return (
    <div className="fixed inset-0 z-40 bg-[#050608] flex flex-col items-center justify-center p-6 text-white select-none">
      {/* Title Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black tracking-widest text-[#f5c443] drop-shadow-[0_0_20px_#f5c44399]">
          ARENA CLASH
        </h1>
        <p className="text-xs md:text-sm text-gray-400 font-bold tracking-widest mt-1">
          MINI MOBA 3D — NEXT.JS MODULAR EDITION
        </p>
      </div>

      {/* Mode Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mb-8">
        {GAME_MODES.map((mode) => {
          const isSelected = selectedMode === mode.id;
          return (
            <div
              key={mode.id}
              onClick={() => onSelectMode(mode)}
              className={`relative bg-[#0b0f19] border-2 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.02] shadow-xl flex flex-col justify-between ${
                isSelected ? 'border-[#f5c443] shadow-[0_0_25px_#f5c44366] bg-[#121828]' : 'border-[#273046] hover:border-gray-500'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-3xl">{mode.icon}</span>
                  <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded-md bg-[#f5c443]/20 border border-[#f5c443] text-[#f5c443]">
                    {mode.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white mb-1">{mode.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{mode.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Next Button */}
      <button
        disabled={!selectedMode}
        onClick={onNextToHeroSelect}
        className={`px-10 py-3.5 rounded-xl font-black tracking-widest text-sm transition-all ${
          selectedMode
            ? 'bg-gradient-to-r from-[#f5c443] to-[#b8891d] text-[#1a1306] shadow-[0_0_20px_#f5c44388] hover:scale-105 cursor-pointer'
            : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
        }`}
      >
        LANJUT KE PILIH HERO ➔
      </button>
    </div>
  );
}
