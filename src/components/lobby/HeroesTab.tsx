'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  HEROES,
  Hero,
  HERO_LORE,
  HERO_SKILLS,
  ROLE_ICON,
  heroFinalStats,
  buildHeroMesh,
  playHeroVoice,
} from '../../lib/engine/heroesData';

export default function HeroesTab() {
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedHero, setSelectedHero] = useState<Hero>(HEROES[0]);
  const previewRef = useRef<HTMLDivElement>(null);

  // Filter heroes by role & search
  const filteredHeroes = HEROES.filter((h) => {
    const roleMatches = selectedRole === 'ALL' || h.roles.includes(selectedRole);
    const nameMatches = h.name.toLowerCase().includes(searchQuery.toLowerCase());
    return roleMatches && nameMatches;
  });

  // Render 3D WebGL Hero Preview Pedestal
  useEffect(() => {
    const container = previewRef.current;
    if (!container || !selectedHero) return;

    container.innerHTML = '';
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 280;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 5.2);
    camera.lookAt(0, 1.15, 0);

    const amb = new THREE.AmbientLight(0xffffff, 0.9);
    const dir = new THREE.DirectionalLight(0xffe8bb, 1.3);
    dir.position.set(3, 8, 5);
    const point = new THREE.PointLight(selectedHero.c1, 1.5, 10);
    point.position.set(0, 2, 2);
    scene.add(amb, dir, point);

    // Pedestal
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x161d2e, roughness: 0.5, metalness: 0.8 });
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, 0.3, 24), pedMat);
    ped.position.y = -0.15;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.04, 12, 32),
      new THREE.MeshStandardMaterial({ color: selectedHero.c1, emissive: selectedHero.c1, emissiveIntensity: 0.8 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0;
    scene.add(ped, ring);

    // Hero 3D Mesh
    const stats = heroFinalStats(selectedHero);
    const meshGroup = buildHeroMesh(selectedHero, stats, 'blue');
    scene.add(meshGroup);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (meshGroup) meshGroup.rotation.y += 0.012;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
    };
  }, [selectedHero]);

  const handleHeroClick = (hero: Hero) => {
    setSelectedHero(hero);
    playHeroVoice(hero);
  };

  const lore = HERO_LORE[selectedHero.id];
  const skills = HERO_SKILLS[selectedHero.id];
  const stats = heroFinalStats(selectedHero);

  return (
    <div className="flex-1 flex flex-col p-6 text-white overflow-hidden select-none">
      {/* Title & Search Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3 border-b border-[#273046] pb-3">
        <div>
          <h2 className="text-2xl font-black text-[#f5c443] tracking-widest flex items-center gap-2">
            <span>🦸</span> GALERI 22 HERO CHAMPIONS
          </h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">
            Jelajahi keahlian, lore, atribut, dan model 3D dari seluruh hero Arena Clash.
          </p>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama hero..."
          className="px-4 py-2 rounded-xl bg-[#101622] border border-[#273046] text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#f5c443] w-full md:w-64"
        />
      </div>

      {/* Role Filters */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
        {['ALL', 'Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'].map((role) => (
          <button
            key={role}
            onClick={() => setSelectedRole(role)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wider transition-all whitespace-nowrap ${
              selectedRole === role
                ? 'bg-[#f5c443] text-[#1a1306] shadow-[0_0_12px_#f5c44366]'
                : 'bg-[#101622] border border-[#273046] text-gray-400 hover:text-white'
            }`}
          >
            {role !== 'ALL' && ROLE_ICON[role]} {role}
          </button>
        ))}
      </div>

      {/* Main Grid: Left Roster, Right 3D Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 overflow-hidden">
        {/* Left: Hero Cards Roster */}
        <div className="md:col-span-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 overflow-y-auto max-h-[calc(100vh-230px)] pr-1">
          {filteredHeroes.map((hero) => {
            const isSelected = selectedHero.id === hero.id;
            return (
              <div
                key={hero.id}
                onClick={() => handleHeroClick(hero)}
                className={`relative bg-[#0b0f19ee] border-2 rounded-xl p-2.5 cursor-pointer flex flex-col items-center justify-between transition-all hover:scale-105 ${
                  isSelected ? 'border-[#f5c443] bg-[#161f33] shadow-[0_0_16px_#f5c44366]' : 'border-[#273046]'
                }`}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-xl font-bold mb-1 shadow-md"
                  style={{ backgroundColor: `#${hero.c1.toString(16).padStart(6, '0')}` }}
                >
                  {ROLE_ICON[hero.roles[0]] || '⚔️'}
                </div>
                <span className="text-xs font-extrabold text-white">{hero.name}</span>
                <span className="text-[9px] text-gray-400 font-bold">{hero.roles.join('/')}</span>
              </div>
            );
          })}
        </div>

        {/* Right: Selected Hero 3D Pedestal & Skills */}
        <div className="bg-[#0b0f19ee] border-2 border-[#273046] rounded-2xl p-4 flex flex-col justify-between overflow-y-auto max-h-[calc(100vh-230px)] shadow-2xl">
          <div>
            {/* 3D Pedestal Canvas */}
            <div
              ref={previewRef}
              className="w-full h-44 rounded-xl bg-black/40 border border-white/5 mb-3 overflow-hidden relative"
            />

            <div className="flex justify-between items-center mb-1">
              <h3 className="text-xl font-black text-white">{selectedHero.name}</h3>
              <button
                onClick={() => playHeroVoice(selectedHero)}
                className="px-2.5 py-1 rounded-lg bg-[#162032] border border-[#273046] hover:border-[#f5c443] text-xs font-bold text-[#f5c443] flex items-center gap-1"
              >
                🔊 Voice
              </button>
            </div>

            <p className="text-[11px] text-gray-400 font-semibold italic mb-3">"{lore?.quote || ''}"</p>

            {/* Base Stats */}
            <div className="grid grid-cols-3 gap-2 mb-3 bg-[#121620] p-2 rounded-xl text-center text-xs border border-[#273046]">
              <div><span className="text-gray-400 text-[10px] block">HP</span><span className="font-extrabold text-[#3ecb5f]">{stats.hp}</span></div>
              <div><span className="text-gray-400 text-[10px] block">ATK</span><span className="font-extrabold text-[#e0463a]">{stats.atk}</span></div>
              <div><span className="text-gray-400 text-[10px] block">SPEED</span><span className="font-extrabold text-[#3aa0e0]">{stats.speed.toFixed(1)}</span></div>
            </div>

            {/* Skills */}
            {skills && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-black text-[#f5c443]">SKILLS & ABILITIES</h4>
                {Object.entries(skills).map(([key, sk]) => (
                  <div key={key} className="bg-[#121620] border border-[#273046] rounded-lg p-1.5 flex items-center gap-2 text-xs">
                    <span className="text-lg">{sk.icon}</span>
                    <div className="flex-1">
                      <div className="flex justify-between font-bold">
                        <span>{sk.name}</span>
                        <span className="text-[9px] text-[#70b5ff]">{sk.mp} MP</span>
                      </div>
                      <p className="text-[9px] text-gray-400 line-clamp-1">{sk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
