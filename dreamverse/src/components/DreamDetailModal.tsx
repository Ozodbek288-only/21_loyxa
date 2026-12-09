"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useDreams } from "@/context/DreamContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Bookmark,
  Share2,
  ArrowLeft,
  Sparkles,
  Calendar,
  User,
  ExternalLink,
} from "lucide-react";

export function DreamDetailModal() {
  const {
    selectedDream,
    setSelectedDream,
    likedIds,
    favoriteIds,
    toggleLike,
    toggleFavorite,
    showToast,
  } = useDreams();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDream(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setSelectedDream]);

  if (!selectedDream) return null;

  const isLiked = likedIds.has(selectedDream.id);
  const isFavorited = favoriteIds.has(selectedDream.id);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/dream/${selectedDream.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: selectedDream.title,
          text: selectedDream.description,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Star link copied to clipboard!", "success");
      }
    } catch {
      // User cancelled native share
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedDream(null)}
        className="fixed inset-0 z-[70] flex items-center justify-center bg-[#070510]/85 backdrop-blur-xl p-4"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dream-modal-title"
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl rounded-3xl border border-purple-500/35 bg-gradient-to-b from-[#150E2B] to-[#0B0719] p-6 sm:p-9 shadow-neon"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedDream(null)}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Galaxy
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1 text-xs font-semibold text-[#38BDF8]">
                <Sparkles className="w-3.5 h-3.5" />
                {selectedDream.category}
              </span>
              <Link
                href={`/dream/${selectedDream.id}`}
                onClick={() => setSelectedDream(null)}
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition"
                title="Open dedicated dream page"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <h2
            id="dream-modal-title"
            className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4"
          >
            {selectedDream.title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 mb-6 pb-5 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-purple-200 font-medium">
              <User className="w-3.5 h-3.5 text-[#A855F7]" />
              {selectedDream.is_anonymous
                ? "Anonymous Dreamer"
                : selectedDream.author_name || "Stargazer"}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
              {new Date(selectedDream.created_at).toLocaleDateString(undefined, {
                weekday: "short",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <div className="max-h-[45vh] overflow-y-auto pr-2 mb-8">
            <p className="text-base text-zinc-200 leading-relaxed whitespace-pre-line">
              {selectedDream.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLike(selectedDream.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                  isLiked
                    ? "border-[#EC4899] bg-[#EC4899]/20 text-[#EC4899] shadow-neon-pink"
                    : "border-white/15 bg-white/5 text-white hover:border-pink-400/50"
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-[#EC4899]" : ""}`} />
                <span>{selectedDream.likes_count} Likes</span>
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(selectedDream.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  isFavorited
                    ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                    : "border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isFavorited ? "fill-amber-300" : ""}`}
                />
                <span>{isFavorited ? "Saved" : "Save"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-sm font-medium text-[#38BDF8] hover:bg-[#38BDF8]/20 transition"
            >
              <Share2 className="w-4 h-4" />
              Share Star
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
