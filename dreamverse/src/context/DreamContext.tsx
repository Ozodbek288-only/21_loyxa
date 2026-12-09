"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { Dream, DreamCategory, LanguageCode, Profile } from "@/types/dream";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { INITIAL_DEMO_DREAMS } from "@/lib/demo-data";
import { TRANSLATIONS } from "@/lib/i18n";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, CheckCircle2, AlertCircle, X } from "lucide-react";

interface ToastItem {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface DreamContextType {
  dreams: Dream[];
  user: Profile | null;
  likedIds: Set<string>;
  favoriteIds: Set<string>;
  loading: boolean;
  isDemoMode: boolean;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: (typeof TRANSLATIONS)["en"];
  selectedDream: Dream | null;
  setSelectedDream: (dream: Dream | null) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  newlyLaunchedStar: Dream | null;
  clearNewlyLaunchedStar: () => void;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, username: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  createDream: (input: {
    title: string;
    description: string;
    category: DreamCategory;
    is_anonymous: boolean;
  }) => Promise<{ dream?: Dream; error?: string }>;
  updateDream: (
    id: string,
    input: {
      title: string;
      description: string;
      category: DreamCategory;
      is_anonymous: boolean;
    }
  ) => Promise<{ error?: string }>;
  deleteDream: (id: string) => Promise<{ error?: string }>;
  toggleLike: (dreamId: string) => Promise<void>;
  toggleFavorite: (dreamId: string) => Promise<void>;
  openRandomDream: () => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const DreamContext = createContext<DreamContextType | undefined>(undefined);

const STORAGE_KEYS = {
  DREAMS: "dreamverse_demo_dreams_v1",
  USER: "dreamverse_demo_user_v1",
  LIKES: "dreamverse_demo_likes_v1",
  FAVORITES: "dreamverse_demo_favorites_v1",
  LANG: "dreamverse_lang_v1",
};

export function DreamProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const isDemoMode = !isSupabaseConfigured;

  const [dreams, setDreams] = useState<Dream[]>([]);
  const [user, setUser] = useState<Profile | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [lang, setLangState] = useState<LanguageCode>("en");
  const [selectedDream, setSelectedDream] = useState<Dream | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [newlyLaunchedStar, setNewlyLaunchedStar] = useState<Dream | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "info") => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4000);
    },
    []
  );

  const setLang = useCallback((newLang: LanguageCode) => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.LANG, newLang);
    }
  }, []);

  useEffect(() => {
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANG) as LanguageCode | null;
    if (savedLang && TRANSLATIONS[savedLang]) {
      setLangState(savedLang);
    }

    async function init() {
      if (isDemoMode || !supabase) {
        const storedDreams = localStorage.getItem(STORAGE_KEYS.DREAMS);
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
        const storedLikes = localStorage.getItem(STORAGE_KEYS.LIKES);
        const storedFavs = localStorage.getItem(STORAGE_KEYS.FAVORITES);

        setDreams(storedDreams ? JSON.parse(storedDreams) : INITIAL_DEMO_DREAMS);
        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedLikes) setLikedIds(new Set(JSON.parse(storedLikes)));
        if (storedFavs) setFavoriteIds(new Set(JSON.parse(storedFavs)));
        setLoading(false);
        return;
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .single();

          if (profile) setUser(profile);

          const [{ data: likesData }, { data: favsData }] = await Promise.all([
            supabase.from("likes").select("dream_id").eq("user_id", session.user.id),
            supabase.from("favorites").select("dream_id").eq("user_id", session.user.id),
          ]);

          if (likesData) setLikedIds(new Set(likesData.map((l) => l.dream_id)));
          if (favsData) setFavoriteIds(new Set(favsData.map((f) => f.dream_id)));
        }

        const { data: dreamsData } = await supabase
          .from("dreams")
          .select("*, profiles(username)")
          .order("created_at", { ascending: false });

        if (dreamsData) {
          const formatted: Dream[] = dreamsData.map((d: any) => ({
            ...d,
            author_name: d.is_anonymous ? "Anonymous" : d.profiles?.username || "Stargazer",
            star_x: d.star_x ?? (Math.random() * 1.6 - 0.8),
            star_y: d.star_y ?? (Math.random() * 1.6 - 0.8),
          }));
          setDreams(formatted);
        }
      } catch (err) {
        console.error("Failed to load universe:", err);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [isDemoMode, supabase]);

  useEffect(() => {
    if (isDemoMode && !loading) {
      localStorage.setItem(STORAGE_KEYS.DREAMS, JSON.stringify(dreams));
    }
  }, [dreams, isDemoMode, loading]);

  const signIn = async (email: string, password: string) => {
    if (isDemoMode || !supabase) {
      if (!email.includes("@") || password.length < 4) {
        return { error: "Please enter a valid email and password (4+ chars)." };
      }
      const demoProfile: Profile = {
        id: "demo-current-user",
        username: email.split("@")[0],
        created_at: new Date().toISOString(),
      };
      setUser(demoProfile);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(demoProfile));
      setAuthModalOpen(false);
      showToast(`Welcome back to the cosmos, ${demoProfile.username}!`, "success");
      return {};
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    if (data.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();
      if (profile) setUser(profile);

      const [{ data: likesData }, { data: favsData }] = await Promise.all([
        supabase.from("likes").select("dream_id").eq("user_id", data.user.id),
        supabase.from("favorites").select("dream_id").eq("user_id", data.user.id),
      ]);
      if (likesData) setLikedIds(new Set(likesData.map((l) => l.dream_id)));
      if (favsData) setFavoriteIds(new Set(favsData.map((f) => f.dream_id)));
    }

    setAuthModalOpen(false);
    showToast("Connected to DREAMVERSE.", "success");
    return {};
  };

  const signUp = async (email: string, password: string, username: string) => {
    if (username.trim().length < 2) {
      return { error: "Username must be at least 2 characters." };
    }

    if (isDemoMode || !supabase) {
      const demoProfile: Profile = {
        id: "demo-current-user",
        username: username.trim(),
        created_at: new Date().toISOString(),
      };
      setUser(demoProfile);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(demoProfile));
      setAuthModalOpen(false);
      showToast(`Star traveler profile created: ${demoProfile.username}`, "success");
      return {};
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username: username.trim() } },
    });
    if (error) return { error: error.message };

    if (data.user) {
      const profile: Profile = {
        id: data.user.id,
        username: username.trim(),
        created_at: new Date().toISOString(),
      };
      setUser(profile);
    }

    setAuthModalOpen(false);
    showToast("Account created! Your star awaits.", "success");
    return {};
  };

  const signOut = async () => {
    if (!isDemoMode && supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
    setUser(null);
    setLikedIds(new Set());
    setFavoriteIds(new Set());
    showToast("Signed out of DREAMVERSE.", "info");
  };

  const createDream = async (input: {
    title: string;
    description: string;
    category: DreamCategory;
    is_anonymous: boolean;
  }) => {
    const star_x = Number(((Math.random() - 0.5) * 1.65).toFixed(4));
    const star_y = Number(((Math.random() - 0.5) * 1.65).toFixed(4));

    if (isDemoMode || !supabase) {
      const activeUser = user || {
        id: "demo-guest-traveler",
        username: "Cosmic Traveler",
        created_at: new Date().toISOString(),
      };

      const newDream: Dream = {
        id: `dream-${Date.now()}`,
        user_id: activeUser.id,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        is_anonymous: input.is_anonymous,
        likes_count: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author_name: input.is_anonymous ? "Anonymous" : activeUser.username,
        star_x,
        star_y,
      };

      setDreams((prev) => [newDream, ...prev]);
      setNewlyLaunchedStar(newDream);
      return { dream: newDream };
    }

    if (!user) {
      setAuthModalOpen(true);
      return { error: "Please sign in to launch a dream into the universe." };
    }

    const { data, error } = await supabase
      .from("dreams")
      .insert({
        user_id: user.id,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        is_anonymous: input.is_anonymous,
        star_x,
        star_y,
      })
      .select("*")
      .single();

    if (error) return { error: error.message };

    const created: Dream = {
      ...data,
      author_name: input.is_anonymous ? "Anonymous" : user.username,
    };
    setDreams((prev) => [created, ...prev]);
    setNewlyLaunchedStar(created);
    return { dream: created };
  };

  const updateDream = async (
    id: string,
    input: {
      title: string;
      description: string;
      category: DreamCategory;
      is_anonymous: boolean;
    }
  ) => {
    if (isDemoMode || !supabase) {
      setDreams((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                ...input,
                author_name: input.is_anonymous ? "Anonymous" : user?.username || d.author_name,
                updated_at: new Date().toISOString(),
              }
            : d
        )
      );
      showToast("Dream star updated.", "success");
      return {};
    }

    const { error } = await supabase
      .from("dreams")
      .update({
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        is_anonymous: input.is_anonymous,
      })
      .eq("id", id);

    if (error) return { error: error.message };

    setDreams((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              ...input,
              author_name: input.is_anonymous ? "Anonymous" : user?.username || d.author_name,
              updated_at: new Date().toISOString(),
            }
          : d
      )
    );
    showToast("Dream star updated.", "success");
    return {};
  };

  const deleteDream = async (id: string) => {
    if (isDemoMode || !supabase) {
      setDreams((prev) => prev.filter((d) => d.id !== id));
      if (selectedDream?.id === id) setSelectedDream(null);
      showToast("Dream removed from the galaxy.", "info");
      return {};
    }

    const { error } = await supabase.from("dreams").delete().eq("id", id);
    if (error) return { error: error.message };

    setDreams((prev) => prev.filter((d) => d.id !== id));
    if (selectedDream?.id === id) setSelectedDream(null);
    showToast("Dream removed from the galaxy.", "info");
    return {};
  };

  const toggleLike = async (dreamId: string) => {
    if (!isDemoMode && !user) {
      setAuthModalOpen(true);
      showToast("Sign in to send light to a dream.", "info");
      return;
    }

    const alreadyLiked = likedIds.has(dreamId);
    const nextLiked = new Set(likedIds);
    if (alreadyLiked) nextLiked.delete(dreamId);
    else nextLiked.add(dreamId);
    setLikedIds(nextLiked);

    setDreams((prev) =>
      prev.map((d) =>
        d.id === dreamId
          ? { ...d, likes_count: Math.max(0, d.likes_count + (alreadyLiked ? -1 : 1)) }
          : d
      )
    );
    setSelectedDream((prev) =>
      prev && prev.id === dreamId
        ? { ...prev, likes_count: Math.max(0, prev.likes_count + (alreadyLiked ? -1 : 1)) }
        : prev
    );

    if (isDemoMode || !supabase) {
      localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(Array.from(nextLiked)));
      return;
    }

    if (alreadyLiked) {
      await supabase.from("likes").delete().match({ user_id: user!.id, dream_id: dreamId });
    } else {
      await supabase.from("likes").insert({ user_id: user!.id, dream_id: dreamId });
    }
  };

  const toggleFavorite = async (dreamId: string) => {
    if (!isDemoMode && !user) {
      setAuthModalOpen(true);
      showToast("Sign in to bookmark dreams to your constellation.", "info");
      return;
    }

    const alreadyFav = favoriteIds.has(dreamId);
    const nextFavs = new Set(favoriteIds);
    if (alreadyFav) nextFavs.delete(dreamId);
    else nextFavs.add(dreamId);
    setFavoriteIds(nextFavs);

    showToast(
      alreadyFav ? "Removed from saved dreams." : "Saved to your constellation!",
      "success"
    );

    if (isDemoMode || !supabase) {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(Array.from(nextFavs)));
      return;
    }

    if (alreadyFav) {
      await supabase
        .from("favorites")
        .delete()
        .match({ user_id: user!.id, dream_id: dreamId });
    } else {
      await supabase.from("favorites").insert({ user_id: user!.id, dream_id: dreamId });
    }
  };

  const openRandomDream = useCallback(() => {
    if (dreams.length === 0) return;
    const candidates =
      dreams.length > 1 && selectedDream
        ? dreams.filter((d) => d.id !== selectedDream.id)
        : dreams;
    const random = candidates[Math.floor(Math.random() * candidates.length)];
    setSelectedDream(random);
  }, [dreams, selectedDream]);

  return (
    <DreamContext.Provider
      value={{
        dreams,
        user,
        likedIds,
        favoriteIds,
        loading,
        isDemoMode,
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        selectedDream,
        setSelectedDream,
        authModalOpen,
        setAuthModalOpen,
        newlyLaunchedStar,
        clearNewlyLaunchedStar: () => setNewlyLaunchedStar(null),
        signIn,
        signUp,
        signOut,
        createDream,
        updateDream,
        deleteDream,
        toggleLike,
        toggleFavorite,
        openRandomDream,
        showToast,
      }}
    >
      {children}

      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-purple-500/30 bg-[#100B20]/90 backdrop-blur-xl px-4 py-3 text-sm text-white shadow-neon"
            >
              <div className="flex items-center gap-2.5">
                {toast.type === "success" && (
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                )}
                {toast.type === "error" && (
                  <AlertCircle className="w-4 h-4 text-[#EC4899] shrink-0" />
                )}
                {toast.type === "info" && (
                  <Sparkles className="w-4 h-4 text-[#A855F7] shrink-0" />
                )}
                <span>{toast.message}</span>
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-zinc-400 hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </DreamContext.Provider>
  );
}

export function useDreams() {
  const ctx = useContext(DreamContext);
  if (!ctx) throw new Error("useDreams must be used inside DreamProvider");
  return ctx;
}
