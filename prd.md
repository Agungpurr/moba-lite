# Product Requirement Document (PRD) — ARENA CLASH: Mini MOBA 3D

## 1. Ikhtisar Produk (Product Overview)

**ARENA CLASH** adalah game browser WebGL Mini MOBA 3D yang dirancang berbasis HTML5 & Three.js tanpa memerlukan instalasi/download file besar. Game ini menghadirkan pengalaman bermain MOBA 5v5 ala Mobile Legends / Wild Rift langsung di peramban web (PC dan Perangkat Seluler/Mobile) dengan grafis 3D modern, 14 hero unik, sistem skill lengkap, toko item, audio synthesizer bawaan, serta kontrol joystick & tombol serang yang intuitif.

---

## 2. Fitur Utama & Spesifikasi Modul

### 2.1 Mode Permainan (Game Modes)
1. **⚡ Mode Brawl (1 Lane)**:
   - Pertempuran 5v5 cepat dalam 1 lane utama.
   - Tanpa area *jungle*, fokus pada pertempuran antar hero dan penghancuran menara (tower) & base musuh secepat mungkin.
2. **🏆 Mode Classic (3 Lanes)**:
   - Peta penuh 3 lane (Top, Mid, Bottom).
   - Dilengkapi area *Jungle*, *Monster Camp*, *Turtle* (memberikan buff tim +15% ATK/SPD selama 45 detik), dan *Lord* (memberikan buff tim +25% ATK/SPD selama 60 detik).

---

### 2.2 Roster & Sistem Hero (22 Hero Unik)
Setiap hero memiliki atribut peran (*role*), senjata khas 3D, serta 4 skill aktif (Q, W, E, R).

| Hero | Peran (*Role*) | Senjata | Deskripsi Skill Utama |
| :--- | :--- | :--- | :--- |
| **Zain** | Assassin / Fighter | Wind Edge | Wind Shadow (Blink & Crit), Gust Slash, Aerial Assault, Gale Supremacy |
| **Sitara** | Support / Healer | Spirit Blossom Staff | Healing Breeze, Nature Embrace, Root Bind, World Tree Blessing |
| **Sonya** | Fighter / Warrior | Phoenix Blade | Blazing Strike, Phoenix Wings (+Speed), Inferno Rush, Solar Nova |
| **Zepher** | Mage / Strategist | Azure Rune Blade | Flow State, Aqua Prison, Leviathan Spear, Ocean of Infinity |
| **Bryan** | Mage / Assassin | Void Reaver | Void Step, Shadow Erasure, Gravity Well, Black Horizon |
| **Kirana**| Fighter / Tank | Dark Greatsword | Death Slash, Soul Harvest, Oblivion Charge, Grave Sovereign |
| **Shakira**| Mage / Support | Soulbound Tome | Raise Undead, Curse of Decay, Necro Shield, Requiem of Fallen |
| **Akira** | Assassin / Fighter | Thunder Edge | Thunder Assault, Electro Shroud, Chain Strike, Thunder God Wrath |
| **Rurik** | Tank | Mace | Slam area, Iron Shield 200 HP, Dash, Titan Slam Knockup |
| **Sable** | Assassin | Dagger | Shadow Step (blink & kritikal), Fan of Daggers, Stealth, Death Lotus |
| **Voss** | Fighter | Sword | Blade Cleave, War Roar (+Lifesteal), Charge, Execution Slash |
| **Nyra** | Mage | Staff | Arcane Bolt, Frost Nova (Slow 50%), Mana Shield, Meteor Burst |
| **Kestrel**| Marksman | Bow | Precision Shot, Strafe (+Atk Speed), Volley, Trueshot Arrow |
| **Doran** | Tank / Fighter | Axe | Axestrike, Iron Skin, Battle Cry, Berserker Rampage |
| **Lira** | Support | Orb | Radiant Light, Healing Wave, Speed Aura, Divine Blessing |
| **Zane** | Assassin / Fighter | Dualblade | Dual Slash, Shadow Dash, Evasion, Bladedance |
| **Mira** | Mage / Support | Staff | Spark, Chain Lightning, Barrier, Elemental Storm |
| **Grix** | Marksman | Crossbow | Bolt Shot, Explosive Trap, Camouflage, Bombardment |
| **Tessa** | Fighter | Sword | Slash, Shield Bash, Counter stance, Vortex Slash |
| **Orin** | Mage | Staff | Fireball, Flame Ring, Teleport, Dragon Flame |
| **Vesna** | Tank / Support | Shield | Shield Slam, Fortify, Guard Ally, Sanctuary |
| **Kade** | Marksman / Assassin | Bow | Snipe, Shadow Dodge, Piercing Arrow, Rain of Arrows |

#### 2.2.1 Detail Lore, Jalan Cerita, Voiceover & Rincian Skill Hero
- **Penjelasan Detail & Gelar**: Setiap hero dilengkapi gelar (*title*), jalan cerita (*story lore*), dan perincian peran.
- **Daftar Detail Skill Lengkap (Q, W, E, R)**: Pada panel pratinjau pemilihan hero, ditampilkan rincian lengkap 4 skill aktif (Nama skill, konsumsi Mana/MP, Cooldown detik, dan penjelasan fungsi skill).
- **Voiceover Bahasa Indonesia Alami (`playHeroVoice`)**: Menggunakan **Indonesian Audio Speech Engine (`tl=id`)** yang mengucapkan dialog suara hero dalam Bahasa Indonesia murni yang fasih tanpa aksen bahasa Inggris (Suara wanita alami jernih untuk female heroes & suara pria berat untuk male heroes).
- **Interactive Voice Quote Box (💬)**: Kotak dialog suara melayang di bawah pratinjau 3D yang dapat diklik untuk mendengarkan kembali quote hero.

---

### 2.3 Sistem Kontrol & Navigasi (Control System)
- **Joystick Analog Sentuh (Hanya Mode Mobile/Touch)**: Tersembunyi secara otomatis pada mode PC/Desktop untuk menjaga kebersihan layar, dan **muncul khusus pada mode Ponsel/Layar Sentuh** (`@media (pointer: coarse)` atau interaksi sentuh).
- **Tombol Serang Utama (⚔️ Basic Attack Button)**: Tombol lingkaran di kanan bawah HUD untuk mengunci dan menyerang target musuh secara otomatis (dapat ditekan via layar atau tombol keyboard **`Space`** / **`A`**).
- **Pengunci Target (Target Lock Ring)**: Lingkaran 3D merah/emas berputar di bawah musuh yang sedang dikunci beserta indikator panah melayang.
#### 2.3.1 Engine Efek Visual Skill 3D Unik Tiap Tombol (Skill 1, 2, 3, 4 VFX)
Setiap tombol skill (Skill 1/Q, Skill 2/W, Skill 3/E, Skill 4/R) memiliki **efek visual 3D yang 100% berbeda dan spesifik**:
- 🌊 **Zepher (Water Sage)**:
  - **Skill 1 (Q)**: `AquaShieldOrb` — Perisai air hydro 3D berputar mengelilingi hero.
  - **Skill 2 (W)**: `AquaPrisonDome` — Kubah gelembung air 3D mengurung target.
  - **Skill 3 (E)**: `3DWaterSpear` — Proyektil tombak air 3D meluncur cepat.
  - **Skill 4 (R)**: `ZepherOceanPortal` — Membuka **Portal Ombak Lautan 3D selama 12 detik** yang menyemburkan **Tsunami Global tiap 3 detik** ke seluruh map:
    - **Efek Musuh**: Stun 0.6 detik, pengurang damage (-30% ATK), slow (-50% SPD), & damage magic 1.0x (*Tower & Base kebal*).
    - **Efek Tim**: Heal +20% HP, buff speed (+35%), & buff serangan (+25% ATK).
- 🌪️ **Zain (Gale Shadow)**:
  - **Skill 1 (Q)**: `WindDashClones` — Blink cepat meninggalkan 3 bayangan angin 3D.
  - **Skill 2 (W)**: `3DTornado` — Tornado angin 3D menyedot musuh ke pusat.
  - **Skill 3 (E)**: `AerialWindStrike` — Tebasan silang bilah angin 3D dari udara.
  - **Skill 4 (R)**: `GiantHurricane` — Badai hurricane 3D raksasa menebas area 4 kali.
- 🔥 **Sonya (Phoenix Valkyrie)**:
  - **Skill 1 (Q)**: `BlazingSlash` — Tebasan sabit api membara.
  - **Skill 2 (W)**: `PhoenixWingsAura` — Kepakan sayap api Phoenix 3D di punggung hero.
  - **Skill 3 (E)**: `3DPhoenix` — Burung Phoenix api 3D terbang membakar jalur musuh.
  - **Skill 4 (R)**: `SolarNova` — Ledakan matahari Solar Nova + pilar api.
- 🌳 **Sitara (Nature Healer)**:
  - **Skill 1 (Q)**: `LeafWindBreeze` — Angin putar daun hijau 3D memulihkan HP.
  - **Skill 2 (W)**: `NatureFlowerRing` — Lingkaran bunga mekar penyembuh tim.
  - **Skill 3 (E)**: `RootEntangle` — Akar tanaman 3D keluar dari tanah mengikat kaki musuh.
  - **Skill 4 (R)**: `3DWorldTree` — Pohon Suci Spirit 3D tumbuh menjulang dengan pilar sinar.
- 🔮 **Bryan (Void Sovereign)**:
  - **Skill 1 (Q)**: `VoidStepBlink` — Portal distorsi void ungu.
  - **Skill 2 (W)**: `VoidBeamStrike` — Sinar laser void menembus musuh.
  - **Skill 3 (E)**: `VoidSingularity` — Lubang hitam void 3D menyedot gravitasi area.
  - **Skill 4 (R)**: `BryanGlobalBlackHole` — Membuka **Lubang Hitam Void 3D selama 12 detik** yang secara otomatis **menghisap seluruh hero & minion musuh se-map tiap 3 detik** ke pusat area (*Tower/Turret & Base kebal hisapan*), memberikan damage sihir 2.4x & Silence 1.5s.
- ⚡ **Akira (Thunder Assassin)**:
  - **Skill 1 (Q)**: `VoltDashTrail` — Dash listrik meninggalkan jejak petir di tanah.
  - **Skill 2 (W)**: `ElectroShieldField` — Bola perisai petir 3D berputar di sekitar hero.
- 💀 **Shakira (Necro Sovereign)**:
  - **Skill 1 (Q)**: `RaiseUndead` — Proyektil roh tengkorak sihir.
  - **Skill 2 (W)**: `CurseOfDecay` — Awan debuff menyerap defense & MP musuh.
  - **Skill 3 (E)**: `BoneShieldBarrier` — 3 perisai tengkorak berputar melindungi tubuh.
- 🏹 **Grix (Penembak Jitu)**:
  - **Skill 2 (W)**: `GrixIronWall` — Memanggil **Benteng Tembok 3D (800 HP, 20 detik)** di depan hero yang menyerap serangan & menarik target musuh/minion untuk menyerangnya dahulu, meledak hancur bila HP habis.
  - **Skill 4 (R)**: `GrixGiantBomb` — Memanggil **Bom Raksasa 3D jatuh dari langit** ke posisi target yang meledak hebat memberikan damage area 3.5x (*Menara/Tower & Base kebal damage*).

---

### 2.4 Sistem Respawn & Kematian Hero
- **Timer Respawn Dinamis**: Saat hero player tumbang, waktu respawn dihitung berdasarkan formula `5 detik + (Level Hero - 1)` (Maksimal 15 detik).
- **UI Overlay Kematian (`#respawnOverlay`)**: Tampilan latar gelap transparan dengan teks besar "HERO TUMBANG!" dan angka hitung mundur detik hingga hero bangkit.
- **Lokasi Spawn/Respawn**: Hero player & AI (Alliance & Horde) muncul di **area belakang Base tim** (`z = ±(LANE_HALF + 9)`).
- **Mekanisme Respawn**: Saat timer mencapai angka 0, HP & MP hero terisi penuh 100%, status Stun dibersihkan total (`stunTimer = 0`), Kecepatan Gerak dipulihkan 100% (`speed = baseSpeed`), hero dipindahkan (*teleport*) kembali ke belakang Base tim, dan pesan "HERO BANGKIT!" muncul.
- **Sistem Penguncian Target Otomatis Real-Time (`findNextNearestTarget`)**: Saat target musuh yang diserang tumbang (`target.dead === true`), hero player secara otomatis mencari dan mengunci target musuh terdekat berikutnya (Hero > Minion > Tower) tanpa jeda atau berhenti (*bengong*).
- **Proteksi Koordinat & Elevasi Tanah (`position.y >= 0`)**: Sistem validasi vektor arah dan koordinat mencegah nilai `NaN` sehingga hero player tidak pernah tenggelam atau hilang di bawah peta.
- **Sistem Pengelolaan Stun & CC Prosedural (`applyStun`)**: Stun dikelola secara independen lewat `stunTimer` tanpa merusak nilai dasar `speed` hero, mencegah bug pergerakan macet di area Lord maupun setelah bangkit dari kematian.
- **Perluasan Panjang Jalur Map (`LANE_LEN = 150`, `LANE_HALF = 75`)**: Map diperpanjang menjadi 150 unit untuk memberikan jarak yang lapang antar menara dan base.
- **Pemisahan Jarak Menara & Base (`zRatio: 0.28, 0.60, 0.84`)**:
  - **Outer Tower 1 (Terdepan)**: $z = \pm 21.0$ (2,500 HP, 65 ATK, 20 DEF).
  - **Inner Tower 2 (Tengah)**: $z = \pm 45.0$ (3,800 HP, 90 ATK, 30 DEF) — **Berjarak 24.0 unit dari Tower 1**.
  - **Inhibitor Tower 3 (Dalam)**: $z = \pm 63.0$ (5,200 HP, 120 ATK, 40 DEF) — **Berjarak 18.0 unit dari Tower 2**.
  - **Base Kristal**: $z = \pm 83.0$ (7,500 HP, 40 DEF, 140 ATK) — **Berjarak 20.0 unit dari Inhibitor Tower 3**.
  - **Hasil**: Jarak antar menara (24 unit) jauh melebihi jangkauan serang menara (11.5 unit), sehingga saat hero melee/minion menyerang Tower 1, Tower 2 atau Base **tidak akan pernah lagi ikut menyerang secara bersamaan**.
- **Buff Status Minion**: Minion diperkuat menjadi **220 HP, 18 ATK, dan 10 DEF**.
- **Kekebalan & Kematian Menara**: Menara yang hancur (`this.dead === true`) seketika berhenti menembak dan tidak dapat menyerang lagi.

---

### 2.5 Ekonomi & Toko Item (Item Shop)
- **Gold Generation**: Hero mendapatkan pasif +2 Gold per detik, serta bonus Gold dari *Last Hit* Minion (+16G), Jungle Camp (+60G), Turtle (+120G), Lord (+220G), Menara (+150G), dan Hero Musuh (+45G).
- **Progresi & Pembelian Item Otomatis AI**: Hero AI (kawan maupun musuh) mendapatkan EXP & Gold secara pasif serta dari *kill*. Saat Gold mencukupi, AI akan **otomatis membeli item** rekomendasi sesuai perannya (Tank, Fighter, Assassin, Mage, Marksman, Support) hingga 6 slot terisi.
- **Kategori Toko**:
  1. *Attack* (Meningkatkan Damage ATK & Lifesteal)
  2. *Magic* (Meningkatkan Magic Damage & Cooldown Reduction / CDR)
  3. *Defense* (Meningkatkan HP Maksimal & Armor Defense)
  4. *Movement* (Sepatu penambah Kecepatan Gerak / Movement Speed)
- **Slot Inventaris**: Setiap hero memiliki 6 slot item di HUD kanan.

---

### 2.6 Sistem Announcer, Killstreak & Audio FX
- **Audio Synthesizer (Web Audio API)**: Efek suara prosedural tanpa dependency audio eksternal (*slash, shoot, magic, boom, heal, levelup, kill*).
- **Killstreak Announcer**: Spanduk pengumuman visual & suara untuk *FIRST BLOOD!*, *DOUBLE KILL!*, *TRIPLE KILL!*, dan *SAVAGE!*.
- **Floating Combat Text**: Angka damage melayang di atas target saat terkena serangan (`-35`, `+Heal`, `+60G`, `LEVEL UP!`).
- **Overhead Health Bar Sprite**: Bar HP 3D melayang di atas unit yang menampilkan **Nama & Level Hero** (`Lvl X • NamaHero`), **Nama Minion** (`Alliance Minion / Horde Minion`), serta nama Menara & Monster Jungle dengan pembaharuan level real-time saat naik level.
- **Scoreboard KDA Dual-Panel Mobile Legends Style (Tombol TAB / Klik Topbar)**:
  - **Tampilan Papan Skor Resmi Mobile Legends**: Tampilan modal kaca frosted futuristik berdesain 2 kolom split panel (Alliance Biru vs Horde Merah).
  - **Header Bar Ringkasan Tim**: Menampilkan Skor Kill Turtle (`🐢`), Skor Hancur Menara (`🗼`), Total Networth Gold Tim (`24.3k $`), Lambang `VS` menyala, dan Timer Durasi Pertandingan.
  - **Statistik Lengkap K / D / A (Kill / Death / Assist)**: Mengacak & mencatat skor **Assists (🤝 A)** untuk hero kawan yang memberikan damage dalam rentang 8 detik sebelum hero musuh terbunuh (+25 Gold Bonus Assist).
  - **Bust Portrait Avatar Realistis & Badge Level (`getHeroAvatarDataUrl`)**: Menggunakan generator foto/potret avatar 2D Canvas per hero (mencakup elemen visual busana armor, bentuk rambut/helm, glowing eyes, gradien tema hero `c1`, dan overlay icon peran) menggantikan inisial teks dua huruf. Avatar bulat dilengkapi badge level di pojok kiri bawah (`Lvl X`), nama hero, serta highlight khusus baris pemain (⭐).
  - **Sistem Pembelian Item Otomatis AI Berdasarkan Peran (`checkAutoBuyItem`)**: Hero AI (Alliance & Horde) secara otomatis membeli item bertahap sesuai urutan rekomendasi peran (*Tank, Fighter, Assassin, Mage, Marksman, Support*) setiap kali Gold mencukupi saat bertarung.
  - **Pembeda Visual Gambar/Icon & Latar Warna Item (`icon` & `imgBg`)**: Setiap item toko memiliki **ikon visual unik (seperti ⚔️ BOD, 🏹 DHS, 🩸 Haas, 🔮 Holy Crystal, ⚡ Lightning Truncheon, ❄️ Ice Queen, 🛡️ Athena, 🧊 Dominance, 👑 Immortality)** serta badge latar warna khas yang langsung terbaca real-time pada Scoreboard Tab dan HUD inventaris.
  - **6 Slot Build Item Real-Time**: Slot item build 6 slot per hero yang memperlihatkan barang/item yang telah dibeli oleh seluruh hero di tim kawan maupun tim musuh.

---

### 2.8 Estetika & Visual 3D Luar Angkasa (Cosmic Universe UI/UX)
- **Tema Luar Angkasa Cosmic Alam Semesta (`buildCosmicSpaceEnvironment`)**:
  - **Starfield 3D Particle Cloud**: 1.400+ partikel bintang berkedip dengan palet warna emas, cyan, magenta, dan violet yang berputar perlahan di latar belakang angkasa.
  - **Shooting Comet Generator**: Efek komet melintas secara periodik (setiap 3.5 detik) dengan ekor cahaya plasma berpenampilan futuristik.
  - **Cosmic Galaxy Nebula Rings**: Cincin nebula raksasa transparan yang mengelilingi seluruh arena pertempuran.
- **Upgrade Tampilan Obelisk Tower (`makeTower`)**: Menara pertahanan dengan desain obeliks obsidian bertingkat, inti kristal 3D melayang (*emissive intensity 1.2*), serta dual cincin energi celestial (`TorusGeometry`) yang berputar secara dinamis.
- **Upgrade Tampilan Base Citadel Nexus (`makeBase`)**: Base camp berupa altar bintang oktagonal dengan 4 pilar kristal melayang dan kristal Nexus Icosahedron raksasa yang mengapung dan berotasi di tengah altar.
- **Upgrade Tampilan Minion Mech Cyber-Astral (`minionMesh`)**: Minion berupa robot tempur futuristik (*Cyber-Astral Mech*) dengan helm visor menyala (`#00f0ff` untuk Alliance, `#ff1744` untuk Horde), bantalan bahu plasma, dan pedang energi arm blade.

---

### 2.7 Ekosistem Hutan (Jungle, Turtle & Lord)
- **Lokasi Peta (Arena Pit Khusus Terjauh Di Luar Jalur/Lane)**:
  - 🐢 **Turtle Pit**: Berada di ceruk arena batu khusus terjauh **DI LUAR jalur kiri** (`x = -42, z = 0`), terpisah jauh 26 unit dari jalur pergerakan minion.
  - 👹 **Lord Titan Pit**: Berada di ceruk arena batu khusus terjauh **DI LUAR jalur kanan** (`x = 42, z = 0`), terpisah jauh 26 unit dari jalur pergerakan minion.
  - 🐾 **Jungle Camps**: Memiliki 4 ceruk arena lumut 3D khusus (`makeJungleCampPit`) di area luar jalur terluar (`x = ±34, z = ±22`), terpisah jauh 18 unit di sebelah luar jalur terluar.
- **Visualisasi Mesh 3D Realistis**:
  - **Turtle 🐢**: Kura-kura raksasa 3D dengan tempurung heksagonal, sirip renang, kepala dan mata menyala biru toska.
  - **Lord Titan 👹**: Demon Lord Titan raksasa dengan helm bertanduk merah, armor bahu 3D, inti kristal dada, dan Pedang Besar 3D (*Lord Greatsword*).
- **Kekebalan Mutlak Terhadap Sedotan & Tarikan Skill (`en.team === 'neutral'`)**:
  - Monster Hutan, Turtle, dan Lord Titan **KEBAL 100% TERHADAP TARIKAN/HISAPAN SKILL** (seperti Lubang Hitam Void Bryan `triggerGlobalVoidSuction` dan Bom Raksasa Grix).
  - Monster netral tidak akan pernah tersedot, tergeser, atau berpindah posisi dari ceruk pit mereka akibat skill pergeseran area.
- **Mekanisme Proteksi Skill Area Suaka Hutan (Neutral Sanctuary Skill Protection System)**:
  - Skill area atau global yang dikeluarkan hero **di luar zona suaka hutan (`canSkillHitNeutralTarget`) TIDAK AKAN mengenai atau mempengaruhi** monster hutan, Turtle, maupun Lord.
  - Hero harus berada atau mengarahkan skill **tepat di dalam zona suaka ceruk spesifik** unit netral tersebut.
  - Skill yang dikeluarkan di suaka Turtle **hanya akan mengenai Turtle** (Lord dan Jungle Camp di zona lain tidak akan terkena), dan sebaliknya!
- **Skill Aktif Lord (Ground Slam Stun)**:
  - Setiap 6–8 detik saat bertarung, Lord menghantamkan pedang besarnya ke tanah melepaskan **Shockwave Nova 3D (Radius 7.5)** yang memberikan damage 1.8x ATK dan **meng-Stun seluruh musuh di sekitarnya selama 1.5 detik**!

---

## 3. Arsitektur Teknis (Technical Architecture)

- **Bahasa & Library**: HTML5, Vanilla JavaScript (ES6+), Vanilla CSS3, [Three.js r128](https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js).
- **Struktur Berkas**:
  - `index.html`: Berkas utama HTML, tampilan HUD, canvas WebGL, dan loop permainan utama.
  - `heroes.js`: Modul JavaScript terpisah khusus untuk data 14 Roster Hero, atribut peran, definisi skill (Q, W, E, R), serta sistem pembentuk visual & aksesoris 3D unik per hero.
- **Rendering Engine**: WebGL Renderer dengan pencahayaan *Directional Light*, shadow map enabled, prosedur material HSL/RGB, serta sistem partikel bawaan (*RingGeometry*, *SphereGeometry*).

---

## 4. Persyaratan Non-Fungsional (Non-Functional Requirements)

1. **Performa & FPS**: Berjalan lancar pada 60 FPS di peramban desktop modern (Chrome, Edge, Firefox, Safari) dan 30+ FPS pada perangkat smartphone Android/iOS.
2. **Responsivitas Layar**: Menggunakan viewport fleksibel (`width=device-width, initial-scale=1, viewport-fit=cover`) yang mendukung layar penuh (Fullscreen landscape) pada HP dan Monitor Desktop.
3. **Tanpa Install / Zero Dependency Network**: Menggunakan Web Audio API untuk efek suara sintetis tanpa perlu mengunduh berkas `.mp3` atau `.wav` tambahan.

---

## 5. Rencana Pengujian & Verifikasi (Verification & Testing)

1. **Pengujian Sistem Respawn**:
   - Biarkan hero player mati akibat diserang tower/hero musuh.
   - Pastikan overlay hitung mundur muncul dan berkurang tiap detik.
   - Verifikasi hero bangkit kembali di Base dengan HP/MP penuh saat timer mencapai 0.
2. **Pengujian Tombol Serang**:
   - Tekan tombol ⚔️ di HUD atau tekan tombol `Space` / `A` pada keyboard.
   - Pastikan hero mengunci target terdekat, lingkaran merah *Target Lock Ring* muncul, dan efek percikan tebasan/proyektil serta animasi lunge terlihat jelas.
3. **Pengujian Akhir Pertandingan**:
   - Hancurkan Base musuh untuk memastikan layar **VICTORY** muncul.
   - Biarkan Base kawan hancur untuk memastikan layar **DEFEAT** muncul.
