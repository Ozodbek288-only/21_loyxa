import Link from "next/link";
import { Compass, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-cosmic-radial">
      <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs text-purple-300 mb-6">
        <Compass className="w-4 h-4 text-[#38BDF8]" />
        404 — Uncharted Sector
      </div>
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4">
        Lost in Deep Space
      </h1>
      <p className="max-w-md text-zinc-400 text-sm sm:text-base mb-8">
        The star coordinates you followed do not exist in this quadrant of the DREAMVERSE.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-6 py-3 text-sm font-bold text-white shadow-neon hover:opacity-95 transition"
      >
        <Sparkles className="w-4 h-4" />
        Return to Home Galaxy
      </Link>
    </div>
  );
}
