import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#070510] px-4">
      <div className="relative flex items-center justify-center mb-6">
        <div className="w-20 h-20 rounded-full border-2 border-purple-500/30 border-t-[#38BDF8] animate-spin" />
        <Sparkles className="w-7 h-7 text-[#A855F7] absolute animate-pulse" />
      </div>
      <p className="text-sm font-medium tracking-[0.25em] uppercase text-zinc-400">
        Aligning Constellations...
      </p>
    </div>
  );
}
