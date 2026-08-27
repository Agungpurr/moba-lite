export interface EquipmentItem {
  id: string;
  name: string;
  price: number;
  icon: string;
  stats: {
    atk?: number;
    hp?: number;
    mp?: number;
    def?: number;
    speed?: number;
    lifesteal?: number;
  };
  desc: string;
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  { id: 'demon_blade', name: 'Demon Blade', price: 750, icon: '⚔️', stats: { atk: 35, lifesteal: 12 }, desc: '+35 ATK, +12% Lifesteal.' },
  { id: 'guardian_armor', name: 'Guardian Armor', price: 900, icon: '🛡️', stats: { hp: 400, def: 25 }, desc: '+400 HP, +25 Armor.' },
  { id: 'arcane_boots', name: 'Arcane Boots', price: 450, icon: '👢', stats: { speed: 1.5, mp: 150 }, desc: '+1.5 Speed, +150 MP.' },
  { id: 'holy_crystal', name: 'Holy Crystal', price: 1200, icon: '🔮', stats: { atk: 60, mp: 300 }, desc: '+60 Magic ATK, +300 MP.' },
  { id: 'bloodthirst_axe', name: 'Bloodthirst Axe', price: 1100, icon: '🪓', stats: { atk: 45, lifesteal: 20 }, desc: '+45 ATK, +20% Lifesteal.' },
  { id: 'immortality', name: 'Immortality Shield', price: 1500, icon: '🌟', stats: { hp: 600, def: 40 }, desc: '+600 HP, +40 Armor. Grants revive upon death.' },
];
