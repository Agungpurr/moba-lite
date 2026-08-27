/* =========================================================
   ARENA CLASH — Heroes Module (heroes.js)
   Roster Data, Skill Definitions, 3D Hero Builders & FX
========================================================= */

// ---------------- Hero Roles & Base Multipliers ----------------
const ROLE_ICON = { Tank:'🛡️', Fighter:'⚔️', Assassin:'🗡️', Mage:'🔮', Marksman:'🏹', Support:'✚' };
const ROLE_STATS = {
  Tank:     { hp:1.65, atk:0.75, speed:0.85, range:2.6, scale:1.25 },
  Fighter:  { hp:1.15, atk:1.00, speed:1.00, range:2.4, scale:1.05 },
  Assassin: { hp:0.82, atk:1.30, speed:1.25, range:2.2, scale:0.95 },
  Mage:     { hp:0.80, atk:1.15, speed:0.95, range:7.8, scale:0.95 },
  Marksman: { hp:0.80, atk:1.20, speed:1.00, range:9.2, scale:0.95 },
  Support:  { hp:0.92, atk:0.65, speed:1.00, range:6.5, scale:0.95 },
};

// ---------------- 22 Unique Hero Roster ----------------
const HEROES = [
  // 4 Main Elemental Leaders (Placed At The Beginning)
  { id:'zepher',  name:'Zepher',  gender:'M', roles:['Mage'],              c1:0x1b4965, weapon:'sword' },
  { id:'zain',    name:'Zain',    gender:'M', roles:['Assassin','Fighter'],c1:0x06d6a0, weapon:'dualblade' },
  { id:'sitara',  name:'Sitara',  gender:'F', roles:['Support'],           c1:0x2d6a4f, weapon:'staff' },
  { id:'sonya',   name:'Sonya',   gender:'F', roles:['Fighter'],           c1:0xc1121f, weapon:'sword' },
  

  // 4 Eclipse/Void Heroes
  { id:'bryan',   name:'Bryan',   gender:'M', roles:['Mage','Assassin'],   c1:0x5b1a8c, weapon:'sword' },
  { id:'kirana',  name:'Kirana',  gender:'F', roles:['Fighter','Tank'],     c1:0x4a0e4e, weapon:'sword' },
  { id:'shakira', name:'Shakira', gender:'F', roles:['Mage','Support'],    c1:0x3a0050, weapon:'staff' },
  { id:'akira',   name:'Akira',   gender:'M', roles:['Assassin','Fighter'],c1:0x6b1fb3, weapon:'dualblade' },

  // Remaining Original Roster
  { id:'rurik',   name:'Rurik',   gender:'M', roles:['Tank'],              c1:0x5a6b7a, weapon:'mace' },
  { id:'sable',   name:'Sable',   gender:'F', roles:['Assassin'],          c1:0x7a1f3d, weapon:'dagger' },
  { id:'voss',    name:'Voss',    gender:'M', roles:['Fighter'],           c1:0xb5651d, weapon:'sword' },
  { id:'nyra',    name:'Nyra',    gender:'F', roles:['Mage'],              c1:0x6a3ab5, weapon:'staff' },
  { id:'kestrel', name:'Kestrel', gender:'F', roles:['Marksman'],          c1:0x2f9e6b, weapon:'bow' },
  { id:'doran',   name:'Doran',   gender:'M', roles:['Tank','Fighter'],    c1:0x8a8a3a, weapon:'axe' },
  { id:'lira',    name:'Lira',    gender:'F', roles:['Support'],           c1:0xe0c04a, weapon:'orb' },
  { id:'zane',    name:'Zane',    gender:'M', roles:['Assassin','Fighter'],c1:0x2e2e2e, weapon:'dualblade' },
  { id:'mira',    name:'Mira',    gender:'F', roles:['Mage','Support'],    c1:0x3ac0c0, weapon:'staff' },
  { id:'grix',    name:'Grix',    gender:'M', roles:['Marksman'],          c1:0x8a4a1f, weapon:'crossbow' },
  { id:'tessa',   name:'Tessa',   gender:'F', roles:['Fighter'],           c1:0xc03a5a, weapon:'sword' },
  { id:'orin',    name:'Orin',    gender:'M', roles:['Mage'],              c1:0x3a5ac0, weapon:'staff' },
  { id:'vesna',   name:'Vesna',   gender:'F', roles:['Tank','Support'],    c1:0xc4a24a, weapon:'shield' },
  { id:'kade',    name:'Kade',    gender:'M', roles:['Marksman','Assassin'],c1:0x555555, weapon:'bow' },
];

function heroStats(hero){
  const roles = hero.roles;
  const s1 = ROLE_STATS[roles[0]];
  const s2 = roles[1] ? ROLE_STATS[roles[1]] : s1;
  const mix = k => (s1[k]+s2[k])/2;
  return {
    hpMult: mix('hp'), atkMult: mix('atk'), speedMult: mix('speed'),
    range: Math.max(s1.range, s2.range), scale: mix('scale'), primaryRole: roles[0],
  };
}

const BASE_HP=500, BASE_ATK=32, BASE_SPD=6.5, BASE_ATKSPD=1.4;
function heroFinalStats(hero){
  const s = heroStats(hero);
  return {
    hp: Math.round(BASE_HP*s.hpMult), atk: Math.round(BASE_ATK*s.atkMult),
    speed: BASE_SPD*s.speedMult, range: s.range, scale: s.scale, primaryRole: s.primaryRole,
  };
}

// ---------------- 22 Unique Hero Lore & Voice Lines ----------------
const HERO_LORE = {
  zain: {
    title: 'The Gale Shadow (Aegis Isles)',
    quote: 'Angin tidak terlihat, tapi selalu ada. Bayangan adalah tempatku, angin adalah jalanku!',
    story: 'Assassin terhebat dari sekte bayangan Aegis Isles. Bergerak secepat angin dengan belati kembar Wind Edge yang memotong musuh sebelum menyadarinya.',
  },
  sitara: {
    title: 'The Nature\'s Grace (Sylvania)',
    quote: 'Ketika alam tersenyum, dunia akan hidup selamanya. Aku melindungi setiap kehidupan yang dititipkan padaku!',
    story: 'Penjaga hutan suci Sylvania yang terpilih oleh roh alam. Membawa Spirit Blossom Staff untuk menyembuhkan luka sekutu dan mengikat musuh dengan akar bumi.',
  },
  sonya: {
    title: 'The Phoenix Flame Adept (Ignis Dominion)',
    quote: 'Meski dunia diliputi kegelapan, aku akan menjadi api yang tidak akan pernah padam!',
    story: 'Ksatria Valkyrie klan penjaga api suci Ignis Dominion. Menghantam garis depan dengan Phoenix Blade membara dan membakar musuh dalam abu.',
  },
  zepher: {
    title: 'The Azure Rune Sage (Tanah Aurenis)',
    quote: 'Kekuatan sejati bukanlah menghancurkan segalanya, tapi memahami dunia dan melindungi yang lemah!',
    story: 'Strategis jenius pemegang rune sihir air Tanah Aurenis. Mengendalikan Azure Rune Blade untuk mengurung musuh dalam kubah air dan memanggil tombak Leviathan.',
  },
  rurik: {
    title: 'Panglima Pegunungan Utara',
    quote: 'Bumi akan berguncang di bawah langkahku!',
    story: 'Panglima perang bertanduk emas dari suku pegunungan utara. Menggunakan mace raksasa untuk mengendalikan gempa bumi dan melindungi sekutunya di garis depan.',
  },
  sable: {
    title: 'Bayangan Guild Kegelapan',
    quote: 'Bayangan adalah tempat terbaik untuk bersembunyi... dan membunuh.',
    story: 'Pembunuh siluman berpakaian cowl merah gelap. Mampu bergerak tak terlihat di antara bayangan dan menyergap titik lemah musuh dalam sekejap mata.',
  },
  voss: {
    title: 'Ksatria Mahkota Kerajaan Emas',
    quote: 'Pedangku milik kehormatan dan kejayaan!',
    story: 'Prajurit ksatria bersumpah setia pada mahkota emas. Menghantam musuh dengan pedang berapi dan teriakan perang yang membakar semangat.',
  },
  nyra: {
    title: 'Penyihir Agung Arcane',
    quote: 'Sihir bintang purba tidak pernah memaafkan kesalahan.',
    story: 'Master magis bertopi wizard yang menjelajahi kosmos. Memanggil meteor meledak dari luar angkasa dan membekukan musuh dalam gumpalan es abadi.',
  },
  kestrel: {
    title: 'Penjaga Hutan Elven',
    quote: 'Anak panahku tak akan pernah meleset dari jantungmu!',
    story: 'Ranger bangsa Elven yang lincah dengan penglihatan tajam. Memanah musuh dari jarak jauh dengan kecepatan angin malam.',
  },
  doran: {
    title: 'Berserker Kapak Berdarah',
    quote: 'Darah dan besi! Tak ada yang bisa menghentikan amukanku!',
    story: 'Prajurit berserker ber armor besi tebal dengan kapak ganda raksasa. Semakin terluka, semakin mengerikan putaran serangan whirlwind miliknya.',
  },
  lira: {
    title: 'Utusan Cahaya Suci',
    quote: 'Cahaya suci akan senantiasa membimbing dan melindungimu.',
    story: 'Malaikat pelindung bersayap emas dan ber-halo suci. Menebarkan gelombang penyembuh dan perisai kebal untuk menyelamatkan seluruh tim.',
  },
  zane: {
    title: 'Pendekar Pedang Bayangan',
    quote: 'Dua pedang, satu takdir!',
    story: 'Ahli pedang ganda dari gurun gurita. Menari di antara tebasan bayangan, melakukan lifesteal deras, dan kebal dari serangan fisik dasar.',
  },
  mira: {
    title: 'Putri Elemen Samudra',
    quote: 'Gelombang badai akan menyapu seluruh musuhku!',
    story: 'Pengendali petir dan perisai mana samudra. Menyengat rantai petir ke banyak sasaran sekaligus dan memanggil badai elemen raksasa.',
  },
  grix: {
    title: 'Teknokrat Cyborg Sniper',
    quote: 'Kunci target! Amunisi penuh siap ditembakkan!',
    story: 'Penemu berbakat dengan goggles cyborg dan crossbow laser otomatis. Menjebak musuh dengan bom peledak jarak jauh.',
  },
  tessa: {
    title: 'Srikandi Ksatria Merah',
    quote: 'Demi keberanian dan kemenangan sejati!',
    story: 'Panglima wanita ber-helm visor dan jubah merah tebal. Menahan tebasan musuh dan membalasnya dengan benturan perisai mematikan.',
  },
  orin: {
    title: 'Archmage Kobaran Api',
    quote: 'Rasakan panasnya kobaran api abadi!',
    story: 'Penyihir yang menguasai elemen api murni. Mengelilingi dirinya dengan cincin api menyala yang membakar siapapun yang mendekat.',
  },
  vesna: {
    title: 'Paladin Pelindung Benteng',
    quote: 'Perisaiku adalah benteng yang tak akan pernah runtuh!',
    story: 'Paladin suci bersenjatakan perisai benteng raksasa. Menjadi benteng tak tertembus untuk menahan seluruh kerusakan musuh.',
  },
  kade: {
    title: 'Pemburu Siluman Malam',
    quote: 'Keheningan malam adalah pertanda akhir hidupmu.',
    story: 'Sniper siluman pemburu malam yang bergerak senyap di pepohonan. Menembakkan panah beracun mematikan tanpa terdeteksi.',
  },
  bryan: {
    title: 'The Void Sovereign (Eclipse Order)',
    quote: 'Kekuatan tidak diberikan untuk melindungi. Kekuatan hanya milik mereka yang mampu bertahan!',
    story: 'Peminpin jenius Eclipse Order yang menguasai kehalusan kehampaan & ruang hampa. Mengayunkan Void Reaver untuk memotong dimensi dan menelan sihir musuh.',
  },
  kirana: {
    title: 'The Death Knight (Ksatria Maut)',
    quote: 'Kematian bukan akhir, tapi alat. Aku adalah bayangan yang menjaga takdir ini!',
    story: 'Adik dari Shakira dan pengabdi Eclipse Order. Ksatria kegelapan bersenjatakan Dark Greatsword yang ditempa dari jiwa-jiwa prajurit gugur.',
  },
  shakira: {
    title: 'The Necro Sovereign (Ratu Arwah)',
    quote: 'Aku tidak mencari kehidupan. Aku memberinya makna baru!',
    story: 'Ratu Necromancy penyihir agung dari Noctis Dominion. Mengendalikan Grimoire jiwa terkutuk dan Tongkat Tengkorak untuk memanggil legiun mayat hidup.',
  },
  akira: {
    title: 'The Thunder\'s Edge (Kilat Bayangan)',
    quote: 'Dalam kegelapan, petir adalah satu-satunya cahaya yang memurnikan!',
    story: 'Pembunuh elit klan petir bayangan sekutu Bryan. Menggunakan belati kembar Thunder Edge untuk menebas musuh dengan kecepatan cahaya.',
  },
};

function playHeroVoice(hero){
  if(!hero) return;
  const lore = HERO_LORE[hero.id];
  if(!lore) return;

  if(!('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(lore.quote);
    const isFemale = hero.gender === 'F';

    let voices = window.speechSynthesis.getVoices() || [];
    if(voices.length === 0){
      voices = window.speechSynthesis.getVoices() || [];
    }

    let selectedVoice = null;

    if(isFemale){
      // 1. Search all voices for any female voice (Zira, Hazel, Susan, Aria, Jenny, Emma, Samantha, Victoria, Catherine, Gadis, Siti, Wita)
      selectedVoice = voices.find(v => /female|gadis|wita|siti|zira|hazel|susan|aria|jenny|emma|samantha|victoria|karen|veena|helena|laura|catherine/i.test(v.name));

      // 2. If not found by name, strictly pick any voice that does NOT contain male names
      if(!selectedVoice){
        selectedVoice = voices.find(v => !/andika|david|budi|male|george|stefan|guy|adam|mark/i.test(v.name));
      }

      utter.pitch = 1.75; // Crisp high female pitch
      utter.rate = 1.05;
    } else {
      // Male hero: Pick male voice (Andika, David, Budi, Male, etc.)
      selectedVoice = voices.find(v => /andika|david|budi|male|george|stefan|guy|adam|mark/i.test(v.name));
      if(!selectedVoice){
        selectedVoice = voices.find(v => v.lang && (v.lang.includes('id') || v.lang.includes('ID')));
      }

      utter.pitch = 0.60; // Deep male pitch
      utter.rate = 0.92;
    }

    if(selectedVoice){
      utter.voice = selectedVoice;
    }
    utter.lang = 'id-ID';

    window.speechSynthesis.speak(utter);
  } catch(e){}
}

// ---------------- 22 Unique Hero Skill Definitions ----------------
const HERO_SKILLS = {
  zain: {
    q: { name:'Wind Shadow', icon:'🌪️', mp:15, cd:3, desc:'Blinks like a gust of wind, dealing 1.9x critical damage & leaving wind shadow.' },
    w: { name:'Gust Slash', icon:'🗡️', mp:20, cd:5.5, desc:'Spins quickly creating a small tornado pulling enemies to center.' },
    e: { name:'Aerial Assault', icon:'🦅', mp:25, cd:7.5, desc:'Leaps into the air and strikes behind target with wind blades.' },
    r: { name:'Gale Supremacy', icon:'🌀', mp:50, cd:14, desc:'Unleashes silent hurricane slicing all area enemies 4 times.' },
  },
  sitara: {
    q: { name:'Healing Breeze', icon:'🍃', mp:20, cd:4, desc:'Restores HP to nearby allies with life wind.' },
    w: { name:'Nature Embrace', icon:'🌿', mp:25, cd:6.5, desc:'Creates healing zone boosting team HP & MP regen.' },
    e: { name:'Root Bind', icon:'🌱', mp:25, cd:8, desc:'Binds enemies with strong roots, immobilizing for 1.5s.' },
    r: { name:'World Tree Blessing', icon:'🌳', mp:50, cd:16, desc:'Calls down World Tree light, fully healing team HP/MP & cleansing CC.' },
  },
  sonya: {
    q: { name:'Blazing Strike', icon:'🔥', mp:15, cd:3, desc:'Fast fire sword slash dealing 1.6x ATK area fire damage.' },
    w: { name:'Phoenix Wings', icon:'🦅', mp:20, cd:5.5, desc:'Sprouts flaming phoenix wings, boosting Move Speed +40% & Evasion.' },
    e: { name:'Inferno Rush', icon:'💥', mp:25, cd:8, desc:'Dashes forward leaving burning fire trail that explodes.' },
    r: { name:'Solar Nova', icon:'☀️', mp:50, cd:15, desc:'Transforms into sacred Phoenix, releasing solar explosion.' },
  },
  zepher: {
    q: { name:'Flow State', icon:'💧', mp:20, cd:3.5, desc:'Fokus sihir air, meningkatkan kekuatan sihir & MP recovery.' },
    w: { name:'Aqua Prison', icon:'🌊', mp:30, cd:6.5, desc:'Mengurung target dalam gelembung air 3D selama 1.5 detik.' },
    e: { name:'Leviathan Spear', icon:'🔱', mp:25, cd:8, desc:'Memanggil tombak air 3D yang menembus musuh.' },
    r: { name:'Portal Ombak Lautan', icon:'🌀', mp:55, cd:16, desc:'Membuka Portal Ombak 3D selama 12s yang menyemburkan Tsunami Global tiap 3s (Stun 0.6s, 1.0x ATK damage, Slow & Debuff Musuh, Buff Speed/ATK & Heal Tim; Tower & Base kebal).' },
  },
  rurik: {
    q: { name:'Earth Stomp', icon:'🔨', mp:20, cd:4, desc:'Slams ground, dealing 1.4x ATK area damage and slowing enemies 40%.' },
    w: { name:'Iron Shield', icon:'🛡️', mp:25, cd:7, desc:'Gains a 200 HP shield for 4s absorbing damage.' },
    e: { name:'Mace Dash', icon:'💨', mp:30, cd:9, desc:'Dashes forward, pushing enemies hit.' },
    r: { name:'Titan Slam', icon:'💥', mp:50, cd:16, desc:'Leaps into target area, knocking up & dealing 2.8x ATK damage.' },
  },
  sable: {
    q: { name:'Shadow Step', icon:'🗡️', mp:20, cd:3.5, desc:'Blinks behind target, striking for 2.0x critical physical damage.' },
    w: { name:'Fan of Daggers', icon:'🪃', mp:25, cd:5.5, desc:'Throws 5 shadow daggers in arc.' },
    e: { name:'Stealth Walk', icon:'👤', mp:30, cd:10, desc:'Becomes invisible for 3s with +40% speed.' },
    r: { name:'Death Lotus', icon:'⚔️', mp:50, cd:15, desc:'Rapidly blinks & slashes nearby enemies 4 times.' },
  },
  voss: {
    q: { name:'Blade Cleave', icon:'⚔️', mp:15, cd:3.5, desc:'Swings sword in wide arc, emitting a slash energy wave.' },
    w: { name:'War Roar', icon:'📢', mp:25, cd:7, desc:'Knocks back enemies, gaining +30% ATK & +20% Lifesteal for 5s.' },
    e: { name:'Charge Attack', icon:'🏃', mp:25, cd:8, desc:'Lunges toward target, stunning for 1.2s.' },
    r: { name:'Executioner', icon:'⚡', mp:45, cd:14, desc:'Jumps & deals massive 3.0x ATK true damage.' },
  },
  nyra: {
    q: { name:'Arcane Orb', icon:'🔮', mp:25, cd:3.5, desc:'Fires a homing arcane missile dealing 1.6x ATK magic damage.' },
    w: { name:'Frost Nova', icon:'❄️', mp:30, cd:6, desc:'Freezes nearby enemies for 1.5s.' },
    e: { name:'Blink', icon:'✨', mp:35, cd:9, desc:'Teleports 8 units forward immediately.' },
    r: { name:'Meteor Burst', icon:'☄️', mp:55, cd:17, desc:'Calls down a massive meteor dealing 3.5x ATK area magic damage.' },
  },
  kestrel: {
    q: { name:'Precision Shot', icon:'🏹', mp:15, cd:3, desc:'Fires a long range piercing arrow.' },
    w: { name:'Strafe', icon:'⚡', mp:20, cd:6, desc:'Gains +50% Attack Speed & +25% Move Speed for 4s.' },
    e: { name:'Vault Back', icon:'🤸', mp:25, cd:8, desc:'Leaps backward away from danger while firing.' },
    r: { name:'Trueshot Arrow', icon:'🎯', mp:50, cd:15, desc:'Fires global arrow dealing massive damage.' },
  },
  doran: {
    q: { name:'Axestrike', icon:'🪓', mp:15, cd:3, desc:'Heavy axe chop dealing 1.5x ATK physical damage.' },
    w: { name:'Iron Skin', icon:'🧱', mp:20, cd:8, desc:'Reduces incoming damage by 35% for 4s.' },
    e: { name:'Battle Cry', icon:'🦁', mp:25, cd:7, desc:'Increases allies ATK by 20% for 6s.' },
    r: { name:'Whirlwind', icon:'🌀', mp:45, cd:14, desc:'Spins continuously dealing area physical damage.' },
  },
  lira: {
    q: { name:'Radiant Orb', icon:'🌟', mp:20, cd:4, desc:'Launches holy orb damaging enemies & healing allies.' },
    w: { name:'Healing Wave', icon:'💚', mp:30, cd:7, desc:'Heals nearby allies for 180 HP.' },
    e: { name:'Speed Blessing', icon:'👟', mp:20, cd:8, desc:'Gains +40% Speed for self & nearby allies.' },
    r: { name:'Divine Aegis', icon:'🛡️', mp:50, cd:16, desc:'Grants invulnerability shield to team for 2.5s.' },
  },
  zane: {
    q: { name:'Dual Strike', icon:'🗡️', mp:15, cd:3, desc:'Double blade slash with +30% Lifesteal.' },
    w: { name:'Shadow Dash', icon:'💨', mp:20, cd:5, desc:'Quick dash leaving shadow clone.' },
    e: { name:'Evasion', icon:'👁️', mp:25, cd:9, desc:'Dodges all basic attacks for 2s.' },
    r: { name:'Bladedance', icon:'💃', mp:45, cd:13, desc:'Unleashes 6 rapid slashes on target.' },
  },
  mira: {
    q: { name:'Spark Bolt', icon:'⚡', mp:20, cd:3.5, desc:'Zap target dealing magic damage.' },
    w: { name:'Chain Lightning', icon:'🌩️', mp:30, cd:6.5, desc:'Bounces lightning across 4 targets.' },
    e: { name:'Mana Shield', icon:'🔵', mp:25, cd:9, desc:'Converts MP into shield.' },
    r: { name:'Elemental Storm', icon:'🌪️', mp:55, cd:16, desc:'Summons storm dealing massive AoE magic damage.' },
  },
  grix: {
    q: { name:'Crossbow Burst', icon:'🏹', mp:15, cd:3, desc:'Menembakkan 3 anak panah berturut-turut.' },
    w: { name:'Iron Wall', icon:'🛡️', mp:25, cd:10, desc:'Membangun Benteng Tembok 3D (800 HP, 20s) untuk menyerap serangan & menarik aggro musuh.' },
    e: { name:'Smoke Bomb', icon:'💨', mp:20, cd:8, desc:'Bom asap melambatkan pergerakan musuh di area.' },
    r: { name:'Mega Bomb', icon:'💣', mp:50, cd:15, desc:'Memanggil Bom Raksasa 3D jatuh dari langit deal 3.5x damage area (Tower kebal damage).' },
  },
  tessa: {
    q: { name:'Slash Combo', icon:'⚔️', mp:15, cd:3, desc:'3-hit sword combo.' },
    w: { name:'Shield Bash', icon:'🛡️', mp:20, cd:6, desc:'Stuns enemy with shield.' },
    e: { name:'Parry Stance', icon:'🛑', mp:25, cd:8, desc:'Blocks next attack & counters.' },
    r: { name:'Vortex Slash', icon:'🌀', mp:45, cd:14, desc:'Spins & slashes surrounding enemies.' },
  },
  bryan: {
    q: { name:'Void Step', icon:'🌌', mp:20, cd:3.5, desc:'Blink melalui rift void ungu, memberikan 1.8x damage sihir.' },
    w: { name:'Shadow Erasure', icon:'🕳️', mp:25, cd:6, desc:'Sinar laser void menembus musuh, menghapus perisai sihir & menyerap MP.' },
    e: { name:'Gravity Well', icon:'🌀', mp:30, cd:8.5, desc:'Menciptakan pusaran lubang hitam 3D yang menarik musuh di area.' },
    r: { name:'Black Horizon', icon:'🔮', mp:55, cd:16, desc:'Membuka Lubang Hitam Void 3D selama 12s yang menghisap seluruh hero/minion musuh se-map tiap 3s (Tower kebal hisapan).' },
  },
  kirana: {
    q: { name:'Death Slash', icon:'🗡️', mp:15, cd:3, desc:'Greatsword slash dealing extra damage on missing HP.' },
    w: { name:'Soul Harvest', icon:'💀', mp:20, cd:6.5, desc:'Harvests souls, restoring HP and gaining +25% ATK.' },
    e: { name:'Oblivion Charge', icon:'⚡', mp:25, cd:8, desc:'Charges forward with dark shield, stunning target.' },
    r: { name:'Grave Sovereign', icon:'☠️', mp:50, cd:16, desc:'Unleashes grave domain, gaining +40% DEF, Lifesteal & CC immunity.' },
  },
  shakira: {
    q: { name:'Raise Undead', icon:'💀', mp:25, cd:4, desc:'Memanggil roh tengkorak yang memberikan damage sihir & slow.' },
    w: { name:'Curse of Decay', icon:'🔮', mp:30, cd:7, desc:'Mengurangi defense musuh sebesar 35% dan menyerap MP.' },
    e: { name:'Necro Shield', icon:'🛡️', mp:25, cd:8, desc:'Memberikan perisai jiwa kegelapan untuk menyerap damage.' },
    r: { name:'Gerbang Tengkorak', icon:'🕳️', mp:55, cd:17, desc:'Membuka Gerbang Necro 3D selama 15 detik yang membangkitkan 3 Pasukan Tengkorak setiap 3 detik.' },
  },
  akira: {
    q: { name:'Thunder Assault', icon:'⚡', mp:15, cd:3, desc:'Lightning dash with triple thunder blade strike.' },
    w: { name:'Electro Shroud', icon:'🌩️', mp:20, cd:5.5, desc:'Coats self in electricity, gaining +40% Speed & Dodge.' },
    e: { name:'Chain Strike', icon:'⛓️', mp:25, cd:7.5, desc:'Throws thunder kunai bouncing across targets.' },
    r: { name:'Thunder God Wrath', icon:'⚡', mp:50, cd:14, desc:'Flashes in light, slicing area enemies 5 times.' },
  },
  orin: {
    q: { name:'Fireball', icon:'🔥', mp:20, cd:3.5, desc:'Launches burning fireball.' },
    w: { name:'Flame Ring', icon:'⭕', mp:25, cd:6, desc:'Creates ring of fire burning enemies.' },
    e: { name:'Flash Step', icon:'✨', mp:30, cd:9, desc:'Short blink leaving trail of fire.' },
    r: { name:'Dragon Flame', icon:'🐉', mp:55, cd:16, desc:'Unleashes massive flame beam.' },
  },
  vesna: {
    q: { name:'Shield Slam', icon:'🛡️', mp:20, cd:4, desc:'Slams shield dealing damage based on Armor.' },
    w: { name:'Fortify', icon:'🏰', mp:25, cd:8, desc:'Increases Armor & Magic Resistance.' },
    e: { name:'Guardian Link', icon:'🔗', mp:30, cd:10, desc:'Absorbs 40% damage directed to target ally.' },
    r: { name:'Holy Sanctuary', icon:'⛪', mp:50, cd:18, desc:'Creates sacred zone healing allies & slowing enemies.' },
  },
  kade: {
    q: { name:'Snipe Shot', icon:'🎯', mp:20, cd:4, desc:'Long range headshot.' },
    w: { name:'Shadow Dodge', icon:'👤', mp:20, cd:6, desc:'Rolls sideways becoming untargetable.' },
    e: { name:'Poison Arrow', icon:'🧪', mp:25, cd:7, desc:'Applies damage-over-time poison.' },
    r: { name:'Arrow Rain', icon:'🌧️', mp:50, cd:15, desc:'Rains arrows over target location.' },
  },
};

// ---------------- Helper Function to Create Capsule ----------------
function makeCapsuleMesh(radius=0.5, cylLen=0.85, material){
  const g = new THREE.Group();
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, cylLen, 12), material);
  g.add(cyl);
  const topCap = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8, 0, Math.PI*2, 0, Math.PI/2), material);
  topCap.position.y = cylLen/2; g.add(topCap);
  const botCap = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8, 0, Math.PI*2, Math.PI/2, Math.PI/2), material);
  botCap.position.y = -cylLen/2; g.add(botCap);
  g.traverse(o=>{ if(o.isMesh) o.castShadow = true; });
  return g;
}

// ---------------- 3D Weapons Builder ----------------
function attachWeapon(g, type, color, heroId=''){
  const mat = new THREE.MeshStandardMaterial({color, metalness:0.6, roughness:0.3});
  const whiteMat = new THREE.MeshStandardMaterial({color:0xdddddd, metalness:0.7, roughness:0.2});
  const goldMat = new THREE.MeshStandardMaterial({color:0xf5c443, emissive:0xf5c443, emissiveIntensity:0.4, metalness:0.8, roughness:0.2});
  const glowMat = new THREE.MeshStandardMaterial({color, emissive:color, emissiveIntensity:0.85});
  let w;

  switch(type){
    case 'sword': {
      w = new THREE.Group();
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), new THREE.MeshStandardMaterial({color:0x3a2a1a})); hilt.position.set(0.62,0.85,0);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.35,0.06,0.1), goldMat); guard.position.set(0.62,1.0,0);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12,1.25,0.08), whiteMat); blade.position.set(0.62,1.6,0);
      w.add(hilt, guard, blade);
      break;
    }
    case 'dagger': {
      w = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.08,0.7,0.06), new THREE.MeshStandardMaterial({color:0xdd4466, emissive:0xaa1133, emissiveIntensity:0.5})); b1.position.set(0.55,0.95,0.15);
      w.add(b1);
      break;
    }
    case 'dualblade': {
      w = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.09,0.95,0.08), glowMat); b1.position.set(0.6,1.0,0.25); b1.rotation.x = 0.2;
      const b2 = b1.clone(); b2.position.set(-0.6,1.0,-0.25); b2.rotation.x = -0.2;
      w.add(b1,b2); break;
    }
    case 'staff': {
      w = new THREE.Group();
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.9,8), new THREE.MeshStandardMaterial({color:0x3a2a1a, roughness:0.8})); rod.position.set(0.6,1.1,0);
      const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.26), glowMat); head.position.set(0.6,2.1,0);
      w.add(rod,head); break;
    }
    case 'orb': {
      w = new THREE.Group();
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.3,16,16), glowMat); core.position.set(0.65,1.4,0.1);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 20), goldMat); ring.position.set(0.65,1.4,0.1); ring.rotation.x=Math.PI/3;
      w.add(core, ring); break;
    }
    case 'bow': {
      w = new THREE.Group();
      const bowMesh = new THREE.Mesh(new THREE.TorusGeometry(0.55,0.05,8,16,Math.PI*1.4), new THREE.MeshStandardMaterial({color:0x5a3a1a})); bowMesh.position.set(0.6,1.1,0.2); bowMesh.rotation.y=Math.PI/2;
      const string = new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,1.0,4), new THREE.MeshBasicMaterial({color:0x88ffee})); string.position.set(0.6,1.1,0.2);
      w.add(bowMesh, string); break;
    }
    case 'crossbow': {
      w = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.85,0.14,0.35), new THREE.MeshStandardMaterial({color:0x222222, metalness:0.8})); body.position.set(0.55,1.05,0.15);
      const laser = new THREE.Mesh(new THREE.SphereGeometry(0.08), new THREE.MeshBasicMaterial({color:0xff0044})); laser.position.set(0.9,1.05,0.15);
      w.add(body, laser); break;
    }
    case 'mace': {
      w = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,1.3,8), whiteMat); handle.position.set(0.6,1.0,0);
      const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36), mat); head.position.set(0.6,1.75,0);
      w.add(handle,head); break;
    }
    case 'axe': {
      w = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,1.4,8), new THREE.MeshStandardMaterial({color:0x3a2a1a})); handle.position.set(0.6,1.1,0);
      const blade1 = new THREE.Mesh(new THREE.ConeGeometry(0.4,0.6,4), mat); blade1.position.set(0.6,1.7,0.15); blade1.rotation.z=Math.PI/2;
      const blade2 = blade1.clone(); blade2.position.set(0.6,1.7,-0.15); blade2.rotation.z=-Math.PI/2;
      w.add(handle,blade1,blade2); break;
    }
    case 'shield': {
      w = new THREE.Group();
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.12,16), goldMat); sh.position.set(-0.6,1.15,0.2); sh.rotation.x=Math.PI/2;
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.2,8,8), glowMat); boss.position.set(-0.6,1.15,0.28);
      w.add(sh, boss); break;
    }
    default: w = new THREE.Mesh(new THREE.BoxGeometry(0.1,1,0.1), whiteMat); w.position.set(0.6,1.1,0);
  }
  w.traverse ? w.traverse(o=>{ if(o.isMesh) o.castShadow=true; }) : (w.castShadow=true);
  g.add(w);
}

// ---------------- 3D Hero Custom Geometry & Accessories ----------------
function addHeroVisualDetails(g, hero, bodyColor){
  const skinMat = new THREE.MeshStandardMaterial({color:0xffe0b0, roughness:0.7});
  const goldMat = new THREE.MeshStandardMaterial({color:0xf5c443, emissive:0xf5c443, emissiveIntensity:0.3, metalness:0.8});
  const armorMat = new THREE.MeshStandardMaterial({color:bodyColor, metalness:0.5, roughness:0.3});
  const glowMat = new THREE.MeshStandardMaterial({color:bodyColor, emissive:bodyColor, emissiveIntensity:0.8});
  const darkMat = new THREE.MeshStandardMaterial({color:0x151820, roughness:0.9});

  switch(hero.id){
    case 'rurik': { // Viking Tank with Horned Helmet & Spiked Shoulders
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.45, 8), armorMat);
      helm.position.y = 2.18; g.add(helm);
      const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 6), goldMat);
      h1.position.set(0.3, 2.15, 0); h1.rotation.z = -Math.PI/4; g.add(h1);
      const h2 = h1.clone(); h2.position.set(-0.3, 2.15, 0); h2.rotation.z = Math.PI/4; g.add(h2);
      const sp1 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 6), armorMat);
      sp1.position.set(0.6, 1.45, 0); g.add(sp1);
      const sp2 = sp1.clone(); sp2.position.set(-0.6, 1.45, 0); g.add(sp2);
      break;
    }
    case 'sable': { // Shadow Assassin with Cowl, Visor & Cloak
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), darkMat);
      hood.position.y = 1.92; g.add(hood);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.08, 0.1), glowMat);
      visor.position.set(0, 1.92, 0.32); g.add(visor);
      const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.6), darkMat);
      scarf.position.set(0, 1.45, 0); g.add(scarf);
      break;
    }
    case 'voss': { // Warrior Crest & Fiery Shoulders
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.06, 8, 12), goldMat);
      crown.rotation.x = Math.PI/2; crown.position.y = 2.05; g.add(crown);
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), glowMat);
      p1.position.set(0.55, 1.45, 0); g.add(p1);
      const p2 = p1.clone(); p2.position.set(-0.55, 1.45, 0); g.add(p2);
      break;
    }
    case 'nyra': { // High Mage Wizard Hat & Orbiting Crystal
      const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.04, 16), armorMat);
      hatBrim.position.y = 2.05; g.add(hatBrim);
      const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.7, 12), armorMat);
      hatCone.position.y = 2.45; hatCone.rotation.z = -0.15; g.add(hatCone);
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.18), glowMat);
      crystal.position.set(-0.5, 1.7, 0.3); g.add(crystal);
      break;
    }
    case 'kestrel': { // Elven Ranger Headband, Ears & Cape
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.06, 12), goldMat);
      band.position.y = 1.95; g.add(band);
      const ear1 = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 4), skinMat);
      ear1.position.set(0.4, 1.92, 0); ear1.rotation.z = -Math.PI/3; g.add(ear1);
      const ear2 = ear1.clone(); ear2.position.set(-0.4, 1.92, 0); ear2.rotation.z = Math.PI/3; g.add(ear2);
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), armorMat);
      cape.position.set(0, 1.0, -0.32); cape.rotation.x = 0.15; g.add(cape);
      break;
    }
    case 'doran': { // Heavy Plate Tank Chestplate & Horns
      const chest = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.6), armorMat);
      chest.position.y = 1.1; g.add(chest);
      const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.45, 6), darkMat);
      h1.position.set(0.35, 2.1, 0); h1.rotation.z = -Math.PI/3; g.add(h1);
      const h2 = h1.clone(); h2.position.set(-0.35, 2.1, 0); h2.rotation.z = Math.PI/3; g.add(h2);
      break;
    }
    case 'lira': { // Angelic Support Halo & Glowing Wings
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 20), goldMat);
      halo.rotation.x = Math.PI/2; halo.position.y = 2.35; g.add(halo);
      const wingMat = new THREE.MeshStandardMaterial({color:0xfffaee, emissive:0xffe899, emissiveIntensity:0.6, transparent:true, opacity:0.85, side:THREE.DoubleSide});
      const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), wingMat);
      wingL.position.set(0.45, 1.35, -0.3); wingL.rotation.y = -0.4; g.add(wingL);
      const wingR = wingL.clone(); wingR.position.set(-0.45, 1.35, -0.3); wingR.rotation.y = 0.4; g.add(wingR);
      break;
    }
    case 'zane': { // Shadow Scarf & Mask Visor
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.1), glowMat);
      visor.position.set(0, 1.9, 0.32); g.add(visor);
      const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 0.04), glowMat);
      scarfTail.position.set(-0.25, 1.0, -0.32); scarfTail.rotation.z = 0.2; g.add(scarfTail);
      break;
    }
    case 'mira': { // Element Tiara & Star Orbs
      const tiara = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.25, 5), goldMat);
      tiara.position.y = 2.15; g.add(tiara);
      const orb1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), glowMat);
      orb1.position.set(0.5, 1.8, -0.2); g.add(orb1);
      const orb2 = orb1.clone(); orb2.position.set(-0.5, 1.8, -0.2); g.add(orb2);
      break;
    }
    case 'grix': { // Cyborg Goggles & Ammo Backpack
      const goggle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 8), darkMat);
      goggle.rotation.z = Math.PI/2; goggle.position.set(0, 1.95, 0.32); g.add(goggle);
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), glowMat);
      lens.position.set(0.12, 1.95, 0.38); g.add(lens);
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.7, 0.35), darkMat);
      pack.position.set(0, 1.1, -0.35); g.add(pack);
      break;
    }
    case 'tessa': { // Knight Helmet Visor & Knight Cape
      const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.45, 12), armorMat);
      helm.position.y = 1.92; g.add(helm);
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.05, 0.1), glowMat);
      slit.position.set(0, 1.92, 0.33); g.add(slit);
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.0), glowMat);
      cape.position.set(0, 1.0, -0.32); cape.rotation.x = 0.15; g.add(cape);
      break;
    }
    case 'orin': { // Flame Ring Aura & Fire Crest
      const fireRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.05, 8, 24), glowMat);
      fireRing.rotation.x = Math.PI/2; fireRing.position.y = 1.2; g.add(fireRing);
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 4), glowMat);
      crest.position.set(0, 2.2, 0); g.add(crest);
      break;
    }
    case 'vesna': { // Paladin Helmet & Crest
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), goldMat);
      helm.position.y = 1.92; g.add(helm);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.1), glowMat);
      visor.position.set(0, 1.92, 0.32); g.add(visor);
      break;
    }
    case 'kade': { // Hunter Hood & Quiver on back
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), darkMat);
      hood.position.y = 1.92; g.add(hood);
      const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.7, 8), armorMat);
      quiver.position.set(-0.25, 1.1, -0.32); quiver.rotation.z = -0.3; g.add(quiver);
      break;
    }
    case 'bryan': { // Void Sovereign Coat, Floating Void Orb & Void Crest
      const voidMat = new THREE.MeshStandardMaterial({color:0x5b1a8c, emissive:0x8a2be2, emissiveIntensity:0.6, roughness:0.3});
      const coat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.0, 0.5), darkMat);
      coat.position.y = 1.0; g.add(coat);
      const voidOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), voidMat);
      voidOrb.position.set(0.45, 1.45, 0.25); g.add(voidOrb);
      const voidCrown = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 8, 16), voidMat);
      voidCrown.rotation.x = Math.PI/2; voidCrown.position.y = 2.25; g.add(voidCrown);
      break;
    }
    case 'kirana': { // Death Knight Spiked Pauldrons & Dark Helm
      const darkHelm = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), darkMat);
      darkHelm.position.y = 1.92; g.add(darkHelm);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.1), glowMat);
      visor.position.set(0, 1.92, 0.33); g.add(visor);
      const spikeL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 6), darkMat);
      spikeL.position.set(0.45, 1.6, 0); spikeL.rotation.z = -0.5; g.add(spikeL);
      const spikeR = spikeL.clone(); spikeR.position.set(-0.45, 1.6, 0); spikeR.rotation.z = 0.5; g.add(spikeR);
      break;
    }
    case 'shakira': { // Necro Sovereign Veil, Skull Staff & Grimoire Tome
      const veil = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.5, 8), darkMat);
      veil.position.y = 2.15; g.add(veil);
      const tome = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.3, 0.08), glowMat);
      tome.position.set(-0.42, 1.3, 0.2); tome.rotation.y = 0.4; g.add(tome);
      break;
    }
    case 'akira': { // Thunder Assassin Scarf & Voltage Aura Ring
      const voltMat = new THREE.MeshStandardMaterial({color:0x8a2be2, emissive:0xb300ff, emissiveIntensity:0.9});
      const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.45), voltMat);
      scarf.position.y = 1.65; g.add(scarf);
      const voltRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.04, 6, 20), voltMat);
      voltRing.rotation.x = Math.PI/2; voltRing.position.y = 1.1; g.add(voltRing);
      break;
    }
    case 'zain': { // Gale Shadow Scarf & Wind Aura Ring
      const windMat = new THREE.MeshStandardMaterial({color:0x06d6a0, emissive:0x52b788, emissiveIntensity:0.8});
      const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.45), windMat);
      scarf.position.y = 1.65; g.add(scarf);
      const windRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.04, 6, 20), windMat);
      windRing.rotation.x = Math.PI/2; windRing.position.y = 1.1; g.add(windRing);
      break;
    }
    case 'sitara': { // Nature Healer Leaf Tiara & Spirit Blossom Staff
      const leafMat = new THREE.MeshStandardMaterial({color:0x2d6a4f, emissive:0x52b788, emissiveIntensity:0.6});
      const tiara = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.04, 6, 16), leafMat);
      tiara.rotation.x = Math.PI/2; tiara.position.y = 2.15; g.add(tiara);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), leafMat);
      orb.position.set(0.42, 1.45, 0.25); g.add(orb);
      break;
    }
    case 'sonya': { // Phoenix Valkyrie Armor, Flame Wings & Phoenix Crest
      const flameMat = new THREE.MeshStandardMaterial({color:0xc1121f, emissive:0xff6b00, emissiveIntensity:0.9});
      const wings = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.9), flameMat);
      wings.position.set(0, 1.35, -0.3); wings.rotation.y = Math.PI; g.add(wings);
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 4), flameMat);
      crest.position.set(0, 2.2, 0); g.add(crest);
      break;
    }
    case 'zepher': { // Azure Rune Sage Coat, Water Crown & Rune Halo
      const runeMat = new THREE.MeshStandardMaterial({color:0x1b4965, emissive:0x00c8ff, emissiveIntensity:0.8});
      const coat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.0, 0.5), runeMat);
      coat.position.y = 1.0; g.add(coat);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20), runeMat);
      halo.rotation.x = Math.PI/2; halo.position.y = 2.28; g.add(halo);
      break;
    }
  }
}

// ---------------- 3D Hero Mesh Generator ----------------
function buildHeroMesh(hero, stats, team){
  const g = new THREE.Group();
  const skin = 0xffe0b0;
  const bodyMat = new THREE.MeshStandardMaterial({color:hero.c1, emissive:hero.c1, emissiveIntensity:0.25, roughness:0.4, metalness:0.3});
  const body = makeCapsuleMesh(0.5, 0.85, bodyMat);
  body.position.y = 1.0;
  g.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.35,14,14), new THREE.MeshStandardMaterial({color:skin}));
  head.position.y = 1.88; g.add(head);

  // Add unique 3D visual geometry per hero
  addHeroVisualDetails(g, hero, hero.c1);

  // Ground team ring indicator
  const ringColor = team==='blue'?0x3aa0e0:0xe0463a;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.55,0.72,20), new THREE.MeshBasicMaterial({color:ringColor, transparent:true, opacity:0.75, side:THREE.DoubleSide}));
  ring.rotation.x=-Math.PI/2; ring.position.y=0.03; g.add(ring);

  // Attach weapon
  attachWeapon(g, hero.weapon, hero.c1, hero.id);

  g.scale.setScalar(stats.scale);
  g.traverse(o=>{ if(o.isMesh) o.castShadow = true; });
  return g;
}

// ---------------- Live 3D Hero Preview Renderer ----------------
let previewRenderer = null, previewScene = null, previewCamera = null, previewMeshGroup = null, previewAnimId = null;

function renderHeroPreview(containerEl, hero){
  if(!containerEl || !hero) return;
  if(previewAnimId) cancelAnimationFrame(previewAnimId);
  containerEl.innerHTML = '';

  const width = containerEl.clientWidth || 240;
  const height = containerEl.clientHeight || 260;

  if(!previewRenderer){
    previewRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    previewRenderer.shadowMap.enabled = true;
  }
  previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  previewRenderer.setSize(width, height);
  containerEl.appendChild(previewRenderer.domElement);

  previewScene = new THREE.Scene();
  previewCamera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  previewCamera.position.set(0, 1.8, 5.2);
  previewCamera.lookAt(0, 1.15, 0);

  const amb = new THREE.AmbientLight(0xffffff, 0.9);
  const dir = new THREE.DirectionalLight(0xffe8bb, 1.3);
  dir.position.set(3, 8, 5);
  const point = new THREE.PointLight(hero.c1, 1.5, 10);
  point.position.set(0, 2, 2);
  previewScene.add(amb, dir, point);

  // Pedestal platform
  const pedMat = new THREE.MeshStandardMaterial({ color: 0x161d2e, roughness: 0.5, metalness: 0.8 });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, 0.3, 24), pedMat);
  ped.position.y = -0.15;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.04, 12, 32), new THREE.MeshStandardMaterial({ color: hero.c1, emissive: hero.c1, emissiveIntensity: 0.8 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0;
  previewScene.add(ped, ring);

  // Hero Mesh
  const stats = heroFinalStats(hero);
  previewMeshGroup = buildHeroMesh(hero, stats, 'blue');
  previewMeshGroup.position.set(0, 0, 0);
  previewScene.add(previewMeshGroup);

  function animatePreview(){
    previewAnimId = requestAnimationFrame(animatePreview);
    if(previewMeshGroup){
      previewMeshGroup.rotation.y += 0.012;
    }
    if(previewRenderer && previewScene && previewCamera){
      previewRenderer.render(previewScene, previewCamera);
    }
  }
  animatePreview();
}

// ---------------- 3D Hero Bust Portrait Thumbnail Generator ----------------
const HERO_PORTRAIT_CACHE = {};

function generateHeroBustDataURL(hero){
  if(!hero) return '';
  if(HERO_PORTRAIT_CACHE[hero.id]) return HERO_PORTRAIT_CACHE[hero.id];

  try {
    const size = 140;
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(size, size);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 1.85, 2.3);
    camera.lookAt(0, 1.72, 0);

    const amb = new THREE.AmbientLight(0xffffff, 1.15);
    const dir = new THREE.DirectionalLight(0xfff0cc, 1.4);
    dir.position.set(2, 5, 3);
    const fill = new THREE.DirectionalLight(hero.c1, 1.0);
    fill.position.set(-2, 2, 2);
    scene.add(amb, dir, fill);

    const stats = heroFinalStats(hero);
    const meshGroup = buildHeroMesh(hero, stats, 'blue');
    meshGroup.rotation.y = 0.25; // Slight heroic 3/4 turn
    scene.add(meshGroup);

    renderer.render(scene, camera);
    const dataUrl = canvas.toDataURL('image/png');
    HERO_PORTRAIT_CACHE[hero.id] = dataUrl;

    renderer.dispose();
    return dataUrl;
  } catch(e) {
    return '';
  }
}
