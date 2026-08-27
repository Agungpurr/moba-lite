'use client';

import React, { useRef, useState } from 'react';

interface JoystickProps {
  onMove: (dirX: number, dirZ: number) => void;
  onEnd: () => void;
}

export default function Joystick({ onMove, onEnd }: JoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!baseRef.current) return;
    const rect = baseRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;
    const dist = Math.hypot(deltaX, deltaY);
    const maxRadius = 40;

    if (dist > maxRadius) {
      deltaX = (deltaX / dist) * maxRadius;
      deltaY = (deltaY / dist) * maxRadius;
    }

    setKnobPos({ x: deltaX, y: deltaY });
    setActive(true);

    const normX = deltaX / maxRadius;
    const normZ = deltaY / maxRadius;
    onMove(normX, normZ);
  };

  const handleTouchEnd = () => {
    setKnobPos({ x: 0, y: 0 });
    setActive(false);
    onEnd();
  };

  return (
    <div
      ref={baseRef}
      onMouseDown={handleTouchMove}
      onMouseMove={(e) => active && handleTouchMove(e)}
      onMouseUp={handleTouchEnd}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="absolute left-6 bottom-6 w-28 h-28 rounded-full bg-[#0b0f1999] border-2 border-[#273046ee] pointer-events-auto touch-none shadow-2xl flex items-center justify-center"
    >
      <div
        className="w-10 h-10 rounded-full bg-gradient-radial from-[#f5c443] to-[#8a6a1f] shadow-lg transition-transform"
        style={{ transform: `translate(${knobPos.x}px, ${knobPos.y}px)` }}
      />
    </div>
  );
}
