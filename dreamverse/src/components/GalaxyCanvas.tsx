"use client";

import React, { useEffect, useRef, useState } from "react";
import { Dream } from "@/types/dream";
import { ZoomIn, ZoomOut, RotateCcw, Sparkles } from "lucide-react";

interface GalaxyCanvasProps {
  dreams: Dream[];
  onSelectDream: (dream: Dream) => void;
  highlightedDreamId?: string | null;
  interactive?: boolean;
  className?: string;
}

interface BgStar {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  color: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Personal growth": "#A855F7",
  Education: "#38BDF8",
  Career: "#F59E0B",
  Travel: "#10B981",
  Family: "#EC4899",
  Creativity: "#E879F9",
  Technology: "#22D3EE",
  Other: "#C084FC",
};

export function GalaxyCanvas({
  dreams,
  onSelectDream,
  highlightedDreamId,
  interactive = true,
  className = "h-[600px] w-full",
}: GalaxyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredDream, setHoveredDream] = useState<{
    dream: Dream;
    screenX: number;
    screenY: number;
  } | null>(null);

  const transformRef = useRef({
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    mouseX: -9999,
    mouseY: -9999,
  });

  const handleZoom = (delta: number) => {
    transformRef.current.zoom = Math.min(
      3.2,
      Math.max(0.6, transformRef.current.zoom + delta)
    );
  };

  const handleReset = () => {
    transformRef.current.zoom = 1;
    transformRef.current.offsetX = 0;
    transformRef.current.offsetY = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 900 : 2400;

    const palette = ["#FFFFFF", "#E9D5FF", "#BAE6FD", "#FBCFE8", "#DDD6FE"];
    const bgStars: BgStar[] = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 2.4,
      z: Math.random() * 0.9 + 0.1,
      size: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.75 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;

    const render = () => {
      tick += 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const cx = width / 2;
      const cy = height / 2;
      const { zoom, offsetX, offsetY, mouseX, mouseY } = transformRef.current;

      ctx.fillStyle = "#070510";
      ctx.fillRect(0, 0, width, height);

      const neb1 = ctx.createRadialGradient(
        cx - width * 0.18 + offsetX * 0.3,
        cy - height * 0.1 + offsetY * 0.3,
        20,
        cx - width * 0.18 + offsetX * 0.3,
        cy - height * 0.1 + offsetY * 0.3,
        width * 0.45
      );
      neb1.addColorStop(0, "rgba(168, 85, 247, 0.16)");
      neb1.addColorStop(0.5, "rgba(56, 189, 248, 0.06)");
      neb1.addColorStop(1, "rgba(7, 5, 16, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height);

      const neb2 = ctx.createRadialGradient(
        cx + width * 0.22 + offsetX * 0.25,
        cy + height * 0.15 + offsetY * 0.25,
        10,
        cx + width * 0.22 + offsetX * 0.25,
        cy + height * 0.15 + offsetY * 0.25,
        width * 0.4
      );
      neb2.addColorStop(0, "rgba(236, 72, 153, 0.14)");
      neb2.addColorStop(0.6, "rgba(168, 85, 247, 0.05)");
      neb2.addColorStop(1, "rgba(7, 5, 16, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height);

      const rotAngle = tick * 0.00018;
      const cosR = Math.cos(rotAngle);
      const sinR = Math.sin(rotAngle);

      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        const rx = s.x * cosR - s.y * sinR;
        const ry = s.x * sinR + s.y * cosR;

        const sx = cx + rx * (width * 0.55) * zoom + offsetX * s.z;
        const sy = cy + ry * (height * 0.55) * zoom + offsetY * s.z;

        if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) continue;

        const twinkle =
          s.alpha * (0.65 + 0.35 * Math.sin(tick * s.twinkleSpeed + i));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size * Math.min(zoom, 1.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const projectedDreams = dreams.map((dream) => {
        const sx = cx + dream.star_x * (width * 0.44) * zoom + offsetX;
        const sy = cy + dream.star_y * (height * 0.42) * zoom + offsetY;
        return { dream, sx, sy };
      });

      ctx.strokeStyle = "rgba(168, 85, 247, 0.13)";
      ctx.lineWidth = 1;
      for (let i = 0; i < projectedDreams.length; i++) {
        for (let j = i + 1; j < projectedDreams.length; j++) {
          const dx = projectedDreams[i].sx - projectedDreams[j].sx;
          const dy = projectedDreams[i].sy - projectedDreams[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 145 * zoom) {
            ctx.beginPath();
            ctx.moveTo(projectedDreams[i].sx, projectedDreams[i].sy);
            ctx.lineTo(projectedDreams[j].sx, projectedDreams[j].sy);
            ctx.stroke();
          }
        }
      }

      let closestDream: { dream: Dream; screenX: number; screenY: number } | null =
        null;
      let minHoverDist = 26;

      for (let i = 0; i < projectedDreams.length; i++) {
        const { dream, sx, sy } = projectedDreams[i];
        const color = CATEGORY_COLORS[dream.category] || "#A855F7";
        const isHighlighted = dream.id === highlightedDreamId;
        const pulse = 1 + 0.18 * Math.sin(tick * 0.045 + i * 1.7);
        const baseRadius =
          (isHighlighted ? 7.5 : Math.min(6.5, 3.6 + Math.log10(dream.likes_count + 1) * 1.4)) *
          pulse;

        const distMouse = Math.hypot(mouseX - sx, mouseY - sy);
        if (interactive && distMouse < minHoverDist) {
          minHoverDist = distMouse;
          closestDream = { dream, screenX: sx, screenY: sy };
        }

        const isHovered = closestDream?.dream.id === dream.id;
        const glowRadius = baseRadius * (isHovered || isHighlighted ? 5.5 : 3.8);

        const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowRadius);
        halo.addColorStop(0, color);
        halo.addColorStop(0.35, `${color}66`);
        halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(sx, sy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `${color}AA`;
        ctx.lineWidth = isHovered ? 1.5 : 1;
        const spike = baseRadius * (isHovered ? 3.2 : 2.1);
        ctx.beginPath();
        ctx.moveTo(sx - spike, sy);
        ctx.lineTo(sx + spike, sy);
        ctx.moveTo(sx, sy - spike);
        ctx.lineTo(sx, sy + spike);
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(sx, sy, isHovered ? baseRadius * 0.85 : baseRadius * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (interactive) {
        setHoveredDream(closestDream);
        canvas.style.cursor = closestDream
          ? "pointer"
          : transformRef.current.isDragging
          ? "grabbing"
          : "grab";
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [dreams, highlightedDreamId, interactive]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    transformRef.current.isDragging = true;
    transformRef.current.lastX = e.clientX;
    transformRef.current.lastY = e.clientY;
    transformRef.current.dragDistance = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    transformRef.current.mouseX = e.clientX - rect.left;
    transformRef.current.mouseY = e.clientY - rect.top;

    if (transformRef.current.isDragging) {
      const dx = e.clientX - transformRef.current.lastX;
      const dy = e.clientY - transformRef.current.lastY;
      transformRef.current.offsetX += dx;
      transformRef.current.offsetY += dy;
      transformRef.current.dragDistance += Math.hypot(dx, dy);
      transformRef.current.lastX = e.clientX;
      transformRef.current.lastY = e.clientY;
    }
  };

  const handlePointerUp = () => {
    if (!interactive) return;
    const wasClick = transformRef.current.dragDistance < 6;
    transformRef.current.isDragging = false;
    if (wasClick && hoveredDream) {
      onSelectDream(hoveredDream.dream);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    handleZoom(delta);
  };

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          transformRef.current.isDragging = false;
          transformRef.current.mouseX = -9999;
          transformRef.current.mouseY = -9999;
          setHoveredDream(null);
        }}
        onWheel={handleWheel}
        className="block w-full h-full touch-none"
        aria-label="Interactive DREAMVERSE Galaxy Canvas"
      />

      {interactive && hoveredDream && (
        <div
          style={{
            left: Math.min(Math.max(hoveredDream.screenX, 130), 760),
            top: Math.max(hoveredDream.screenY - 78, 16),
          }}
          className="pointer-events-none absolute -translate-x-1/2 z-20 w-64 rounded-xl border border-purple-400/40 bg-[#100B20]/95 backdrop-blur-xl p-3 shadow-neon transition-all duration-75"
        >
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#38BDF8] font-medium mb-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {hoveredDream.dream.category}
            </span>
            <span>★ {hoveredDream.dream.likes_count}</span>
          </div>
          <p className="text-xs font-semibold text-white line-clamp-2">
            {hoveredDream.dream.title}
          </p>
          <p className="text-[10px] text-zinc-400 mt-1">Click star to inspect dream</p>
        </div>
      )}

      {interactive && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#100B20]/80 backdrop-blur-md p-1.5">
          <button
            type="button"
            onClick={() => handleZoom(0.25)}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition"
            title="Zoom in"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-0.25)}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition"
            title="Reset view"
            aria-label="Reset galaxy view"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
