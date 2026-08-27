'use client';

import React from 'react';
import { EQUIPMENT_ITEMS, EquipmentItem } from '../../lib/data/itemsData';

interface ShopModalProps {
  isOpen: boolean;
  playerGold: number;
  onClose: () => void;
  onBuyItem: (item: EquipmentItem) => void;
}

export default function ShopModal({ isOpen, playerGold, onClose, onBuyItem }: ShopModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 pointer-events-auto">
      <div className="bg-[#0b0f19] border-2 border-[#273046] rounded-2xl w-full max-w-lg p-6 shadow-2xl relative text-white">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#273046] pb-3 mb-4">
          <h3 className="text-lg font-black text-[#f5c443] tracking-widest flex items-center gap-2">
            🛒 ARMORY & ITEM SHOP
          </h3>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-[#f5c443]">Gold: 🪙 {playerGold}</span>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white font-black text-xl px-2 py-0.5 rounded-lg bg-white/5 border border-white/10"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Equipment Items Grid */}
        <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
          {EQUIPMENT_ITEMS.map((item) => {
            const canAfford = playerGold >= item.price;
            return (
              <div
                key={item.id}
                className="bg-[#121620] border border-[#273046] rounded-xl p-3 flex flex-col justify-between hover:border-[#f5c443] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-xs font-black text-[#f5c443]">🪙 {item.price}</span>
                  </div>
                  <h4 className="font-extrabold text-xs text-white mb-1">{item.name}</h4>
                  <p className="text-[10px] text-gray-400 leading-snug">{item.desc}</p>
                </div>
                <button
                  disabled={!canAfford}
                  onClick={() => onBuyItem(item)}
                  className={`mt-3 w-full py-1.5 rounded-lg text-xs font-black tracking-wider transition-all ${
                    canAfford
                      ? 'bg-gradient-to-r from-[#f5c443] to-[#b8891d] text-[#1a1306] shadow-md active:scale-95 cursor-pointer'
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                  }`}
                >
                  {canAfford ? 'PURCHASE' : 'NOT ENOUGH GOLD'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
