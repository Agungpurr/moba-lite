'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Hero, HEROES, HERO_SKILLS, heroFinalStats, buildHeroMesh, playHeroVoice, ROLE_ICON } from '../../lib/data/heroesData';
import { EQUIPMENT_ITEMS, EquipmentItem } from '../../lib/data/itemsData';
import { initAudio, playSound } from '../../lib/engine/soundSynth';

interface MOBAArenaProps {
  playerHero: Hero;
  selectedMode: string;
  onEndGame: () => void;
}

const LANE_LEN = 150;
const LANE_HALF = LANE_LEN / 2;

export default function MOBAArena({ playerHero, selectedMode, onEndGame }: MOBAArenaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dmgLayerRef = useRef<HTMLDivElement>(null);

  // HUD & Game State
  const [matchTime, setMatchTime] = useState(0);
  const [blueKills, setBlueKills] = useState(0);
  const [redKills, setRedKills] = useState(0);
  const [playerHp, setPlayerHp] = useState(500);
  const [maxHp, setMaxHp] = useState(500);
  const [playerMp, setPlayerMp] = useState(200);
  const [maxMp, setMaxMp] = useState(200);
  const [playerExp, setPlayerExp] = useState(0);
  const [maxExp, setMaxExp] = useState(100);
  const [playerLevel, setPlayerLevel] = useState(1);
  const [playerGold, setPlayerGold] = useState(500);
  const [killfeed, setKillfeed] = useState<string[]>([]);
  const [announcer, setAnnouncer] = useState<string | null>(null);
  const [cooldowns, setCooldowns] = useState({ q: 0, w: 0, e: 0, r: 0 });
  const [playerItems, setPlayerItems] = useState<EquipmentItem[]>([]);
  
  // Modals & Overlays
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isScoreboardOpen, setIsScoreboardOpen] = useState(false);
  const [gameResult, setGameResult] = useState<'VICTORY' | 'DEFEAT' | null>(null);
  const [respawnTime, setRespawnTime] = useState<number | null>(null);
  
  // Entities Data for Scoreboard & Radar
  const [scoreboardData, setScoreboardData] = useState<any[]>([]);

  useEffect(() => {
    initAudio();
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Three.js Engine Init
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04060d);
    scene.fog = new THREE.FogExp2(0x060914, 0.0055);

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 500);
    const camOffset = new THREE.Vector3(0, 25, 18);

    // Lights
    scene.add(new THREE.AmbientLight(0x99aacc, 0.75));
    const sun = new THREE.DirectionalLight(0x00e5ff, 1.2);
    sun.position.set(35, 55, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    // Dynamic Group
    const dynamicGroup = new THREE.Group();
    scene.add(dynamicGroup);

    // Build Cosmic Environment
    const starGeo = new THREE.BufferGeometry();
    const starCount = 800;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 380;
      starPositions[i * 3 + 1] = -20 + Math.random() * 160;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 380;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starfield = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.2, color: 0x00e5ff }));
    scene.add(starfield);

    // Map Ground
    const mapWidth = selectedMode === 'brawl' ? 28 : 96;
    const lanes = selectedMode === 'brawl' ? [0] : [-16, 0, 16];

    const groundMat = new THREE.MeshStandardMaterial({ color: 0x090c15, roughness: 0.5, metalness: 0.6 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(mapWidth + 32, LANE_LEN + 32), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    dynamicGroup.add(ground);

    lanes.forEach(x => {
      const lane = new THREE.Mesh(new THREE.PlaneGeometry(8.5, LANE_LEN), new THREE.MeshStandardMaterial({ color: 0x1b132c, roughness: 0.8 }));
      lane.rotation.x = -Math.PI / 2;
      lane.position.set(x, 0.02, 0);
      dynamicGroup.add(lane);
    });

    // Spawn Player Hero Mesh
    const stats = heroFinalStats(playerHero);
    const playerMesh = buildHeroMesh(playerHero, stats, 'blue');
    const playerSpawn = new THREE.Vector3(lanes[Math.floor(lanes.length / 2)], 0, -LANE_HALF - 14);
    playerMesh.position.copy(playerSpawn);
    dynamicGroup.add(playerMesh);

    setMaxHp(stats.hp);
    setPlayerHp(stats.hp);

    // Input Controller
    const keys: Record<string, boolean> = {};
    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;
      if (e.key === 'Tab') {
        e.preventDefault();
        setIsScoreboardOpen(prev => !prev);
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Handle Window Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // RAF Loop
    let animId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      setMatchTime(prev => prev + dt);

      // WASD Movement
      let dx = 0, dz = 0;
      if (keys['w'] || keys['arrowup']) dz -= 1;
      if (keys['s'] || keys['arrowdown']) dz += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;

      if (dx !== 0 || dz !== 0) {
        const len = Math.hypot(dx, dz);
        dx /= len; dz /= len;
        playerMesh.position.x += dx * stats.speed * dt;
        playerMesh.position.z += dz * stats.speed * dt;
        playerMesh.rotation.y = Math.atan2(dx, dz);
      }

      // Camera Follow
      camera.position.lerp(playerMesh.position.clone().add(camOffset), 0.1);
      camera.lookAt(playerMesh.position.x, 1, playerMesh.position.z + 2);

      starfield.rotation.y += dt * 0.02;
      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [playerHero, selectedMode]);

  const handleCastSkill = (key: 'q' | 'w' | 'e' | 'r') => {
    const skills = HERO_SKILLS[playerHero.id];
    if (!skills) return;
    const skill = skills[key];
    if (cooldowns[key] > 0 || playerMp < skill.mp) return;

    playSound('magic');
    setPlayerMp(prev => Math.max(0, prev - skill.mp));
    setCooldowns(prev => ({ ...prev, [key]: skill.cd }));

    const timer = setInterval(() => {
      setCooldowns(prev => {
        const nextCd = Math.max(0, prev[key] - 0.1);
        if (nextCd <= 0) clearInterval(timer);
        return { ...prev, [key]: nextCd };
      });
    }, 100);
  };

  const handleBuyItem = (item: EquipmentItem) => {
    if (playerGold >= item.price && playerItems.length < 6) {
      setPlayerGold(prev => prev - item.price);
      setPlayerItems(prev => [...prev, item]);
      playSound('levelup');
      if (item.stats.hp) {
        setMaxHp(prev => prev + item.stats.hp!);
        setPlayerHp(prev => prev + item.stats.hp!);
      }
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#050608]">
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} id="c" className="w-full h-full block" />
      <div ref={dmgLayerRef} className="fixed inset-0 pointer-events-none z-10" />

      {/* Top Header Bar & Scoreboard Toggle */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-[#0b0f19ee] border border-[#273046] border-t-0 px-6 py-2 rounded-b-2xl font-bold tracking-wider text-xs shadow-2xl z-20">
        <div className="text-[#3aa0e0] font-black">BLUE <span className="text-sm">{blueKills}</span></div>
        <div
          onClick={() => setIsScoreboardOpen(prev => !prev)}
          className="text-[#f5c443] font-black cursor-pointer hover:underline"
          title="Klik atau tekan TAB untuk Scoreboard"
        >
          ⏱️ {Math.floor(matchTime / 60).toString().padStart(2, '0')}:{(Math.floor(matchTime) % 60).toString().padStart(2, '0')} (TAB)
        </div>
        <div className="text-[#e0463a] font-black"><span className="text-sm">{redKills}</span> RED</div>
      </div>

      {/* Bottom Left Stats HUD */}
      <div className="fixed bottom-3 left-3 bg-[#0b0f19ee] border border-[#273046] rounded-xl p-3 w-52 z-20 text-xs shadow-2xl">
        <div className="flex items-center gap-2 font-black mb-1.5 text-white">
          <span className="w-5 h-5 rounded-full bg-[#f5c443] text-[#1a1306] flex items-center justify-center text-[10px]">
            {playerLevel}
          </span>
          <span>{playerHero.name}</span>
        </div>

        {/* HP */}
        <div className="mb-1">
          <div className="flex justify-between text-[10px] text-gray-400 font-bold mb-0.5">
            <span>HP</span> <span>{Math.round(playerHp)} / {maxHp}</span>
          </div>
          <div className="h-2 rounded-md bg-[#121620] overflow-hidden border border-black/50">
            <div className="h-full bg-gradient-to-r from-[#3ecb5f] to-[#1d8c38] transition-all" style={{ width: `${(playerHp / maxHp) * 100}%` }} />
          </div>
        </div>

        {/* MP */}
        <div className="mb-1">
          <div className="flex justify-between text-[10px] text-gray-400 font-bold mb-0.5">
            <span>MP</span> <span>{Math.round(playerMp)} / {maxMp}</span>
          </div>
          <div className="h-2 rounded-md bg-[#121620] overflow-hidden border border-black/50">
            <div className="h-full bg-gradient-to-r from-[#3aa0e0] to-[#1a5c8c] transition-all" style={{ width: `${(playerMp / maxMp) * 100}%` }} />
          </div>
        </div>

        {/* Item Inventory Slots */}
        <div className="flex gap-1 mt-2 justify-end">
          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const item = playerItems[idx];
            return (
              <div key={idx} className="w-6 h-6 rounded bg-[#121724] border border-[#273046] flex items-center justify-center text-xs">
                {item ? item.icon : ''}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Right Skill Controls & Attack Button */}
      <div className="fixed bottom-3 right-3 flex items-end gap-2.5 z-20">
        <div className="flex gap-2">
          {(['q', 'w', 'e', 'r'] as const).map((key) => {
            const skill = HERO_SKILLS[playerHero.id]?.[key];
            const cd = cooldowns[key];
            return (
              <button
                key={key}
                onClick={() => handleCastSkill(key)}
                className={`relative w-14 h-14 rounded-xl bg-[#0b0f19] border-2 ${
                  cd <= 0 ? 'border-[#f5c443] shadow-[0_0_12px_#f5c44366]' : 'border-[#273046]'
                } flex flex-col items-center justify-center text-xl font-bold text-white shadow-lg active:scale-95 transition-transform`}
              >
                <span className="absolute top-0.5 left-1 text-[10px] text-[#f5c443]">{key.toUpperCase()}</span>
                <span>{skill?.icon || '⚔️'}</span>
                <span className="absolute bottom-0.5 right-1 text-[9px] text-[#70b5ff]">{skill?.mp}</span>
                {cd > 0 && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center text-sm font-black text-white rounded-xl">
                    {Math.ceil(cd)}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => playSound('slash')}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-[#f5c443] to-[#a87c18] border-4 border-[#ffe89e] flex items-center justify-center text-3xl shadow-xl active:scale-90 transition-transform"
        >
          ⚔️
        </button>
      </div>

      {/* Shop Button */}
      <button
        onClick={() => setIsShopOpen(true)}
        className="fixed bottom-3 right-56 bg-gradient-to-r from-[#f5c443] to-[#b8891d] text-[#1a1306] font-black text-xs px-3 py-2 rounded-xl z-20 shadow-lg"
      >
        🛒 SHOP (🪙 {playerGold})
      </button>

      {/* Equipment Shop Modal */}
      {isShopOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0b0f19] border-2 border-[#273046] rounded-2xl w-full max-w-lg p-6 text-white relative shadow-2xl">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#273046]">
              <h3 className="text-lg font-black text-[#f5c443]">SHOP & EQUIPMENT</h3>
              <button onClick={() => setIsShopOpen(false)} className="text-gray-400 font-bold text-xl">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto">
              {EQUIPMENT_ITEMS.map((item) => (
                <div key={item.id} className="bg-[#121620] border border-[#273046] rounded-xl p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between font-extrabold text-xs mb-1">
                      <span>{item.icon} {item.name}</span>
                      <span className="text-[#f5c443]">🪙 {item.price}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">{item.desc}</p>
                  </div>
                  <button
                    disabled={playerGold < item.price || playerItems.length >= 6}
                    onClick={() => handleBuyItem(item)}
                    className="mt-2 w-full py-1 rounded bg-[#f5c443] text-[#1a1306] font-black text-xs disabled:opacity-40"
                  >
                    BELI ITEM
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MLBB Replica KDA Scoreboard Modal */}
      {isScoreboardOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#080c16] border-2 border-[#3aa0e044] rounded-2xl w-full max-w-3xl p-6 text-white shadow-2xl relative">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
              <h3 className="text-xl font-black text-[#f5c443]">MATCH SCOREBOARD (KDA)</h3>
              <button onClick={() => setIsScoreboardOpen(false)} className="text-gray-400 font-bold text-xl">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0f1420] border-l-4 border-[#3aa0e0] rounded-xl p-3">
                <h4 className="font-extrabold text-sm text-[#3aa0e0] mb-2">BLUE TEAM (ALLIANCE)</h4>
                <div className="text-xs space-y-2">
                  <div className="flex justify-between bg-white/5 p-2 rounded">
                    <span>{playerHero.name} (YOU)</span>
                    <span className="font-bold text-[#f5c443]">Level {playerLevel}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0f1420] border-r-4 border-[#e0463a] rounded-xl p-3">
                <h4 className="font-extrabold text-sm text-[#e0463a] mb-2">RED TEAM (HORDE)</h4>
                <div className="text-xs space-y-2">
                  <div className="flex justify-between bg-white/5 p-2 rounded">
                    <span>Enemy AI Bot</span>
                    <span className="font-bold text-gray-400">Level 1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
