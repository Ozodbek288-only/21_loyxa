"use client";

import React, { useState } from "react";
import { useDreams } from "@/context/DreamContext";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Mail, Lock, User } from "lucide-react";

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signIn, signUp, isDemoMode } =
    useDreams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res =
      mode === "login"
        ? await signIn(email, password)
        : await signUp(email, password, username);

    setSubmitting(false);
    if (res.error) setError(res.error);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setAuthModalOpen(false)}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-[#070510]/85 backdrop-blur-xl p-4"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-3xl border border-purple-500/30 bg-[#100B20] p-7 shadow-neon"
        >
          <button
            onClick={() => setAuthModalOpen(false)}
            aria-label="Close authentication dialog"
            className="absolute top-5 right-5 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-2">
            <Sparkles className="w-4 h-4" />
            DREAMVERSE Identity
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">
            {mode === "login" ? "Enter the Cosmos" : "Claim Your Star Identity"}
          </h2>
          <p className="text-xs text-zinc-400 mb-6">
            {isDemoMode
              ? "Demo Mode active: sign in with any email to manage your local constellation."
              : "Sync your published dreams, likes, and saved stars across devices."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Star Traveler Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g., NovaExplorer"
                    className="w-full rounded-xl border border-white/10 bg-[#070510] pl-10 pr-4 py-2.5 text-sm text-white focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dreamer@cosmos.io"
                  className="w-full rounded-xl border border-white/10 bg-[#070510] pl-10 pr-4 py-2.5 text-sm text-white focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-[#070510] pl-10 pr-4 py-2.5 text-sm text-white focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg border border-pink-500/30 bg-pink-500/10 px-3 py-2 text-xs text-pink-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#EC4899] py-3 text-sm font-bold text-white shadow-neon hover:opacity-95 transition disabled:opacity-50"
            >
              {submitting
                ? "Connecting..."
                : mode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-zinc-400">
            {mode === "login" ? (
              <>
                New to DREAMVERSE?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError(null);
                  }}
                  className="text-[#38BDF8] font-semibold hover:underline"
                >
                  Register here
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError(null);
                  }}
                  className="text-[#38BDF8] font-semibold hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
