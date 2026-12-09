"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDreams } from "@/context/DreamContext";
import { LanguageCode } from "@/types/dream";
import {
  Sparkles,
  Menu,
  X,
  Globe,
  User,
  LogOut,
  PlusCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const {
    user,
    signOut,
    setAuthModalOpen,
    lang,
    setLang,
    t,
    isDemoMode,
  } = useDreams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/explore", label: t.nav.explore },
    { href: "/my-dreams", label: t.nav.myDreams },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070510]/70 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16"
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#A855F7] to-[#38BDF8] shadow-neon">
              <Sparkles className="h-4 w-4 text-white group-hover:rotate-12 transition-transform" />
            </span>
            <span className="text-lg font-bold tracking-[0.18em] bg-gradient-to-r from-white via-purple-200 to-[#38BDF8] bg-clip-text text-transparent">
              DREAMVERSE
            </span>
          </Link>

          {isDemoMode && (
            <span
              title="Running with local browser storage. Add Supabase keys in .env.local for cloud persistence."
              className="hidden sm:inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase text-amber-300"
            >
              Demo Mode
            </span>
          )}
        </div>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-white drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative flex items-center gap-1 rounded-lg border border-white/10 bg-[#100B20]/80 px-2.5 py-1.5 text-xs text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
            <select
              aria-label="Select language"
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-[#100B20]">EN</option>
              <option value="es" className="bg-[#100B20]">ES</option>
              <option value="fr" className="bg-[#100B20]">FR</option>
              <option value="ja" className="bg-[#100B20]">JA</option>
            </select>
          </div>

          <Link
            href="/send"
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/15 px-3.5 py-1.5 text-xs font-semibold text-purple-200 hover:bg-purple-500/25 transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Send Dream
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/my-dreams"
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition"
              >
                <User className="w-3.5 h-3.5 text-[#38BDF8]" />
                {user.username}
              </Link>
              <button
                onClick={signOut}
                className="p-2 rounded-lg text-zinc-400 hover:text-pink-400 hover:bg-white/5 transition"
                title={t.nav.logout}
                aria-label={t.nav.logout}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-4 py-1.5 text-xs font-semibold text-white shadow-neon hover:opacity-95 transition"
            >
              {t.nav.login}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10"
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#070510]/95 backdrop-blur-2xl px-4 py-5 space-y-4"
          >
            <div className="flex flex-col space-y-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    pathname === link.href
                      ? "bg-purple-500/20 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/send"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                {t.hero.ctaPrimary} ✨
              </Link>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LanguageCode)}
                  className="bg-[#100B20] border border-white/10 rounded px-2 py-1 text-white"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="ja">日本語</option>
                </select>
              </div>

              {user ? (
                <button
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="text-xs font-medium text-pink-400"
                >
                  {t.nav.logout} ({user.username})
                </button>
              ) : (
                <button
                  onClick={() => {
                    setAuthModalOpen(true);
                    setMobileOpen(false);
                  }}
                  className="rounded-lg border border-purple-400/40 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {t.nav.login}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
