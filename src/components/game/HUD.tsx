'use client';

import React from 'react';
import { Hero } from '../../lib/data/heroesData';

interface HUDProps {
  playerHero: Hero;
  matchTime: number;
  blueKills: number;
  redKills: number;
  playerHp: number;
  maxHp: number;
  playerMp: number;
  maxMp: number;
  playerExp: number;
  maxExp: number;
  playerLevel: number;
  playerGold: number;
  killfeedMessages: string[];
  announcerMessage: string | null;
  onOpenShop: () => void;
}

export default function HUD({
  playerHero,
  matchTime,
  blueKills,
  redKills,
  playerHp,
  maxHp,
  playerMp,
  maxMp,
  playerExp,
  maxExp,
  playerLevel,
  playerGold,
  killfeedMessages,
  announcerMessage,
  onOpenShop,
}: HUDProps) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const hpPct = Math.max(0, Math.min(100, (playerHp / maxHp) * 100));
  const mpPct = Math.max(0, Math.min(100, (playerMp / maxMp) * 100));
  const expPct = Math.max(0, Math.min(100, (playerExp / maxExp) * 100));

  return (
    <div id="hud" className="fixed inset-0 pointer-events-none z-10 text-white">
      {/* Top Bar Scoreboard */}
      <div
        id="topbar"
        className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-[#0b0f19ee] border border-[#273046] border-t-0 px-5 py-2 rounded-b-2xl font-bold tracking-wider text-xs shadow-2xl pointer-events-auto cursor-pointer"
      >
        <div className="side flex items-center gap-1.5 text-[#3aa0e0] drop-shadow-[0_0_8px_#3aa0e099]">
          <span>BLUE</span> <span className="num text-sm">{blueKills}</span>
        </div>
        <div id="timer" className="text-[#f5c443] text-sm font-extrabold min-w-[48px] text-center num">
          {formatTime(matchTime)}
        </div>
        <div className="side flex items-center gap-1.5 text-[#e0463a] drop-shadow-[0_0_8px_#e0463a99]">
          <span className="num text-sm">{redKills}</span> <span>RED</span>
        </div>
      </div>

      {/* Killfeed Notifications */}
      <div id="killfeed" className="absolute top-14 right-3.5 w-60 flex flex-col gap-1 items-end">
        {killfeedMessages.map((msg, idx) => (
          <div key={idx} className="killMsg">
            {msg}
          </div>
        ))}
      </div>

      {/* Announcer Banner */}
      {announcerMessage && (
        <div
          id="announcerBanner"
          className="absolute top-32 left-1/2 -translate-x-1/2 text-xl font-black tracking-widest px-6 py-2 rounded-xl bg-gradient-radial from-[#1a2032ee] to-[#080b12ee] border-2 border-[#f5c443] text-[#f5c443] drop-shadow-[0_0_12px_#f5c443] transition-all duration-300"
        >
          {announcerMessage}
        </div>
      )}

      {/* Bottom HUD Left: Stats & Status */}
      <div className="absolute bottom-2.5 left-0 right-0 flex justify-between items-end px-3">
        <div id="leftStats" className="bg-[#0b0f19ee] border border-[#273046] rounded-xl p-2 w-48 pointer-events-auto shadow-2xl">
          <div className="flex items-center mb-1">
            <span id="levelBadge" className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#f5c443] text-[#1a1306] font-black text-[10px] mr-1.5 border border-white/25">
              {playerLevel}
            </span>
            <span id="heroNameTag" className="text-xs font-extrabold tracking-wider text-white">
              {playerHero.name}
            </span>
          </div>

          {/* HP Bar */}
          <div className="barRow mb-1">
            <div className="barLabel text-[9px] tracking-wider text-[#9aa] flex justify-between font-bold">
              <span>HP</span> <span className="num">{Math.round(playerHp)} / {maxHp}</span>
            </div>
            <div className="barBg h-2 rounded-md bg-[#121620] border border-black/50 overflow-hidden">
              <div className="barFill h-full bg-gradient-to-r from-[#3ecb5f] to-[#1d8c38] transition-all duration-150" style={{ width: `${hpPct}%` }} />
            </div>
          </div>

          {/* MP Bar */}
          <div className="barRow mb-1">
            <div className="barLabel text-[9px] tracking-wider text-[#9aa] flex justify-between font-bold">
              <span>MP</span> <span className="num">{Math.round(playerMp)} / {maxMp}</span>
            </div>
            <div className="barBg h-2 rounded-md bg-[#121620] border border-black/50 overflow-hidden">
              <div className="barFill h-full bg-gradient-to-r from-[#3aa0e0] to-[#1a5c8c] transition-all duration-150" style={{ width: `${mpPct}%` }} />
            </div>
          </div>

          {/* EXP Bar */}
          <div className="barRow">
            <div className="barBg h-1.5 rounded-md bg-[#121620] border border-black/50 overflow-hidden">
              <div className="barFill h-full bg-gradient-to-r from-[#f5c443] to-[#8a6a1f] transition-all duration-150" style={{ width: `${expPct}%` }} />
            </div>
          </div>
        </div>

        {/* Right Panel: Gold & Shop */}
        <div id="rightPanel" className="bg-[#0b0f19ee] border border-[#273046] rounded-xl p-2 w-28 text-right pointer-events-auto shadow-2xl">
          <div className="text-xs font-black text-[#f5c443] tracking-wide">
            🪙 <span className="num">{playerGold}</span>
          </div>
          <button
            id="shopBtn"
            onClick={onOpenShop}
            className="mt-1 w-full bg-gradient-to-b from-[#f5c443] to-[#b8891d] text-[#1a1306] font-black text-[11px] py-1 px-2 rounded-md cursor-pointer tracking-wider shadow-md active:scale-95 transition-transform"
          >
            BAG / SHOP
          </button>
        </div>
      </div>
    </div>
  );
}
