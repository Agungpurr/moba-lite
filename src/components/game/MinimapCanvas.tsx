'use client';

import React, { useRef, useEffect } from 'react';

interface EntityPos {
  x: number;
  z: number;
  team: 'blue' | 'red' | 'neutral';
  kind: 'hero' | 'minion' | 'tower' | 'jungle';
  isPlayer?: boolean;
}

interface MinimapProps {
  entities: EntityPos[];
}

export default function MinimapCanvas({ entities }: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background Arena map
    ctx.fillStyle = '#080b12dd';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Lanes lines
    ctx.strokeStyle = '#1d273a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(10, 10); ctx.lineTo(105, 105); // Mid lane
    ctx.stroke();

    // Map bounds: -40 to +40 world units
    const mapSize = 80;
    const toCanvasX = (worldX: number) => ((worldX + 40) / mapSize) * canvas.width;
    const toCanvasY = (worldZ: number) => ((worldZ + 40) / mapSize) * canvas.height;

    // Draw entities radar dots
    entities.forEach(en => {
      const cx = toCanvasX(en.x);
      const cy = toCanvasY(en.z);

      ctx.beginPath();
      if (en.isPlayer) {
        ctx.fillStyle = '#f5c443';
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      } else if (en.team === 'blue') {
        ctx.fillStyle = '#3aa0e0';
        ctx.arc(cx, cy, en.kind === 'hero' ? 3.5 : 2, 0, Math.PI * 2);
      } else if (en.team === 'red') {
        ctx.fillStyle = '#e0463a';
        ctx.arc(cx, cy, en.kind === 'hero' ? 3.5 : 2, 0, Math.PI * 2);
      } else {
        ctx.fillStyle = '#aa88ff';
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      }
      ctx.fill();
    });
  }, [entities]);

  return (
    <div className="absolute top-11 left-2.5 w-[115px] h-[115px] bg-[#080b12dd] border-2 border-[#273046] rounded-xl shadow-2xl overflow-hidden pointer-events-auto">
      <canvas ref={canvasRef} width={115} height={115} className="w-full h-full block" />
    </div>
  );
}
