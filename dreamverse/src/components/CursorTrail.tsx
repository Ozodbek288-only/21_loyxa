"use client";

import React, { useEffect, useState } from "react";

export function CursorTrail() {
  const [pos, setPos] = useState({ x: -300, y: -300 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
      }}
      className="pointer-events-none fixed top-0 left-0 z-10 hidden md:block w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.12)_0%,rgba(56,189,248,0.05)_45%,transparent_70%)] transition-transform duration-150 ease-out"
    />
  );
}
