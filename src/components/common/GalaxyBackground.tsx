'use client';

import React, { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

interface ShootingStar {
  id: number;
  top: number;
  left: number;
  duration: number;
  delay: number;
}

export default function GalaxyBackground() {
  const [stars, setStars] = useState<Star[]>([]);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    const colors = ['#f5c443', '#70b5ff', '#c084fc', '#f472b6', '#38bdf8', '#ffffff'];
    const generatedStars: Star[] = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 4 + 2,
      delay: Math.random() * 5,
    }));
    setStars(generatedStars);

    const generatedShootingStars: ShootingStar[] = Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      top: Math.random() * 60,
      left: Math.random() * 80,
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 10,
    }));
    setShootingStars(generatedShootingStars);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#03050a]">
      {/* Deep Galaxy Nebulae */}
      <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-purple-900/30 via-indigo-900/20 to-transparent blur-[120px] animate-nebula-slow" />
      <div className="absolute top-[30%] -right-[15%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-bl from-cyan-900/30 via-blue-900/20 to-transparent blur-[130px] animate-nebula-slow-reverse" />
      <div className="absolute -bottom-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-pink-900/20 via-purple-900/20 to-amber-900/15 blur-[140px] animate-pulse-slow" />

      {/* Cosmic Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-gradient-to-r from-violet-600/10 via-cyan-500/10 to-amber-500/10 blur-[100px]" />

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((ss) => (
        <div
          key={ss.id}
          className="absolute h-[2px] bg-gradient-to-r from-transparent via-[#70b5ff] to-white rounded-full animate-shooting-star"
          style={{
            top: `${ss.top}%`,
            left: `${ss.left}%`,
            width: '120px',
            animationDuration: `${ss.duration}s`,
            animationDelay: `${ss.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
