"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useDreams } from "@/context/DreamContext";
import { GalaxyCanvas } from "@/components/GalaxyCanvas";
import { DreamCard } from "@/components/DreamCard";
import { motion } from "framer-motion";
import { Sparkles, Compass, Shuffle, Star, Heart, Orbit } from "lucide-react";

export default function HomePage() {
  const { dreams, setSelectedDream, openRandomDream, t } = useDreams();

  const totalLikes = useMemo(
    () => dreams.reduce((acc, d) => acc + d.likes_count, 0),
    [dreams]
  );

  const featuredDreams = useMemo(
    () => [...dreams].sort((a, b) => b.likes_count - a.likes_count).slice(0, 3),
    [dreams]
  );

  return (
    <div className="bg-cosmic-radial">
      <section className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-[#100B20]/80 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-purple-200 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Every dream is a star</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-purple-200 to-[#38BDF8] bg-clip-text text-transparent leading-[1.08]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/send"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#EC4899] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-neon hover:scale-[1.02] transition-transform"
            >
              <Sparkles className="w-4 h-4" />
              {t.hero.ctaPrimary}
            </Link>

            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#100B20]/80 backdrop-blur-xl px-7 py-4 text-sm font-bold tracking-wide text-white hover:border-purple-400/50 hover:bg-white/5 transition"
            >
              <Compass className="w-4 h-4 text-[#38BDF8]" />
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6 rounded-2xl border border-white/10 bg-[#100B20]/70 backdrop-blur-xl p-4 sm:p-6"
          >
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-xl sm:text-3xl font-extrabold text-white">
                <Orbit className="w-5 h-5 text-[#A855F7] hidden sm:block" />
                {dreams.length.toLocaleString()}
              </div>
              <span className="text-[11px] sm:text-xs text-zinc-400 mt-1">
                {t.hero.statDreams}
              </span>
            </div>

            <div className="flex flex-col items-center border-x border-white/10">
              <div className="flex items-center gap-1.5 text-xl sm:text-3xl font-extrabold text-[#38BDF8]">
                <Star className="w-5 h-5 fill-[#38BDF8] hidden sm:block" />
                {(dreams.length + 2400).toLocaleString()}
              </div>
              <span className="text-[11px] sm:text-xs text-zinc-400 mt-1">
                {t.hero.statStars}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-xl sm:text-3xl font-extrabold text-[#EC4899]">
                <Heart className="w-5 h-5 fill-[#EC4899] hidden sm:block" />
                {totalLikes.toLocaleString()}
              </div>
              <span className="text-[11px] sm:text-xs text-zinc-400 mt-1">
                {t.hero.statLikes}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#A855F7]" />
              Interactive Dream Galaxy
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Drag to navigate, scroll to zoom, and click any glowing star to read its dream.
            </p>
          </div>

          <button
            type="button"
            onClick={openRandomDream}
            className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-bold tracking-wide text-[#38BDF8] hover:bg-[#38BDF8]/20 transition"
          >
            <Shuffle className="w-4 h-4" />
            {t.randomBtn}
          </button>
        </div>

        <div className="rounded-3xl border border-purple-500/30 shadow-neon overflow-hidden">
          <GalaxyCanvas
            dreams={dreams}
            onSelectDream={(dream) => setSelectedDream(dream)}
            className="h-[460px] sm:h-[600px] w-full"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Brightest Stars in Orbit</h2>
            <p className="text-sm text-zinc-400">
              Most resonant dreams illuminating the universe right now.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            View all dreams →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredDreams.map((dream, i) => (
            <DreamCard key={dream.id} dream={dream} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
