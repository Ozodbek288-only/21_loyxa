"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDreams } from "@/context/DreamContext";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  Share2,
  Sparkles,
  Calendar,
  User,
} from "lucide-react";

export default function DreamDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    dreams,
    likedIds,
    favoriteIds,
    toggleLike,
    toggleFavorite,
    showToast,
    loading,
  } = useDreams();

  const dream = dreams.find((d) => d.id === params.id);

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center text-zinc-400">
        Locating star coordinates...
      </div>
    );
  }

  if (!dream) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl font-bold text-white mb-2">Star Not Found</h1>
        <p className="text-sm text-zinc-400 mb-6">
          This dream may have drifted beyond the observable universe.
        </p>
        <Link
          href="/"
          className="rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Galaxy
        </Link>
      </div>
    );
  }

  const isLiked = likedIds.has(dream.id);
  const isFavorited = favoriteIds.has(dream.id);

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Dream link copied to clipboard!", "success");
  };

  return (
    <div className="min-h-[85vh] bg-cosmic-radial py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Galaxy
        </Link>

        <article className="rounded-3xl border border-purple-500/35 bg-[#100B20]/85 backdrop-blur-2xl p-7 sm:p-12 shadow-neon">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-1 text-xs font-semibold text-[#38BDF8] mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            {dream.category}
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
            {dream.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400 pb-6 mb-8 border-b border-white/10">
            <span className="flex items-center gap-1.5 text-purple-200 font-medium">
              <User className="w-4 h-4 text-[#A855F7]" />
              {dream.is_anonymous ? "Anonymous" : dream.author_name || "Stargazer"}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#38BDF8]" />
              {new Date(dream.created_at).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed whitespace-pre-line mb-10">
            {dream.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleLike(dream.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition ${
                  isLiked
                    ? "border-[#EC4899] bg-[#EC4899]/20 text-[#EC4899] shadow-neon-pink"
                    : "border-white/15 bg-white/5 text-white hover:border-pink-400/50"
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-[#EC4899]" : ""}`} />
                {dream.likes_count} Likes
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(dream.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  isFavorited
                    ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                    : "border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isFavorited ? "fill-amber-300" : ""}`}
                />
                {isFavorited ? "Saved" : "Save"}
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-5 py-3 text-sm font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/20 transition"
            >
              <Share2 className="w-4 h-4" />
              Share Star
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
