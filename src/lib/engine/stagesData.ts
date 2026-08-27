export interface StageOption {
  id: number;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  diffLabel: string;
  multiplier: number;
  desc: string;
}

export const STAGES_DATA: StageOption[] = [
  {
    id: 1,
    name: 'Cosmic Space',
    subtitle: 'Galaksi Bintang & Komet',
    icon: '🌌',
    color: '#00e5ff',
    bgGradient: 'from-[#0b1021] to-[#150a2a]',
    diffLabel: 'NORMAL',
    multiplier: 1.0,
    desc: 'Pertempuran di ruang angkasa berlatar bintang & nebula bercahaya. Musuh dalam kekuatan standar.'
  },
  {
    id: 2,
    name: 'Kutub Selatan',
    subtitle: 'Benua Es & Kristal Pembeku',
    icon: '❄️',
    color: '#3aa0e0',
    bgGradient: 'from-[#08182b] to-[#0c2e42]',
    diffLabel: 'HARD (+15%)',
    multiplier: 1.15,
    desc: 'Medan es licin dengan hujan salju abadi. Hero bot musuh memiliki stat HP & serangan +15% lebih tinggi.'
  },
  {
    id: 3,
    name: 'Gunung Berapi / Lava',
    subtitle: 'Kawah Obsidian & Percikan Api',
    icon: '🌋',
    color: '#ff4500',
    bgGradient: 'from-[#2b0808] to-[#42140c]',
    diffLabel: 'EXPERT (+30%)',
    multiplier: 1.3,
    desc: 'Retakan lava panas dan percikan bara api. Musuh +30% lebih tangguh dan respon bot lebih cepat.'
  },
  {
    id: 4,
    name: 'Metropolitan City',
    subtitle: 'Kota Cyberpunk Futuristik',
    icon: '🏙️',
    color: '#ff00b8',
    bgGradient: 'from-[#19082b] to-[#2d0c42]',
    diffLabel: 'NIGHTMARE (+45%)',
    multiplier: 1.45,
    desc: 'Lantai grid neon cyber dan pilar gedung tinggi. Bot musuh +45% HP/ATK dan sangat agresif.'
  },
  {
    id: 5,
    name: 'Pegunungan Cerah',
    subtitle: 'Puncak Hijau & Cahaya Emas',
    icon: '⛰️',
    color: '#2ea043',
    bgGradient: 'from-[#092b14] to-[#13421f]',
    diffLabel: 'MASTER (+60%)',
    multiplier: 1.6,
    desc: 'Pemandangan alam cerah di puncak gunung. Musuh +60% HP/ATK dengan taktik ganking intensif.'
  },
  {
    id: 6,
    name: 'Alam Kematian Hades',
    subtitle: 'Dunia Arwah & Api Nether',
    icon: '💀',
    color: '#9d00ff',
    bgGradient: 'from-[#1c082b] to-[#0a0214]',
    diffLabel: 'GODLIKE (+80%)',
    multiplier: 1.8,
    desc: 'Alam kegelapan arwah bawah tanah. Musuh berada dalam performa maksimal GODLIKE +80% ATK & DEF!'
  }
];
