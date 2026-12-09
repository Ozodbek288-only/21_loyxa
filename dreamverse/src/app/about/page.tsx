import Link from "next/link";
import { Sparkles, Star, Shield, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-[85vh] bg-cosmic-radial py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            Manifesto
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Every Dream Is a Star
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            DREAMVERSE is a living digital cosmos built to preserve human ambition, curiosity, and hope—turning fleeting thoughts into luminous constellations shared across the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-6">
            <Star className="w-6 h-6 text-[#A855F7] mb-3" />
            <h2 className="text-lg font-bold text-white mb-2">Living Galaxy</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every submitted dream generates a unique star coordinate on our interactive HTML5 Canvas universe.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-6">
            <Shield className="w-6 h-6 text-[#38BDF8] mb-3" />
            <h2 className="text-lg font-bold text-white mb-2">Privacy & Choice</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Publish under your cosmic traveler identity or launch your dream anonymously with full Row-Level Security.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#100B20]/80 p-6">
            <Globe className="w-6 h-6 text-[#EC4899] mb-3" />
            <h2 className="text-lg font-bold text-white mb-2">Shared Light</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Explore dreams by category, discover random stars, and send light to dreams that inspire you.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/send"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#EC4899] px-8 py-4 text-sm font-extrabold text-white shadow-neon"
          >
            LAUNCH YOUR DREAM INTO THE UNIVERSE ✨
          </Link>
        </div>
      </div>
    </div>
  );
}
