'use client';

import React from 'react';
import MOBAArena from './MOBAArena';
import { Hero } from '../../lib/data/heroesData';

interface GameCanvasProps {
  playerHero: Hero;
  selectedMode: string;
  onEndGame: () => void;
}

export default function GameCanvas({ playerHero, selectedMode, onEndGame }: GameCanvasProps) {
  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#050608]">
      {/* Floating Exit/Lobby Navigation Button */}
      <button
        onClick={onEndGame}
        className="fixed top-2.5 left-3 z-50 px-3.5 py-1.5 rounded-lg bg-[#0b0f19ee] border border-[#273046] text-[#f5c443] text-xs font-black tracking-wider shadow-2xl hover:bg-[#161f33] active:scale-95 transition-all pointer-events-auto"
      >
        ← LOBBY MENU
      </button>

      {/* 100% Native React TSX MOBA Engine */}
      <MOBAArena
        playerHero={playerHero}
        selectedMode={selectedMode}
        onEndGame={onEndGame}
      />
    </div>
  );
}
