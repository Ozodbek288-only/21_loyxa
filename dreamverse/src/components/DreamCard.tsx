"use client";

import React from "react";
import { Dream } from "@/types/dream";
import { useDreams } from "@/context/DreamContext";
import { Heart, Bookmark, Sparkles, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

interface DreamCardProps {
  dream: Dream;
  index?: number;
}

export function DreamCard({ dream, index = 0 }: DreamCardProps) {
  const { likedIds, favoriteIds, toggleLike, toggleFavorite, setSelectedDream } =
    useDreams();

  const isLiked = likedIds.has(dream.id);
  const isFavorited = favoriteIds.has(dream.id);

  const formattedDate = new Date(dream.created_at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      onClick={() => setSelectedDream(dream)}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#100B20]/75 backdrop-blur-xl p-6 cursor-pointer hover:border-purple-400/50 hover:shadow-neon transition-all duration-300"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#38BDF8]">
            <Sparkles className="w-3 h-3" />
            {dream.category}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(dream.id);
            }}
            aria-label={isFavorited ? "Remove from saved dreams" : "Save dream"}
            className={`p-2 rounded-lg border transition ${
              isFavorited
                ? "border-amber-400/40 bg-amber-400/15 text-amber-300"
                : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isFavorited ? "fill-amber-300" : ""}`} />
          </button>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-purple-200 transition-colors line-clamp-2 mb-2.5">
          {dream.title}
        </h3>

        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-6">
          {dream.description}
        </p>
      </div>

      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
            <User className="w-3.5 h-3.5 text-[#A855F7]" />
            {dream.is_anonymous ? "Anonymous" : dream.author_name || "Stargazer"}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-zinc-500">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(dream.id);
          }}
          aria-label="Like dream"
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
            isLiked
              ? "border-[#EC4899]/50 bg-[#EC4899]/20 text-[#EC4899] shadow-neon-pink"
              : "border-white/10 bg-white/5 text-zinc-300 hover:border-pink-400/40 hover:text-white"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-[#EC4899]" : ""}`} />
          <span>{dream.likes_count}</span>
        </button>
      </div>
    </motion.article>
  );
}
