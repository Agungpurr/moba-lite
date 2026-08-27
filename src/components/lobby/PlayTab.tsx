'use client';

import React, { useEffect, useState } from 'react';
import { GAME_MODES, GameModeOption } from './ModeSelect';
import { STAGES_DATA, StageOption } from '../../lib/engine/stagesData';

interface PlayTabProps {
  onStartMatch: (mode: string, stageId: number) => void;
}

export default function PlayTab({ onStartMatch }: PlayTabProps) {
  const [selectedMode, setSelectedMode] = useState<GameModeOption>(GAME_MODES[2]); // Default 5v5
  const [selectedStage, setSelectedStage] = useState<StageOption>(STAGES_DATA[0]); // Default Stage 1
  const [maxUnlockedStage, setMaxUnlockedStage] = useState<number>(6);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTimer, setSearchTimer] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('arena_clash_max_stage');
      if (saved) {
        setMaxUnlockedStage(Math.max(6, parseInt(saved, 10) || 6));
      } else {
        localStorage.setItem('arena_clash_max_stage', '6');
        setMaxUnlockedStage(6);
      }
    } catch (e) {
      setMaxUnlockedStage(6);
    }
  }, []);

  const handleMatchmaking = () => {
    setIsSearching(true);
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setSearchTimer(count);
      if (count >= 3) {
        clearInterval(interval);
        setIsSearching(false);
        onStartMatch(selectedMode.id, selectedStage.id);
      }
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col items-center p-6 text-white overflow-y-auto select-none">
      {/* Header Banner */}
      <div className="text-center mb-6 max-w-xl">
        <span className="text-xs font-black tracking-widest text-[#f5c443] px-3 py-1 rounded-full bg-[#f5c443]/10 border border-[#f5c443]/30 uppercase">
          CAMPAIGN & RANKED ARENA
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-wider text-white mt-3">
          PERSIAPAN PERTANDINGAN
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-1">
          Pilih mode game & tingkat kesulitan Stage Arena untuk memulai pertempuran 3D!
        </p>
      </div>

      {/* 1. Mode Selection Section */}
      <div className="max-w-4xl w-full mb-6">
        <h3 className="text-xs font-black tracking-widest text-[#f5c443] uppercase mb-3 flex items-center gap-2">
          <span>⚔️</span>
          <span>1. PILIH MODE GAME</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GAME_MODES.map((mode) => {
            const isSelected = selectedMode.id === mode.id;
            return (
              <div
                key={mode.id}
                onClick={() => setSelectedMode(mode)}
                className={`relative bg-[#0b0f19ee] border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-[1.01] shadow-lg flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#f5c443] shadow-[0_0_20px_#f5c44344] bg-[#121828]'
                    : 'border-[#273046] hover:border-[#405075]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="w-10 h-10 rounded-lg bg-[#161f30] border border-[#273046] flex items-center justify-center text-xl">
                      {mode.icon}
                    </div>
                    <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded bg-[#f5c443]/20 border border-[#f5c443] text-[#f5c443]">
                      {mode.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-white mb-1">{mode.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{mode.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Stage & Difficulty Selection Section */}
      <div className="max-w-4xl w-full mb-8">
        <h3 className="text-xs font-black tracking-widest text-[#00e5ff] uppercase mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span>🗺️</span>
            <span>2. PILIH STAGE ARENA & TINGKAT KESULITAN (STAGE 1 - 6)</span>
          </span>
          <span className="text-[11px] text-gray-400 font-semibold">
            Stage Terbuka: <b className="text-[#f5c443]">{maxUnlockedStage} / 6</b>
          </span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {STAGES_DATA.map((st) => {
            const isUnlocked = st.id <= maxUnlockedStage;
            const isSelected = selectedStage.id === st.id;

            return (
              <div
                key={st.id}
                onClick={() => {
                  if (isUnlocked) setSelectedStage(st);
                }}
                className={`relative border-2 rounded-xl p-4 transition-all duration-200 shadow-md flex flex-col justify-between ${
                  !isUnlocked
                    ? 'opacity-50 cursor-not-allowed bg-[#080b12] border-gray-800'
                    : isSelected
                    ? 'cursor-pointer border-[#00e5ff] shadow-[0_0_22px_#00e5ff55] bg-[#0c1828]'
                    : 'cursor-pointer border-[#273046] hover:border-[#405075] bg-[#0b0f19ee]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl">{st.icon}</span>
                    {isUnlocked ? (
                      <span
                        className="text-[9px] font-black tracking-wider px-2 py-0.5 rounded text-black"
                        style={{ backgroundColor: st.color }}
                      >
                        {st.diffLabel}
                      </span>
                    ) : (
                      <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded bg-red-950/80 border border-red-500/50 text-red-400 flex items-center gap-1">
                        <span>🔒</span>
                        <span>LOCKED</span>
                      </span>
                    )}
                  </div>

                  <h5 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>STAGE {st.id}:</span>
                    <span style={{ color: st.color }}>{st.name}</span>
                  </h5>
                  <p className="text-[10px] text-gray-400 font-semibold mb-2">{st.subtitle}</p>
                  <p className="text-[11px] text-gray-300 leading-snug">{st.desc}</p>
                </div>

                {isSelected && isUnlocked && (
                  <div className="mt-3 pt-2 border-t border-[#00e5ff]/20 flex items-center justify-between text-[11px] text-[#00e5ff] font-bold">
                    <span>✔ Stage Terpilih</span>
                    <span>AI Stats: x{st.multiplier}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Matchmaking Button */}
      {isSearching ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full border-4 border-[#f5c443] border-t-transparent animate-spin flex items-center justify-center">
            <span className="text-xs font-black text-[#f5c443]">{searchTimer}s</span>
          </div>
          <p className="text-sm font-black text-[#f5c443] tracking-widest animate-pulse">
            MEMPERSIAPKAN ARENA STAGE {selectedStage.id}...
          </p>
        </div>
      ) : (
        <button
          onClick={handleMatchmaking}
          className="px-12 py-4 rounded-2xl bg-gradient-to-r from-[#f5c443] via-[#e6b12b] to-[#b8891d] text-[#1a1306] font-black text-base tracking-widest shadow-[0_0_30px_#f5c44388] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-3"
        >
          <span>⚔️</span>
          <span>MASUK ARENA STAGE {selectedStage.id} →</span>
        </button>
      )}
    </div>
  );
}

