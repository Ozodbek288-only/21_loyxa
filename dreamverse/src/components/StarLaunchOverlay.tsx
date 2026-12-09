"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dream } from "@/types/dream";
import { Sparkles, Star } from "lucide-react";

interface StarLaunchOverlayProps {
  dream: Dream | null;
  onComplete: () => void;
}

export function StarLaunchOverlay({ dream, onComplete }: StarLaunchOverlayProps) {
  useEffect(() => {
    if (!dream) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 3200);
    return () => clearTimeout(timer);
  }, [dream, onComplete]);

  return (
    <AnimatePresence>
      {dream && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#070510]/90 backdrop-blur-xl pointer-events-none overflow-hidden"
        >
          <motion.div
            initial={{ y: 260, scale: 0.4, opacity: 0.2 }}
            animate={{
              y: [260, -40, -90],
              scale: [0.5, 1.8, 1.25],
              opacity: [0.3, 1, 1],
            }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 3.8], opacity: [0.9, 0] }}
              transition={{ delay: 1.1, duration: 1.4, ease: "easeOut" }}
              className="absolute w-28 h-28 rounded-full border-2 border-[#38BDF8]"
            />
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 5.2], opacity: [0.7, 0] }}
              transition={{ delay: 1.25, duration: 1.6, ease: "easeOut" }}
              className="absolute w-28 h-28 rounded-full border border-[#EC4899]"
            />

            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#A855F7] via-[#38BDF8] to-white shadow-[0_0_65px_20px_rgba(168,85,247,0.85)] flex items-center justify-center">
              <Star className="w-8 h-8 text-white fill-white animate-spin" style={{ animationDuration: "6s" }} />
            </div>
          </motion.div>

          <motion.div
            initial={{ height: 0, opacity: 0.8 }}
            animate={{ height: 220, opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="w-1 bg-gradient-to-t from-transparent via-[#38BDF8] to-white -mt-4 rounded-full"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="text-center px-6 mt-6 max-w-md"
          >
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#38BDF8] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              New Star Ignited
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{dream.title}</h3>
            <p className="text-sm text-zinc-400">
              Your dream has entered the DREAMVERSE galaxy and now shines among the cosmos.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
