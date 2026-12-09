export type DreamCategory =
  | "Personal growth"
  | "Education"
  | "Career"
  | "Travel"
  | "Family"
  | "Creativity"
  | "Technology"
  | "Other";

export const DREAM_CATEGORIES: DreamCategory[] = [
  "Personal growth",
  "Education",
  "Career",
  "Travel",
  "Family",
  "Creativity",
  "Technology",
  "Other",
];

export interface Profile {
  id: string;
  username: string;
  avatar_url?: string | null;
  created_at: string;
}

export interface Dream {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: DreamCategory;
  is_anonymous: boolean;
  likes_count: number;
  created_at: string;
  updated_at: string;
  author_name?: string;
  star_x: number;
  star_y: number;
}

export type LanguageCode = "en" | "es" | "fr" | "ja";
