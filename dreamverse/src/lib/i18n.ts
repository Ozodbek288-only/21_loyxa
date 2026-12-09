import { LanguageCode } from "@/types/dream";

export const TRANSLATIONS: Record<
  LanguageCode,
  {
    nav: { home: string; explore: string; myDreams: string; about: string; login: string; logout: string };
    hero: {
      headline: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      statDreams: string;
      statStars: string;
      statLikes: string;
    };
    send: { title: string; subtitle: string; button: string };
    randomBtn: string;
  }
> = {
  en: {
    nav: {
      home: "Home",
      explore: "Explore",
      myDreams: "My Dreams",
      about: "About",
      login: "Login / Register",
      logout: "Sign Out",
    },
    hero: {
      headline: "YOUR DREAMS DESERVE A UNIVERSE",
      subtitle:
        "Every dream is a star. Send yours into the infinite universe and let the world discover your imagination.",
      ctaPrimary: "SEND YOUR DREAM",
      ctaSecondary: "EXPLORE THE UNIVERSE",
      statDreams: "Dreams Published",
      statStars: "Stars in Universe",
      statLikes: "Cosmic Likes",
    },
    send: {
      title: "WHAT IS YOUR DREAM?",
      subtitle: "Write it down. Give it to the universe.",
      button: "LAUNCH INTO UNIVERSE ✨",
    },
    randomBtn: "DISCOVER A RANDOM DREAM",
  },
  es: {
    nav: {
      home: "Inicio",
      explore: "Explorar",
      myDreams: "Mis Sueños",
      about: "Acerca de",
      login: "Entrar / Registro",
      logout: "Salir",
    },
    hero: {
      headline: "TUS SUEÑOS MERECEN UN UNIVERSO",
      subtitle:
        "Cada sueño es una estrella. Envía el tuyo al universo infinito y deja que el mundo descubra tu imaginación.",
      ctaPrimary: "ENVÍA TU SUEÑO",
      ctaSecondary: "EXPLORA EL UNIVERSO",
      statDreams: "Sueños Publicados",
      statStars: "Estrellas Activas",
      statLikes: "Me Gusta Cósmicos",
    },
    send: {
      title: "¿CUÁL ES TU SUEÑO?",
      subtitle: "Escríbelo. Entrégalo al universo.",
      button: "LANZAR AL UNIVERSO ✨",
    },
    randomBtn: "DESCUBRIR UN SUEÑO ALEATORIO",
  },
  fr: {
    nav: {
      home: "Accueil",
      explore: "Explorer",
      myDreams: "Mes Rêves",
      about: "À propos",
      login: "Connexion",
      logout: "Déconnexion",
    },
    hero: {
      headline: "VOS RÊVES MÉRITENT UN UNIVERS",
      subtitle:
        "Chaque rêve est une étoile. Envoyez le vôtre dans l'univers infini et laissez le monde découvrir votre imagination.",
      ctaPrimary: "ENVOYER VOTRE RÊVE",
      ctaSecondary: "EXPLORER L'UNIVERS",
      statDreams: "Rêves Publiés",
      statStars: "Étoiles dans l'Univers",
      statLikes: "Mentions J'aime",
    },
    send: {
      title: "QUEL EST VOTRE RÊVE ?",
      subtitle: "Écrivez-le. Offrez-le à l'univers.",
      button: "LANCER DANS L'UNIVERS ✨",
    },
    randomBtn: "DÉCOUVRIR UN RÊVE ALÉATOIRE",
  },
  ja: {
    nav: {
      home: "ホーム",
      explore: "探索する",
      myDreams: "マイドリーム",
      about: "概要",
      login: "ログイン / 登録",
      logout: "ログアウト",
    },
    hero: {
      headline: "あなたの夢には宇宙がふさわしい",
      subtitle:
        "すべての夢はひとつの星。無限の宇宙へあなたの夢を放ち、世界に想像力を届けよう。",
      ctaPrimary: "夢を宇宙へ送る",
      ctaSecondary: "宇宙を探索する",
      statDreams: "公開された夢",
      statStars: "宇宙の星々",
      statLikes: "獲得いいね数",
    },
    send: {
      title: "あなたの夢は何ですか？",
      subtitle: "言葉にして、宇宙へ託そう。",
      button: "宇宙へ打ち上げる ✨",
    },
    randomBtn: "ランダムな夢を発見する",
  },
};
