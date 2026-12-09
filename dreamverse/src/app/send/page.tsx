"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDreams } from "@/context/DreamContext";
import { DREAM_CATEGORIES, DreamCategory } from "@/types/dream";
import { StarLaunchOverlay } from "@/components/StarLaunchOverlay";
import { motion } from "framer-motion";
import { Sparkles, EyeOff, Eye } from "lucide-react";

const MAX_TITLE = 120;
const MAX_DESC = 1500;

export default function SendDreamPage() {
  const router = useRouter();
  const { createDream, newlyLaunchedStar, clearNewlyLaunchedStar, showToast, t } =
    useDreams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<DreamCategory>("Personal growth");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 3) {
      setError("Please give your dream a title of at least 3 characters.");
      return;
    }
    if (description.trim().length < 10) {
      setError("Describe your dream in at least 10 characters so others can feel it.");
      return;
    }

    setSubmitting(true);
    const res = await createDream({
      title,
      description,
      category,
      is_anonymous: isAnonymous,
    });
    setSubmitting(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    showToast("Your dream is now a glowing star in DREAMVERSE!", "success");
  };

  const handleLaunchComplete = () => {
    clearNewlyLaunchedStar();
    router.push("/");
  };

  return (
    <div className="min-h-[85vh] bg-cosmic-radial py-14 px-4 sm:px-6 lg:px-8">
      <StarLaunchOverlay
        dream={newlyLaunchedStar}
        onComplete={handleLaunchComplete}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl rounded-3xl border border-purple-500/30 bg-[#100B20]/80 backdrop-blur-2xl p-6 sm:p-10 shadow-neon"
      >
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1 text-xs font-semibold text-[#38BDF8] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Star Genesis
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.send.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-2">
            {t.send.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="dream-title" className="font-semibold text-zinc-200">
                Dream Title
              </label>
              <span className="text-zinc-500">
                {title.length}/{MAX_TITLE}
              </span>
            </div>
            <input
              id="dream-title"
              type="text"
              maxLength={MAX_TITLE}
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Build an observatory in the Andes..."
              className="w-full rounded-xl border border-white/10 bg-[#070510]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="dream-category"
              className="block text-xs font-semibold text-zinc-200 mb-2"
            >
              Constellation Category
            </label>
            <select
              id="dream-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as DreamCategory)}
              className="w-full rounded-xl border border-white/10 bg-[#070510]/90 px-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
            >
              {DREAM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#100B20]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="dream-desc" className="font-semibold text-zinc-200">
                Your Dream Story
              </label>
              <span
                className={
                  description.length > MAX_DESC - 100
                    ? "text-pink-400"
                    : "text-zinc-500"
                }
              >
                {description.length}/{MAX_DESC}
              </span>
            </div>
            <textarea
              id="dream-desc"
              rows={6}
              maxLength={MAX_DESC}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write down the vision you want to bring into existence..."
              className="w-full rounded-xl border border-white/10 bg-[#070510]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#070510]/60 px-4 py-3.5">
            <div className="flex items-center gap-3">
              {isAnonymous ? (
                <EyeOff className="w-5 h-5 text-[#EC4899]" />
              ) : (
                <Eye className="w-5 h-5 text-[#38BDF8]" />
              )}
              <div>
                <p className="text-sm font-medium text-white">
                  Publish Anonymously
                </p>
                <p className="text-xs text-zinc-400">
                  {isAnonymous
                    ? "Your star will appear without your name."
                    : "Your traveler name will shine alongside your star."}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isAnonymous}
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnonymous ? "bg-[#EC4899]" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnonymous ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-pink-500/40 bg-pink-500/10 px-4 py-3 text-xs text-pink-300">
              {error}
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#EC4899] py-4 text-sm sm:text-base font-extrabold tracking-wider text-white shadow-neon transition disabled:opacity-50"
          >
            {submitting ? "IGNITING STAR..." : t.send.button}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
