'use client';

import React, { useState } from 'react';
import { UserProfile } from '../auth/AuthScreen';

interface ShopItem {
  id: string;
  name: string;
  category: 'HERO' | 'SKIN' | 'CHEST' | 'GEAR';
  priceGold?: number;
  priceDiamonds?: number;
  icon: string;
  badge?: string;
  desc: string;
}

const SHOP_ITEMS: ShopItem[] = [
  { id: 'h_zepher', name: 'Zepher (Azure Sage)', category: 'HERO', priceGold: 32000, priceDiamonds: 599, icon: '🔮', badge: 'POPULAR', desc: 'Hero Mage pengendali rune sihir air Aurenis.' },
  { id: 'h_zain', name: 'Zain (Shadow Blade)', category: 'HERO', priceGold: 32000, priceDiamonds: 599, icon: '🗡️', badge: 'TOP ASSASSIN', desc: 'Assassin cepat penghancur lini belakang musuh.' },
  { id: 'h_kestrel', name: 'Kestrel (Wind Sniper)', category: 'HERO', priceGold: 24000, priceDiamonds: 499, icon: '🏹', desc: 'Marksman jarak jauh dengan critical attack tinggi.' },
  { id: 's_zepher_cyber', name: 'Skin: Cyber Mage Zepher', category: 'SKIN', priceDiamonds: 899, icon: '✨', badge: 'EPIC SKIN', desc: 'Efek skill neon sci-fi & voiceover eksklusif.' },
  { id: 's_zain_demon', name: 'Skin: Demon Slayer Zain', category: 'SKIN', priceDiamonds: 1089, icon: '🔥', badge: 'LEGEND SKIN', desc: 'Model 3D naga merah & efek aura menyala.' },
  { id: 'c_mythic_box', name: 'Peti Harta Mythic', category: 'CHEST', priceGold: 5000, priceDiamonds: 120, icon: '📦', badge: 'HOT', desc: 'Dapatkan kesempatan meraih 10,000 Gold atau Hero Permanen!' },
  { id: 'g_demon_blade', name: 'Gear: Demon Blade', category: 'GEAR', priceGold: 2500, icon: '⚔️', desc: '+35 ATK, +12% Lifesteal.' },
  { id: 'g_holy_crystal', name: 'Gear: Holy Crystal', category: 'GEAR', priceGold: 3000, icon: '💎', desc: '+60 Magic ATK, +300 MP.' },
];

interface ShopTabProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export default function ShopTab({ user, onUpdateUser }: ShopTabProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'HERO' | 'SKIN' | 'CHEST' | 'GEAR'>('ALL');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleBuy = (item: ShopItem, currency: 'GOLD' | 'DIAMONDS') => {
    if (currency === 'GOLD') {
      if (!item.priceGold) return;
      if (user.gold < item.priceGold) {
        showToast('❌ Gold tidak cukup!');
        return;
      }
      onUpdateUser({
        ...user,
        gold: user.gold - item.priceGold,
      });
      showToast(`🎉 Berhasil membeli ${item.name} seharga ${item.priceGold.toLocaleString()} Gold!`);
    } else {
      if (!item.priceDiamonds) return;
      if (user.diamonds < item.priceDiamonds) {
        showToast('❌ Diamond tidak cukup!');
        return;
      }
      onUpdateUser({
        ...user,
        diamonds: user.diamonds - item.priceDiamonds,
      });
      showToast(`🎉 Berhasil membeli ${item.name} seharga ${item.priceDiamonds} Diamond!`);
    }
  };

  const filteredItems = SHOP_ITEMS.filter(
    (item) => activeCategory === 'ALL' || item.category === activeCategory
  );

  return (
    <div className="flex-1 flex flex-col p-6 text-white overflow-y-auto select-none relative">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0c1220ee] border-2 border-[#f5c443] shadow-[0_0_25px_#f5c44366] text-xs font-black text-white animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* Shop Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 border-b border-[#273046] pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#f5c443] tracking-widest flex items-center gap-2">
            <span>🛒</span> TOKO HERO & ITEM (SHOP)
          </h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">
            Gunakan Gold & Diamond kamu untuk membuka Hero baru, Skin Epic, dan Gear Pack!
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto bg-[#101622] p-1 rounded-xl border border-[#273046]">
          {(['ALL', 'HERO', 'SKIN', 'CHEST', 'GEAR'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${
                activeCategory === cat
                  ? 'bg-[#f5c443] text-[#1a1306]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto w-full">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#0b0f19ee] border-2 border-[#273046] hover:border-[#f5c443] rounded-2xl p-4 flex flex-col justify-between transition-all hover:scale-[1.02] shadow-xl relative"
          >
            {item.badge && (
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-[#f5c443]/20 border border-[#f5c443] text-[#f5c443] font-black text-[9px]">
                {item.badge}
              </span>
            )}

            <div>
              <div className="w-16 h-16 rounded-2xl bg-[#121828] border border-[#273046] flex items-center justify-center text-3xl mb-3">
                {item.icon}
              </div>
              <h3 className="font-extrabold text-sm text-white">{item.name}</h3>
              <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#273046] flex gap-2">
              {item.priceGold && (
                <button
                  onClick={() => handleBuy(item, 'GOLD')}
                  className="flex-1 py-2 rounded-xl bg-[#162032] border border-[#273046] hover:border-[#f5c443] font-black text-xs text-[#f5c443] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <span>🪙</span> {item.priceGold.toLocaleString()}
                </button>
              )}
              {item.priceDiamonds && (
                <button
                  onClick={() => handleBuy(item, 'DIAMONDS')}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-[#3aa0e0]/20 to-[#121828] border border-[#3aa0e0] hover:brightness-125 font-black text-xs text-[#70c9ff] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <span>💎</span> {item.priceDiamonds}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
