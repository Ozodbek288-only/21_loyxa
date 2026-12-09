"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useDreams } from "@/context/DreamContext";
import { Dream, DREAM_CATEGORIES, DreamCategory } from "@/types/dream";
import { DreamCard } from "@/components/DreamCard";
import {
  Sparkles,
  Heart,
  Star,
  Pencil,
  Trash2,
  PlusCircle,
  Bookmark,
  Lock,
} from "lucide-react";

export default function MyDreamsPage() {
  const {
    dreams,
    user,
    favoriteIds,
    isDemoMode,
    setAuthModalOpen,
    updateDream,
    deleteDream,
  } = useDreams();

  const [activeTab, setActiveTab] = useState<"published" | "favorites">("published");
  const [editingDream, setEditingDream] = useState<Dream | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCat, setEditCat] = useState<DreamCategory>("Personal growth");
  const [editAnon, setEditAnon] = useState(false);

  const myPublishedDreams = useMemo(() => {
    if (!user && !isDemoMode) return [];
    const targetIds = user
      ? [user.id]
      : ["demo-current-user", "demo-guest-traveler"];
    return dreams.filter((d) => targetIds.includes(d.user_id));
  }, [dreams, user, isDemoMode]);

  const savedDreams = useMemo(
    () => dreams.filter((d) => favoriteIds.has(d.id)),
    [dreams, favoriteIds]
  );

  const totalMyLikes = useMemo(
    () => myPublishedDreams.reduce((sum, d) => sum + d.likes_count, 0),
    [myPublishedDreams]
  );

  const startEditing = (dream: Dream) => {
    setEditingDream(dream);
    setEditTitle(dream.title);
    setEditDesc(dream.description);
    setEditCat(dream.category);
    setEditAnon(dream.is_anonymous);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDream) return;
    await updateDream(editingDream.id, {
      title: editTitle,
      description: editDesc,
      category: editCat,
      is_anonymous: editAnon,
    });
    setEditingDream(null);
  };

  if (!isDemoMode && !user) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-cosmic-radial">
        <div className="rounded-3xl border border-purple-500/30 bg-[#100B20]/80 p-10 max-w-md shadow-neon">
          <Lock className="w-10 h-10 text-[#A855F7] mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">
            Sign In to View Your Constellation
          </h1>
          <p className="text-sm text-zinc-400 mb-6">
            Access your personal dashboard to manage your published dreams and saved stars.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="w-full rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] py-3 text-sm font-bold text-white shadow-neon"
          >
            Login / Register
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cosmic-radial py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Personal Observatory
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              {user ? `${user.username}'s Universe` : "My Constellation"}
            </h1>
          </div>

          <Link
            href="/send"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-5 py-3 text-xs font-bold text-white shadow-neon"
          >
            <PlusCircle className="w-4 h-4" />
            Launch New Dream
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
              <Star className="w-4 h-4 text-[#A855F7]" />
              Published Stars
            </div>
            <p className="text-3xl font-extrabold text-white">
              {myPublishedDreams.length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
              <Heart className="w-4 h-4 text-[#EC4899]" />
              Total Likes Received
            </div>
            <p className="text-3xl font-extrabold text-[#EC4899]">{totalMyLikes}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
              <Bookmark className="w-4 h-4 text-[#38BDF8]" />
              Saved Favorite Dreams
            </div>
            <p className="text-3xl font-extrabold text-[#38BDF8]">
              {savedDreams.length}
            </p>
          </div>
        </div>

        <div className="flex gap-3 border-b border-white/10 pb-4 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("published")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "published"
                ? "bg-purple-500/25 text-white border border-purple-400/40"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            My Published Dreams ({myPublishedDreams.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("favorites")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "favorites"
                ? "bg-[#38BDF8]/20 text-white border border-[#38BDF8]/40"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Saved Favorites ({savedDreams.length})
          </button>
        </div>

        {editingDream && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <form
              onSubmit={handleSaveEdit}
              className="w-full max-w-lg rounded-3xl border border-purple-500/40 bg-[#100B20] p-6 space-y-4 shadow-neon"
            >
              <h2 className="text-xl font-bold text-white">Edit Dream Star</h2>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#070510] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Category</label>
                <select
                  value={editCat}
                  onChange={(e) => setEditCat(e.target.value as DreamCategory)}
                  className="w-full rounded-xl border border-white/10 bg-[#070510] px-3.5 py-2.5 text-sm text-white"
                >
                  {DREAM_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={4}
                  required
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#070510] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editAnon}
                  onChange={(e) => setEditAnon(e.target.checked)}
                />
                Publish anonymously
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingDream(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-5 py-2 text-xs font-bold text-white"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === "published" ? (
          myPublishedDreams.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#100B20]/60 p-14 text-center">
              <Sparkles className="w-10 h-10 text-[#A855F7] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">
                Your sky is waiting for its first star
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                You haven&apos;t launched any dreams into the universe yet.
              </p>
              <Link
                href="/send"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-5 py-2.5 text-xs font-bold text-white"
              >
                Launch Your First Dream ✨
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myPublishedDreams.map((dream) => (
                <div key={dream.id} className="flex flex-col gap-2">
                  <DreamCard dream={dream} />
                  <div className="flex items-center justify-end gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => startEditing(dream)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#100B20] px-3 py-1.5 text-xs text-zinc-300 hover:text-white"
                    >
                      <Pencil className="w-3.5 h-3.5 text-[#38BDF8]" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteDream(dream.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-pink-500/20 bg-pink-500/10 px-3 py-1.5 text-xs text-pink-300 hover:bg-pink-500/20"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : savedDreams.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#100B20]/60 p-14 text-center">
            <Bookmark className="w-10 h-10 text-[#38BDF8] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">
              No saved dreams yet
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Click the bookmark icon on any star in the galaxy to keep it close.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 px-5 py-2.5 text-xs font-bold text-[#38BDF8]"
            >
              Explore Dreams
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDreams.map((dream, i) => (
              <DreamCard key={dream.id} dream={dream} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
