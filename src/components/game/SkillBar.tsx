'use client';

import React, { useState } from 'react';
import { HeroSkills, SkillInfo } from '../../lib/data/heroesData';

interface SkillBarProps {
  skills: HeroSkills;
  cooldowns: { q: number; w: number; e: number; r: number };
  onCastSkill: (skillKey: 'q' | 'w' | 'e' | 'r') => void;
  onBasicAttack: () => void;
}

export default function SkillBar({ skills, cooldowns, onCastSkill, onBasicAttack }: SkillBarProps) {
  const [activeTooltip, setActiveTooltip] = useState<SkillInfo | null>(null);

  const renderSkillButton = (key: 'q' | 'w' | 'e' | 'r', keyName: string) => {
    const info = skills[key];
    const cd = cooldowns[key];
    const isReady = cd <= 0;

    return (
      <div
        key={key}
        onMouseEnter={() => setActiveTooltip(info)}
        onMouseLeave={() => setActiveTooltip(null)}
        onClick={() => onCastSkill(key)}
        className={`relative w-14 h-14 rounded-xl bg-gradient-radial from-[#222b40] to-[#0c101a] border-2 cursor-pointer overflow-hidden flex flex-col items-center justify-center text-2xl shadow-lg transition-transform active:scale-92 ${
          isReady ? 'border-[#f5c443] shadow-[0_0_12px_#f5c44366]' : 'border-[#273046]'
        }`}
      >
        <span className="key absolute top-0.5 left-1 text-[10px] text-[#f5c443] font-black drop-shadow">{keyName}</span>
        <span>{info.icon}</span>
        <span className="skillNameLabel text-[8px] text-[#bbb] absolute bottom-0.5 left-1 font-bold whitespace-nowrap max-w-[48px] overflow-hidden text-ellipsis">
          {info.name}
        </span>
        <span className="mpCost absolute bottom-0.5 right-1 text-[9px] text-[#70b5ff] font-extrabold">{info.mp}</span>
        {!isReady && (
          <div className="cd absolute inset-0 bg-black/80 flex items-center justify-center text-lg font-black text-white backdrop-blur-[1px]">
            {Math.ceil(cd)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed bottom-2.5 right-36 z-20 flex items-end gap-2.5 pointer-events-auto">
      {/* Skill Tooltip Overlay */}
      {activeTooltip && (
        <div className="absolute bottom-20 right-0 w-56 bg-[#0a0e18f2] border border-[#f5c443] rounded-xl p-2.5 text-xs text-[#ddd] shadow-2xl pointer-events-none z-40">
          <h4 className="text-[#f5c443] font-bold text-sm mb-1 flex justify-between">
            <span>{activeTooltip.icon} {activeTooltip.name}</span>
            <span className="text-[10px] text-[#70b5ff]">{activeTooltip.mp} MP</span>
          </h4>
          <p className="text-[#b0b8c8] text-[11px] leading-snug">{activeTooltip.desc}</p>
        </div>
      )}

      {/* Skill Buttons Q W E R */}
      <div className="flex gap-2">
        {renderSkillButton('q', 'Q')}
        {renderSkillButton('w', 'W')}
        {renderSkillButton('e', 'E')}
        {renderSkillButton('r', 'R')}
      </div>

      {/* Basic Attack Button */}
      <div
        id="attackBtn"
        onClick={onBasicAttack}
        className="relative w-16 h-16 rounded-full bg-gradient-radial from-[#f5c443] to-[#a87c18] border-4 border-[#ffe89e] cursor-pointer overflow-hidden flex flex-col items-center justify-center shadow-[0_0_16px_#f5c44388] active:scale-90 transition-transform flex-shrink-0"
      >
        <span className="icon text-3xl filter drop-shadow">⚔️</span>
        <span className="keyHint absolute bottom-0.5 text-[8px] font-black text-[#1a1306] bg-white/90 px-1 rounded tracking-wide">
          SPACE
        </span>
      </div>
    </div>
  );
}
