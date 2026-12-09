"use client";

import React, { useMemo, useState } from "react";
import { useDreams } from "@/context/DreamContext";
import { DREAM_CATEGORIES, DreamCategory } from "@/types/dream";
import { DreamCard } from "@/components/DreamCard";
import { Search, Shuffle, SlidersHorizontal, Sparkles } from "lucide-react";

export default function ExplorePage() {
  const { dreams, openRandomDream, t } = useDreams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<DreamCategory | "All">("All");
  const [sortBy, setSortBy] = useState<"newest" | "most_liked">("newest");

  const filteredDreams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dreams
      .filter((d) => {
        const matchesCat =
          selectedCategory === "All" || d.category === selectedCategory;
        const matchesQuery =
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          (d.author_name && d.author_name.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "most_liked") return b.likes_count - a.likes_count;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [dreams, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-cosmic-radial py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-2">
              <Sparkles className="w-4 h-4" />
              Cosmic Archive
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
              Explore the Universe
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              Browse {dreams.length} published stars across every human ambition.
            </p>
          </div>

          <button
            type="button"
            onClick={openRandomDream}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-5 py-3 text-xs font-bold tracking-wider text-white shadow-neon hover:opacity-95 transition"
          >
            <Shuffle className="w-4 h-4" />
            {t.randomBtn}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dreams by title, keywords, or dreamer..."
              aria-label="Search dreams"
              className="w-full rounded-xl border border-white/10 bg-[#100B20]/90 pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <SlidersHorizontal className="w-4 h-4 text-[#38BDF8] absolute left-4 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "most_liked")}
              aria-label="Sort dreams"
              className="w-full rounded-xl border border-white/10 bg-[#100B20]/90 pl-11 pr-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
            >
              <option value="newest" className="bg-[#100B20]">
                Sort by: Newest Stars
              </option>
              <option value="most_liked" className="bg-[#100B20]">
                Sort by: Most Liked
              </option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {(["All", ...DREAM_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium border transition ${
                  active
                    ? "border-purple-400 bg-purple-500/25 text-white shadow-neon"
                    : "border-white/10 bg-[#100B20]/60 text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredDreams.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#100B20]/60 p-14 text-center">
            <Sparkles className="w-10 h-10 text-purple-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">
              No stars match your filter
            </h3>
            <p className="text-sm text-zinc-400 mb-5">
              Try clearing your search query or exploring another constellation.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="rounded-xl border border-purple-400/40 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-500/20"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDreams.map((dream, i) => (
              <DreamCard key={dream.id} dream={dream} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
