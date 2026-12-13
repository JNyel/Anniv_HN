import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Heart,
  Gift,
  Sparkles,
  Flame,
  Crown,
  Lock,
  Plus,
  Edit3,
  Check,
  X,
  RotateCcw,
  Settings,
  Cake,
  PartyPopper,
  FastForward,
  Camera,
  Laugh,
  MessageCircleHeart,
} from "lucide-react";

/**
 * Données initiales des bons d'amour, coquins et amusants pour Henintsoa
 */
const INITIAL_COUPONS = [
  {
    id: "c1",
    category: "Coquin",
    title: "Massage Intégral Sans Limite",
    description:
      "Valable pour un massage relaxant (ou très sensuel) de la tête aux pieds, avec huile parfumée et zéro plainte de ma part.",
    emoji: "🔥",
    color: "from-rose-500 to-red-600",
    bgLight: "bg-rose-50",
    borderLight: "border-rose-200",
    scratched: false,
    claimed: false,
    locked: false,
  },
  {
    id: "c2",
    category: "Amusant",
    title: "Joker : Tu as raison sur tout (24h)",
    description:
      'Pendant 24 heures complètes, tu détiens la vérité absolue. Je dirai uniquement "Oui mon amour, tu as parfaitement raison".',
    emoji: "👑",
    color: "from-amber-400 to-orange-500",
    bgLight: "bg-amber-50",
    borderLight: "border-amber-200",
    scratched: false,
    claimed: false,
    locked: false,
  },
  {
    id: "c3",
    category: "Romantique",
    title: "Un date dans le resto de ton choix comme notre un an.",
    description:
      "Invitation officielle au restaurant qui te fait le plus envie, rien que tous les deux, pour célébrer notre amour comme au premier jour.",
    emoji: "🥂",
    color: "from-pink-500 to-rose-500",
    bgLight: "bg-pink-50",
    borderLight: "border-pink-200",
    scratched: false,
    claimed: false,
    locked: false,
  },
  {
    id: "c4",
    category: "Coquin",
    title: "Soirée Coquine Selon Tes Règles",
    description:
      "Ce soir, c’est toi la patronne. Tenue, scénario, rythme, fantasme... Je réalise toutes tes envies sans aucune hésitation.",
    emoji: "💋",
    color: "from-red-600 to-pink-700",
    bgLight: "bg-red-50",
    borderLight: "border-red-200",
    scratched: false,
    claimed: false,
    locked: false,
  },
  {
    id: "c5",
    category: "Cocooning",
    title: "Petit-Déjeuner Royal au Lit",
    description:
      "Réveil en douceur avec café/thé, viennoiseries fraîches, fruits et plein de bisous avant même que tu poses un pied par terre.",
    emoji: "🥐",
    color: "from-yellow-500 to-amber-600",
    bgLight: "bg-yellow-50",
    borderLight: "border-yellow-200",
    scratched: false,
    claimed: false,
    locked: false,
  },
  {
    id: "c6",
    category: "Secret VIP",
    title: "Le Désir Mystère d’Henintsoa",
    description:
      "Un bon blanc ultime pour réaliser n’importe quel souhait fou, romantique ou coquin, à utiliser quand tu veux !",
    emoji: "💎",
    color: "from-purple-600 to-rose-600",
    bgLight: "bg-purple-50",
    borderLight: "border-purple-200",
    scratched: false,
    claimed: false,
    locked: true,
  },
];

const INITIAL_PETIT_MOT = `Joyeux Anniversaire ma chère Bekizitina! 🎂❤️\n\nRien que de te voir sourire, mon cœur fait déjà des pirouettes. Aujourd'hui c'est ton jour, alors promets-moi de briller, de rigoler fort et de me laisser te chouchouter comme une princesse (un peu coquine sur les bords 😉).\n\nMerci d'être ma plus belle évidence. Je t'aime Piso ! ❤️`;

const INITIAL_LOVE_NOTE = `Joyeux Anniversaire Piso ! 🎂✨\n\nChaque souvenir avec toi, qu'il soit plein de fous rires absurdes ou de regards tendres, est un trésor que je garde précieusement. Pioche dans tes bons cadeaux quand tu veux et fais-moi savoir lequel tu utilises en premier 😘\n\nÀ nous deux, pour encore plein d'années merveilleuses ❤️`;

/**
 * Helper pour résoudre le chemin des photos dans public/photos/
 * Compatible ES2015, fonctionne en local (/Anniv_HN/) et sur GitHub Pages.
 */
const getPhotoUrl = (filename) => {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const base = pathname.startsWith("/Anniv_HN") ? "/Anniv_HN/" : "/";
  return `${base}photos/${filename}`;
};

/**
 * Configuration initiale des photos dans public/photos/
 * Inclut : elle.jpeg et les 12 photos exactes du dossier public/photos/
 */
const INITIAL_PHOTOS = {
  elle: {
    id: "elle",
    src: getPhotoUrl("elle.jpeg"),
    candidates: [
      getPhotoUrl("elle.jpeg"),
      getPhotoUrl("elle.jpg"),
      getPhotoUrl("elle.png"),
    ],
    label: "ELLE — LA STAR DU JOUR",
    mood: "Éblouissante",
    caption:
      "La plus belle vue du monde, surtout quand tu souris comme ça ✨❤️",
  },
  gallery: [
    {
      id: "nous_special",
      src: getPhotoUrl("nous_spécialjpeg"),
      candidates: [
        getPhotoUrl("nous_spécialjpeg"),
        getPhotoUrl("nous_special.jpeg"),
        getPhotoUrl("nous_spécial.jpeg"),
      ],
      tag: "Spécial",
      title: "Notre moment spécial",
      caption:
        "Un instant suspendu rien qu’à nous deux, gravé à jamais dans mon cœur ✨💎",
    },
    {
      id: "romantique",
      src: getPhotoUrl("romantique.jpeg"),
      candidates: [
        getPhotoUrl("romantique.jpeg"),
        getPhotoUrl("romantique.jpg"),
      ],
      tag: "Romantique",
      title: "Sous le même ciel",
      caption:
        "Douceur, regards complices et promesse de plein d’autres soirées à deux 🌅🌹",
    },
    {
      id: "nous6",
      src: getPhotoUrl("nous6.jpeg"),
      candidates: [getPhotoUrl("nous6.jpeg"), getPhotoUrl("nous6.jpg")],
      tag: "Romantique",
      title: "Tout contre toi",
      caption: "Mon endroit préféré au monde : juste là, tout près de toi ❤️✨",
    },
    {
      id: "nous1",
      src: getPhotoUrl("nous1.jpeg"),
      candidates: [getPhotoUrl("nous1.jpeg"), getPhotoUrl("nous1.jpg")],
      tag: "Souvenirs",
      title: "Complicité #1",
      caption: "Un instant volé qui vaut tout l’or du monde.",
    },
    {
      id: "nous2",
      src: getPhotoUrl("nous2.jpeg"),
      candidates: [getPhotoUrl("nous2.jpeg"), getPhotoUrl("nous2.jpg")],
      tag: "Souvenirs",
      title: "Complicité #2",
      caption: "Encore et toujours toi, mon préféré de tous les chapitres.",
    },
    {
      id: "nous4",
      src: getPhotoUrl("nous4.jpeg"),
      candidates: [getPhotoUrl("nous4.jpeg"), getPhotoUrl("nous4.jpg")],
      tag: "Souvenirs",
      title: "Toujours ensemble",
      caption:
        "Peu importe l’endroit, tant que c’est avec toi tout devient magique ✨",
    },
    {
      id: "nous5",
      src: getPhotoUrl("nous5.jpeg"),
      candidates: [getPhotoUrl("nous5.jpeg"), getPhotoUrl("nous5.jpg")],
      tag: "Souvenirs",
      title: "Nos petits instants",
      caption:
        "Ces petits moments simples du quotidien que j’aime plus que tout ❤️",
    },
    {
      id: "post1",
      src: getPhotoUrl("post1.jpeg"),
      candidates: [getPhotoUrl("post1.jpeg"), getPhotoUrl("post1.jpg")],
      tag: "Souvenirs",
      title: "Souvenir Post 1",
      caption:
        "Le genre de moment où on se regarde et on éclate de rire sans raison 😂",
    },
    {
      id: "post2",
      src: getPhotoUrl("post2.jpeg"),
      candidates: [getPhotoUrl("post2.jpeg"), getPhotoUrl("post2.jpg")],
      tag: "Souvenirs",
      title: "Souvenir Post 2",
      caption:
        "Notre énergie taquine qui rend chaque journée impossible à ennuyer 😍",
    },
    {
      id: "notre_fous_rire",
      src: getPhotoUrl("notre_fous_rire.jpeg"),
      candidates: [
        getPhotoUrl("notre_fous_rire.jpeg"),
        getPhotoUrl("notre_fous_rire.jpg"),
      ],
      tag: "Fou rire",
      title: "Nos fous rires",
      caption:
        "Les fous rires à en avoir mal aux abdos — mon remède préféré ! 🤣❤️",
    },
    {
      id: "notre_fous_rire1",
      src: getPhotoUrl("notre_fous_rire1.jpeg"),
      candidates: [
        getPhotoUrl("notre_fous_rire1.jpeg"),
        getPhotoUrl("notre_fous_rire1.jpg"),
      ],
      tag: "Fou rire",
      title: "Fous rires #2",
      caption:
        "Impossible de garder son sérieux plus de trois secondes avec toi 😂✨",
    },
    {
      id: "notre_fous_rire2",
      src: getPhotoUrl("notre_fous_rire2.jpeg"),
      candidates: [
        getPhotoUrl("notre_fous_rire2.jpeg"),
        getPhotoUrl("notre_fous_rire2.jpg"),
      ],
      tag: "Fou rire",
      title: "Fous rires #3",
      caption:
        "Nos délires rien qu’à nous, que personne d’autre ne peut comprendre 🤪💕",
    },
  ],
};

/**
 * Composant image robuste qui teste automatiquement les extensions alternatives
 * et affiche un joli cadre de secours si le fichier local n'est pas encore présent.
 */
const SmartPhoto = ({
  src,
  candidates = [],
  alt,
  className = "",
  fallbackEmoji = "💖",
  fallbackText = "Photo à déposer dans public/photos/",
}) => {
  const candidateList = React.useMemo(() => {
    const merged = [src, ...candidates].filter(Boolean);
    return [...new Set(merged)];
  }, [src, candidates]);

  const [attemptIndex, setAttemptIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setAttemptIndex(0);
    setExhausted(false);
  }, [src, candidates]);

  const handleError = () => {
    if (attemptIndex + 1 < candidateList.length) {
      setAttemptIndex((prev) => prev + 1);
    } else {
      setExhausted(true);
    }
  };

  if (exhausted || candidateList.length === 0) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-amber-50 to-pink-100 text-rose-700 p-4 text-center border border-dashed border-rose-300 ${className}`}
      >
        <span className="text-3xl mb-1.5 select-none">{fallbackEmoji}</span>
        <span className="text-xs font-bold text-gray-800">{alt}</span>
        <span className="text-[11px] text-rose-600/80 mt-0.5">
          {fallbackText}
        </span>
      </div>
    );
  }

  return (
    <img
      src={candidateList[attemptIndex]}
      alt={alt}
      onError={handleError}
      className={className}
    />
  );
};

/**
 * Écran d'accueil : Uniquement le gâteau d'anniversaire où Henintsoa souffle les bougies
 */
const BirthdayCandleScreen = ({
  onCompleteWish,
  onOpenCustomize,
  ellePhoto,
}) => {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [wishText, setWishText] = useState("");
  const [wishBlown, setWishBlown] = useState(false);

  const blowCandle = (index) => {
    if (!candles[index]) return;
    const updated = [...candles];
    updated[index] = false;
    setCandles(updated);

    if (updated.every((lit) => !lit)) {
      setWishBlown(true);
    }
  };

  const blowAllAtOnce = () => {
    setCandles([false, false, false, false, false]);
    setWishBlown(true);
  };

  const litCount = candles.filter(Boolean).length;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Décor doux crème, rose et doré */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute top-10 left-[8%] text-3xl opacity-35 animate-float">
          🎂
        </span>
        <span
          className="absolute top-16 right-[10%] text-3xl opacity-35 animate-float"
          style={{ animationDelay: "0.9s" }}
        >
          ✨
        </span>
        <span
          className="absolute bottom-14 left-[12%] text-3xl opacity-30 animate-float"
          style={{ animationDelay: "1.5s" }}
        >
          💖
        </span>
        <span
          className="absolute bottom-16 right-[12%] text-3xl opacity-30 animate-float"
          style={{ animationDelay: "0.5s" }}
        >
          🥂
        </span>
      </div>

      {/* Barre supérieure : Personnaliser ou Passer directement */}
      <div className="w-full max-w-xl flex items-center justify-between mb-3 px-1 z-10">
        <button
          type="button"
          onClick={onOpenCustomize}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 hover:text-rose-950 bg-[#FFFDF9]/90 px-3.5 py-1.5 rounded-full border border-amber-200/80 shadow-sm cursor-pointer transition-colors"
        >
          <Settings className="w-3.5 h-3.5 text-amber-600" />
          <span>Personnaliser</span>
        </button>

        <button
          type="button"
          onClick={onCompleteWish}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-rose-700 bg-[#FFFDF9]/90 px-3.5 py-1.5 rounded-full border border-rose-200/70 shadow-sm cursor-pointer transition-colors"
        >
          <span>Voir mes cartes</span>
          <FastForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Carte d'anniversaire & gâteau */}
      <div className="max-w-xl w-full bg-[#FFFDF9]/95 backdrop-blur-md rounded-[2rem] p-6 sm:p-9 text-center shadow-2xl border-2 border-amber-200/80 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-100 via-amber-50 to-rose-100 text-rose-800 text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3 border border-amber-200">
          <PartyPopper className="w-4 h-4 text-amber-600" />
          <span>Joyeux Anniversaire Henintsoa</span>
          <Cake className="w-4 h-4 text-rose-600" />
        </div>

        {/* Petit aperçu rond d'elle si disponible */}
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-400 shadow-md shrink-0">
            <SmartPhoto
              src={ellePhoto.src}
              candidates={ellePhoto.candidates}
              alt="Henintsoa"
              className="w-full h-full object-cover"
              fallbackEmoji="👸🏽"
              fallbackText="elle.jpeg"
            />
          </div>
          <div className="text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Joyeux Anniversaire{" "}
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
                Henintsoa
              </span>{" "}
              🎂
            </h1>
            <p className="text-xs text-gray-500">
              Fais un vœu et souffle les bougies
            </p>
          </div>
        </div>

        {/* Zone vœu + gâteau */}
        <div className="bg-gradient-to-b from-rose-50/70 via-[#FFFDF9] to-amber-50/70 rounded-2xl p-5 sm:p-6 border border-amber-200/70 mt-4">
          <div className="mb-4 max-w-sm mx-auto">
            <label
              htmlFor="birthday-wish-input"
              className="block text-xs font-bold text-rose-800 uppercase tracking-wider mb-1.5"
            >
              Ton vœu secret d’anniversaire ✨
            </label>
            <input
              id="birthday-wish-input"
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Écris ton vœu dans ta tête ou ici..."
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none text-xs sm:text-sm text-center text-gray-700"
            />
          </div>

          <p className="text-xs sm:text-sm text-gray-600 mb-4">
            Clique ou touche chaque flamme pour souffler les bougies !
          </p>

          {/* Gâteau interactif */}
          <div className="relative max-w-xs mx-auto pt-4 pb-2">
            <div className="flex justify-center items-end gap-4 sm:gap-5 mb-1">
              {candles.map((isLit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => blowCandle(idx)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer p-1"
                  aria-label={`Souffler la bougie ${idx + 1}`}
                >
                  <div className="h-8 flex items-center justify-center">
                    {isLit ? (
                      <span className="text-2xl animate-bounce group-hover:scale-125 transition-transform select-none">
                        🔥
                      </span>
                    ) : (
                      <span className="text-lg opacity-65 select-none">💨</span>
                    )}
                  </div>
                  <div
                    className={`w-3.5 h-10 rounded-t-sm shadow-inner transition-colors ${
                      idx % 2 === 0
                        ? "bg-gradient-to-b from-rose-400 to-rose-600"
                        : "bg-gradient-to-b from-amber-300 to-amber-500"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Étages du gâteau */}
            <div className="w-52 h-10 mx-auto bg-gradient-to-r from-pink-200 via-amber-100 to-pink-200 rounded-t-2xl border-b-4 border-rose-300 flex items-center justify-center shadow-sm">
              <span className="text-xs font-extrabold text-rose-800 tracking-wider">
                ✨ HENINTSOA ✨
              </span>
            </div>
            <div className="w-64 h-12 mx-auto bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 rounded-t-xl rounded-b-2xl shadow-md flex items-center justify-around px-4 text-white">
              <span>🍓</span>
              <span>💖</span>
              <span>🍓</span>
            </div>
          </div>

          {!wishBlown ? (
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="text-xs font-semibold text-rose-600">
                {litCount} bougie{litCount > 1 ? "s" : ""} encore allumée
                {litCount > 1 ? "s" : ""}
              </span>
              <button
                type="button"
                onClick={blowAllAtOnce}
                className="text-xs font-bold text-amber-700 hover:text-amber-900 underline underline-offset-2 cursor-pointer"
              >
                Tout souffler d’un coup 💨
              </button>
            </div>
          ) : (
            <div className="mt-5 animate-fadeIn">
              <p className="text-sm font-bold text-emerald-700 mb-3">
                🎉 Vœu soufflé ! Que tous tes rêves se réalisent, ma chère
                Henintsoa !
              </p>
              <button
                type="button"
                onClick={onCompleteWish}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 text-white font-extrabold text-sm sm:text-base shadow-xl animate-glow hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gift className="w-5 h-5" />
                <span>Découvrir mon petit mot & mes cadeaux 🎁</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * Carte dédiée : Petit mot pour elle avec /photos/elle.jpeg
 */
const PetitMotCard = ({ ellePhoto, petitMot, onEdit }) => {
  return (
    <section className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-200/80 mb-8">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold uppercase tracking-wider">
          <MessageCircleHeart className="w-4 h-4" />
          <span>Petit mot pour toi</span>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          title="Modifier le petit mot ou la photo"
        >
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Photo d'elle (/photos/elle.jpeg) */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="bg-white p-3 pb-5 rounded-2xl shadow-lg border border-amber-200/80 rotate-[-1.5deg] hover:rotate-0 transition-transform max-w-[270px] w-full">
            <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-rose-50">
              <SmartPhoto
                src={ellePhoto.src}
                candidates={ellePhoto.candidates}
                alt="Henintsoa"
                className="w-full h-full object-cover"
                fallbackEmoji="👑"
                fallbackText="Ajoute elle.jpeg dans public/photos/"
              />
            </div>
            <div className="mt-3 text-center">
              <p className="text-xs font-extrabold text-rose-700 uppercase tracking-wide">
                {ellePhoto.label}
              </p>
              <p className="text-xs text-gray-600 italic mt-0.5">
                {ellePhoto.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Petit mot doux et taquin */}
        <div className="md:col-span-7">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
            Pour toi, ma merveilleuse Henintsoa 💖
          </h2>
          <div className="bg-gradient-to-br from-rose-50/80 via-[#FFFDF9] to-amber-50/80 border border-rose-200/70 rounded-2xl p-5 sm:p-6 text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line shadow-inner">
            {petitMot}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Carte dédiée : Nous, nos fous rires & nos moments romantiques
 * Présente les 12 photos du dossier public/photos/ sous forme de petites cartes Polaroid
 */
const NousMomentsCard = ({ galleryPhotos, onEdit }) => {
  const [selectedFilter, setSelectedFilter] = useState("Tous");

  const visiblePhotos =
    selectedFilter === "Tous"
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.tag === selectedFilter);

  const getTagBadgeConfig = (tag) => {
    switch (tag) {
      case "Spécial":
        return {
          badgeClass: "bg-gradient-to-r from-amber-500 to-rose-500 text-white",
          borderClass: "border-amber-300",
          label: "💎 Spécial",
          fallbackEmoji: "💎",
        };
      case "Romantique":
        return {
          badgeClass: "bg-rose-500/95 text-white",
          borderClass: "border-rose-200/90",
          label: "🌹 Romantique",
          fallbackEmoji: "🌹",
        };
      case "Fou rire":
        return {
          badgeClass: "bg-amber-400/95 text-gray-900",
          borderClass: "border-amber-200/90",
          label: "😂 Fou rire",
          fallbackEmoji: "😂",
        };
      case "Souvenirs":
      default:
        return {
          badgeClass: "bg-pink-100/95 text-pink-800 border border-pink-200",
          borderClass: "border-pink-200/90",
          label: "📸 Souvenirs",
          fallbackEmoji: "📸",
        };
    }
  };

  return (
    <section className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-rose-200/80 mb-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Camera className="w-4 h-4" />
            <span>Souvenirs à deux</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Nous, nos fous rires & nos moments romantiques 💕
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Entre nos éclats de rire et nos instants tout doux, chaque photo
            raconte notre histoire.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
          <div className="inline-flex flex-wrap bg-rose-50 p-1 rounded-2xl sm:rounded-full border border-rose-200/70 text-xs font-bold gap-1">
            {[
              { id: "Tous", label: `Tout (${galleryPhotos.length})` },
              { id: "Spécial", label: "Spécial 💎" },
              { id: "Romantique", label: "Romantique 🌹" },
              { id: "Souvenirs", label: "Souvenirs 📸" },
              { id: "Fou rire", label: "Fous rires 😂" },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSelectedFilter(pill.id)}
                className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  selectedFilter === pill.id
                    ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-rose-700"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            title="Modifier les légendes ou photos"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grille des 12 petites cartes Polaroid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {visiblePhotos.map((photo, index) => {
          const cfg = getTagBadgeConfig(photo.tag);
          const isFunny = photo.tag === "Fou rire";
          const isSpecial = photo.tag === "Spécial";
          return (
            <article
              key={photo.id}
              className={`group bg-white rounded-2xl p-3 pb-4 border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                cfg.borderClass
              } ${index % 2 === 0 ? "hover:-rotate-1" : "hover:rotate-1"}`}
            >
              <div>
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-rose-50 mb-3 shadow-inner">
                  <SmartPhoto
                    src={photo.src}
                    candidates={photo.candidates}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackEmoji={cfg.fallbackEmoji}
                    fallbackText={`${photo.src.split("/").pop()} dans public/photos/`}
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shadow-sm ${cfg.badgeClass}`}
                  >
                    {cfg.label}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-gray-900 mb-1 flex items-center gap-1.5">
                  {isFunny ? (
                    <Laugh className="w-4 h-4 text-amber-500 shrink-0" />
                  ) : isSpecial ? (
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  ) : (
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                  )}
                  <span>{photo.title}</span>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

/**
 * Composant Canvas de Carte à Gratter Interactive
 */
const ScratchCard = ({ coupon, onReveal, onClaim, onUnlockRequest }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || coupon.scratched || coupon.locked) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#f43f5e");
    gradient.addColorStop(0.5, "#fb7185");
    gradient.addColorStop(1, "#d97706");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc(
        (i * 47) % rect.width,
        (i * 31) % rect.height,
        8 + (i % 6),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "✨ Gratte ici pour découvrir ✨",
      rect.width / 2,
      rect.height / 2 - 10,
    );
    ctx.font = "12px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fillText(
      "(Frotte avec ton doigt ou la souris)",
      rect.width / 2,
      rect.height / 2 + 14,
    );
  }, [coupon.scratched, coupon.locked]);

  useEffect(() => {
    initCanvas();
    window.addEventListener("resize", initCanvas);
    return () => window.removeEventListener("resize", initCanvas);
  }, [initCanvas]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    const totalPixels = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 64) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }

    const sampledTotal = totalPixels / 16;
    const percent = Math.min(
      100,
      Math.round((transparentPixels / sampledTotal) * 100),
    );
    setScratchPercent(percent);

    if (percent >= 48 && !coupon.scratched) {
      onReveal(coupon.id);
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || coupon.scratched || coupon.locked) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    checkScratchProgress();
  };

  const handleMouseDown = (e) => {
    setIsDrawing(true);
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleTouchStart = (e) => {
    setIsDrawing(true);
    const touch = e.touches[0];
    scratchAt(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e) => {
    if (!isDrawing) return;
    const touch = e.touches[0];
    scratchAt(touch.clientX, touch.clientY);
  };

  const getCategoryBadgeStyle = (cat) => {
    switch (cat) {
      case "Coquin":
        return "bg-red-100 text-red-700 border-red-200";
      case "Romantique":
        return "bg-pink-100 text-pink-700 border-pink-200";
      case "Amusant":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-purple-100 text-purple-700 border-purple-200";
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative rounded-2xl border-2 ${coupon.borderLight} bg-[#FFFDF9] shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[250px]`}
    >
      <div
        className={`p-5 flex-1 flex flex-col justify-between ${coupon.bgLight}/45`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getCategoryBadgeStyle(
                coupon.category,
              )}`}
            >
              {coupon.category}
            </span>
            <span
              className="text-2xl select-none"
              role="img"
              aria-label={coupon.category}
            >
              {coupon.emoji}
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-gray-900 leading-snug mb-2">
            {coupon.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {coupon.description}
          </p>
        </div>

        <div className="mt-5 pt-3 border-t border-amber-100 flex items-center justify-between gap-2">
          {coupon.claimed ? (
            <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm flex items-center justify-center gap-2">
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Bon réclamé par Henintsoa !</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onClaim(coupon)}
              className={`w-full py-2.5 px-4 rounded-xl bg-gradient-to-r ${coupon.color} text-white font-semibold text-sm shadow-md hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer`}
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Réclamer ce bon</span>
            </button>
          )}
        </div>
      </div>

      {coupon.locked && (
        <div className="absolute inset-0 z-20 bg-gradient-to-br from-rose-950/95 via-pink-900/95 to-amber-900/95 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center text-white">
          <div className="w-14 h-14 rounded-full bg-white/15 border border-white/25 flex items-center justify-center mb-3 animate-pulse">
            <Lock className="w-7 h-7 text-amber-300" />
          </div>
          <span className="text-xs uppercase tracking-widest text-amber-300 font-bold mb-1">
            Coupon Secret Verrouillé
          </span>
          <h4 className="text-lg font-bold mb-2">Réservé à ma préférée</h4>
          <p className="text-xs text-rose-100 mb-4 max-w-[230px]">
            Relève le petit défi d’amour pour débloquer cette surprise spéciale
            !
          </p>
          <button
            type="button"
            onClick={onUnlockRequest}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Relever le défi</span>
          </button>
        </div>
      )}

      {!coupon.locked && !coupon.scratched && (
        <div className="absolute inset-0 z-10 select-none touch-none">
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            className="w-full h-full cursor-crosshair block"
          />
          <button
            type="button"
            onClick={() => onReveal(coupon.id)}
            className="absolute bottom-2.5 right-2.5 bg-white/25 hover:bg-white/40 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors cursor-pointer"
            title="Révéler directement"
          >
            Révéler ({scratchPercent}%)
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Pluie de cœurs lors de la validation d'un bon
 */
const CelebrationOverlay = ({ activeCoupon, onClose }) => {
  if (!activeCoupon) return null;

  const particles = Array.from({ length: 28 }).map((_, idx) => ({
    id: idx,
    left: `${(idx * 3.7) % 100}%`,
    delay: `${(idx % 7) * 0.12}s`,
    duration: `${1.8 + (idx % 5) * 0.35}s`,
    emoji: ["❤️", "💖", "💋", "✨", "🌹", "🔥"][idx % 6],
    size: `${18 + (idx % 3) * 8}px`,
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              fontSize: p.size,
            }}
            className="absolute -top-10 animate-heartFall select-none"
          >
            {p.emoji}
          </span>
        ))}
      </div>

      <div className="relative bg-[#FFFDF9] rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border-2 border-amber-200">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center text-4xl shadow-lg animate-bounce">
          {activeCoupon.emoji}
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider mb-2">
          Bon Validé !
        </span>

        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
          C’est noté, ma chère Henintsoa !
        </h3>

        <p className="text-base font-semibold text-rose-600 mb-3">
          « {activeCoupon.title} »
        </p>

        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Montre cet écran à ton amoureux pour encaisser ton dû immédiatement
          (ou ce soir 😉). Aucun remboursement ni annulation possible !
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-md hover:opacity-95 transition-all cursor-pointer"
        >
          Trop hâte ! ❤️
        </button>
      </div>
    </div>
  );
};

/**
 * Mini-défi interactif pour débloquer le bon secret
 */
const LoveChallengeModal = ({ isOpen, onClose, onSuccess }) => {
  const [loveScore, setLoveScore] = useState(0);
  const [questionStep, setQuestionStep] = useState(0);
  const [wrongMsg, setWrongMsg] = useState("");

  if (!isOpen) return null;

  const handleHeartTap = () => {
    const next = loveScore + 20;
    if (next >= 100) {
      setLoveScore(100);
      setTimeout(() => setQuestionStep(1), 350);
    } else {
      setLoveScore(next);
    }
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setWrongMsg("");
      onSuccess();
    } else {
      setWrongMsg("Mauvaise réponse coquine ! Réessaie 😘");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-amber-200 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {questionStep === 0 ? (
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <Flame className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-1">
              Étape 1 : Fais monter la température !
            </h3>
            <p className="text-sm text-gray-600 mb-5">
              Clique rapidement sur le cœur pour remplir la jauge d’amour
              d’Henintsoa à 100%.
            </p>

            <div className="w-full h-4 bg-rose-100 rounded-full overflow-hidden mb-6 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 rounded-full transition-all duration-200"
                style={{ width: `${loveScore}%` }}
              />
            </div>

            <button
              type="button"
              onClick={handleHeartTap}
              className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 text-white shadow-xl hover:scale-105 active:scale-90 transition-transform flex flex-col items-center justify-center cursor-pointer select-none"
            >
              <Heart className="w-10 h-10 fill-white animate-pulse" />
              <span className="text-xs font-bold mt-1">{loveScore}%</span>
            </button>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Crown className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">
              Étape 2 : Question de vérité
            </h3>
            <p className="text-sm text-gray-600 mb-5">
              Qui est la plus belle, la plus irrésistible et la plus gâtée ce
              soir ?
            </p>

            {wrongMsg && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 py-2 px-3 rounded-lg mb-3">
                {wrongMsg}
              </p>
            )}

            <div className="space-y-2.5 text-left">
              <button
                type="button"
                onClick={() => handleAnswer(true)}
                className="w-full p-3.5 rounded-xl border-2 border-rose-200 hover:border-rose-500 hover:bg-rose-50 font-semibold text-sm text-gray-800 transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Moi, Henintsoa évidemment ! 👑</span>
                <Sparkles className="w-4 h-4 text-rose-500" />
              </button>
              <button
                type="button"
                onClick={() => handleAnswer(false)}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 font-medium text-sm text-gray-600 transition-all cursor-pointer"
              >
                La voisine du dessus
              </button>
              <button
                type="button"
                onClick={() => handleAnswer(true)}
                className="w-full p-3.5 rounded-xl border-2 border-amber-200 hover:border-amber-500 hover:bg-amber-50 font-semibold text-sm text-gray-800 transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Henintsoa, et je mérite un double massage 🔥</span>
                <Heart className="w-4 h-4 text-amber-500" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Modal de personnalisation : Bons, Mots doux & Photos
 */
const CustomizeModal = ({
  isOpen,
  onClose,
  onAddCoupon,
  petitMot,
  onSavePetitMot,
  loveNote,
  onSaveLoveNote,
  ellePhoto,
  onSaveEllePhoto,
  galleryPhotos,
  onUpdateGalleryCaption,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Coquin");
  const [emoji, setEmoji] = useState("🔥");
  const [petitMotDraft, setPetitMotDraft] = useState(petitMot);
  const [noteDraft, setNoteDraft] = useState(loveNote);
  const [elleCaptionDraft, setElleCaptionDraft] = useState(ellePhoto.caption);
  const [elleSrcDraft, setElleSrcDraft] = useState(ellePhoto.src);
  const [activeTab, setActiveTab] = useState("coupon");

  useEffect(() => {
    setPetitMotDraft(petitMot);
    setNoteDraft(loveNote);
    setElleCaptionDraft(ellePhoto.caption);
    setElleSrcDraft(ellePhoto.src);
  }, [petitMot, loveNote, ellePhoto, isOpen]);

  if (!isOpen) return null;

  const emojiChoices = [
    "🔥",
    "💋",
    "❤️",
    "🍾",
    "💆‍♀️",
    "🍫",
    "🌙",
    "🎲",
    "👑",
    "✨",
  ];

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const paletteMap = {
      Coquin: {
        color: "from-rose-500 to-red-600",
        bgLight: "bg-rose-50",
        borderLight: "border-rose-200",
      },
      Romantique: {
        color: "from-pink-500 to-rose-500",
        bgLight: "bg-pink-50",
        borderLight: "border-pink-200",
      },
      Amusant: {
        color: "from-amber-400 to-orange-500",
        bgLight: "bg-amber-50",
        borderLight: "border-amber-200",
      },
    };

    const style = paletteMap[category] || paletteMap.Romantique;

    onAddCoupon({
      id: `custom-${Date.now()}`,
      category,
      title: title.trim(),
      description: description.trim(),
      emoji,
      ...style,
      scratched: false,
      claimed: false,
      locked: false,
    });

    setTitle("");
    setDescription("");
    onClose();
  };

  const handleNotesSubmit = (e) => {
    e.preventDefault();
    onSavePetitMot(petitMotDraft);
    onSaveLoveNote(noteDraft);
    onClose();
  };

  const handlePhotoSubmit = (e) => {
    e.preventDefault();
    const cleanedSrc = elleSrcDraft.trim() || getPhotoUrl("elle.jpeg");
    onSaveEllePhoto({
      ...ellePhoto,
      src: cleanedSrc,
      candidates: [
        cleanedSrc,
        getPhotoUrl("elle.jpeg"),
        getPhotoUrl("elle.jpg"),
      ],
      caption: elleCaptionDraft.trim() || ellePhoto.caption,
    });
    onClose();
  };

  const handleLocalFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setElleSrcDraft(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-amber-200 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-extrabold text-gray-900 mb-1">
          Atelier Secret du Copain ✍️
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          Personnalise les bons, les mots doux ou les photos de votre histoire.
        </p>

        <div className="flex gap-1.5 p-1 bg-rose-50 rounded-xl mb-5">
          {[
            { id: "coupon", label: "+ Bon" },
            { id: "letter", label: "💌 Mots doux" },
            { id: "photos", label: "📸 Photos" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-white text-rose-600 shadow-sm"
                  : "text-gray-600 hover:text-rose-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "coupon" && (
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Catégorie
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Coquin", "Romantique", "Amusant"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      category === cat
                        ? "border-rose-500 bg-rose-50 text-rose-700"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Icône du bon
              </label>
              <div className="flex flex-wrap gap-2">
                {emojiChoices.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmoji(em)}
                    className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center border transition-all cursor-pointer ${
                      emoji === em
                        ? "border-rose-500 bg-rose-100 scale-110"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Titre du bon
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Bon pour une escapade surprise ce week-end"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Description détaillée
              </label>
              <textarea
                rows={3}
                required
                placeholder="Décris ce que tu promets à Henintsoa..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-sm shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              Ajouter ce bon à gratter ✨
            </button>
          </form>
        )}

        {activeTab === "letter" && (
          <form onSubmit={handleNotesSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Petit mot pour elle (avec photo elle.jpeg)
              </label>
              <textarea
                rows={4}
                required
                value={petitMotDraft}
                onChange={(e) => setPetitMotDraft(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Mot final en bas de page
              </label>
              <textarea
                rows={4}
                required
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm leading-relaxed"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold text-sm shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              Enregistrer les mots doux 💌
            </button>
          </form>
        )}

        {activeTab === "photos" && (
          <div className="space-y-4">
            <form
              onSubmit={handlePhotoSubmit}
              className="space-y-3 bg-rose-50/60 p-4 rounded-2xl border border-rose-100"
            >
              <p className="text-xs font-extrabold text-rose-800 uppercase">
                Photo « Petit mot pour toi » (/photos/elle.jpeg)
              </p>
              <input
                type="text"
                value={elleSrcDraft}
                onChange={(e) => setElleSrcDraft(e.target.value)}
                placeholder="/photos/elle.jpeg"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs"
              />
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-rose-700 bg-white px-3 py-1.5 rounded-lg border border-rose-200 cursor-pointer hover:bg-rose-50">
                  Choisir un fichier local
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLocalFilePick}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-gray-500">
                  Dossier : public/photos/
                </span>
              </div>
              <input
                type="text"
                value={elleCaptionDraft}
                onChange={(e) => setElleCaptionDraft(e.target.value)}
                placeholder="Légende sous la photo d'Henintsoa"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-xs shadow-sm cursor-pointer"
              >
                Mettre à jour la photo d’Henintsoa
              </button>
            </form>

            <div className="space-y-2">
              <p className="text-xs font-extrabold text-gray-700 uppercase">
                Légendes de la galerie (« Nous, fous rires & romantique »)
              </p>
              {galleryPhotos.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-2.5 rounded-xl border border-gray-200"
                >
                  <div className="text-[11px] font-bold text-rose-700 mb-1">
                    {item.title} ({item.id})
                  </div>
                  <input
                    type="text"
                    value={item.caption}
                    onChange={(e) =>
                      onUpdateGalleryCaption(item.id, e.target.value)
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-700"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Application Principale : Carte Cadeau Romantique & Coquine pour Henintsoa
 */
export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isOpeningAnim, setIsOpeningAnim] = useState(false);

  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem("henintsoa_gift_coupons_v2");
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [petitMot, setPetitMot] = useState(() => {
    try {
      return (
        localStorage.getItem("henintsoa_petit_mot_v4") || INITIAL_PETIT_MOT
      );
    } catch {
      return INITIAL_PETIT_MOT;
    }
  });

  const [loveNote, setLoveNote] = useState(() => {
    try {
      return (
        localStorage.getItem("henintsoa_love_note_v4") || INITIAL_LOVE_NOTE
      );
    } catch {
      return INITIAL_LOVE_NOTE;
    }
  });

  const [ellePhoto, setEllePhoto] = useState(INITIAL_PHOTOS.elle);
  const [galleryPhotos, setGalleryPhotos] = useState(INITIAL_PHOTOS.gallery);

  const [filter, setFilter] = useState("Tous");
  const [celebratingCoupon, setCelebratingCoupon] = useState(null);
  const [isChallengeOpen, setIsChallengeOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        "henintsoa_gift_coupons_v2",
        JSON.stringify(coupons),
      );
    } catch (e) {
      console.error("Erreur sauvegarde coupons:", e);
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem("henintsoa_petit_mot_v4", petitMot);
      localStorage.setItem("henintsoa_love_note_v4", loveNote);
    } catch (e) {
      console.error("Erreur sauvegarde notes:", e);
    }
  }, [petitMot, loveNote]);

  const handleOpenGift = () => {
    setIsOpeningAnim(true);
    setTimeout(() => {
      setIsOpened(true);
      setIsOpeningAnim(false);
    }, 650);
  };

  const handleRevealCoupon = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, scratched: true } : c)),
    );
  };

  const handleClaimCoupon = (coupon) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === coupon.id ? { ...c, claimed: true } : c)),
    );
    setCelebratingCoupon(coupon);
  };

  const handleUnlockSecret = () => {
    setCoupons((prev) =>
      prev.map((c) => (c.locked ? { ...c, locked: false } : c)),
    );
    setIsChallengeOpen(false);
  };

  const handleAddCoupon = (newCoupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  const handleUpdateGalleryCaption = (id, newCaption) => {
    setGalleryPhotos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, caption: newCaption } : item,
      ),
    );
  };

  const handleResetAll = () => {
    setCoupons(INITIAL_COUPONS);
    setPetitMot(INITIAL_PETIT_MOT);
    setLoveNote(INITIAL_LOVE_NOTE);
    setEllePhoto(INITIAL_PHOTOS.elle);
    setGalleryPhotos(INITIAL_PHOTOS.gallery);
    setShowResetConfirm(false);
  };

  const filteredCoupons =
    filter === "Tous"
      ? coupons
      : coupons.filter((c) =>
          c.category.toLowerCase().includes(filter.toLowerCase()),
        );

  const revealedCount = coupons.filter((c) => c.scratched).length;
  const claimedCount = coupons.filter((c) => c.claimed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFDF9] via-rose-50/70 to-amber-50/80 text-gray-800 font-sans selection:bg-rose-200 selection:text-rose-900">
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes heartFall {
          0% { transform: translateY(-10vh) rotate(0deg) scale(0.8); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg) scale(1.2); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 24px rgba(244, 63, 94, 0.32); }
          50% { box-shadow: 0 0 42px rgba(217, 119, 6, 0.45); }
        }
        .animate-float { animation: floatSlow 4s ease-in-out infinite; }
        .animate-heartFall { animation: heartFall linear forwards; }
        .animate-glow { animation: pulseGlow 3s infinite; }
      `}</style>

      {!isOpened ? (
        <div
          className={`transition-all duration-700 ${
            isOpeningAnim ? "scale-105 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <BirthdayCandleScreen
            onCompleteWish={handleOpenGift}
            onOpenCustomize={() => setIsCustomizeOpen(true)}
            ellePhoto={ellePhoto}
          />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* En-tête */}
          <header className="bg-[#FFFDF9]/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-lg border border-amber-200/80 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
                <Cake className="w-4 h-4 text-amber-600" />
                <span>Joyeux Anniversaire Henintsoa</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Ton Petit Mot, Nos Souvenirs & Tes Bons ✨
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Savoure nos photos puis gratte tes cartes cadeaux pour réclamer
                tes surprises !
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-center">
                <span className="block text-lg font-extrabold text-rose-600">
                  {revealedCount}/{coupons.length}
                </span>
                <span className="text-[11px] font-semibold text-gray-500 uppercase">
                  Grattés
                </span>
              </div>

              <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <span className="block text-lg font-extrabold text-amber-700">
                  {claimedCount}/{coupons.length}
                </span>
                <span className="text-[11px] font-semibold text-gray-500 uppercase">
                  Réclamés
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="px-4 py-3 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-400" />
                <span>Personnaliser</span>
              </button>
            </div>
          </header>

          {/* 1. Carte dédiée : Petit mot pour elle (/photos/elle.jpeg) */}
          <PetitMotCard
            ellePhoto={ellePhoto}
            petitMot={petitMot}
            onEdit={() => setIsCustomizeOpen(true)}
          />

          {/* 2. Carte dédiée : Nous, nos fous rires & moments romantiques */}
          <NousMomentsCard
            galleryPhotos={galleryPhotos}
            onEdit={() => setIsCustomizeOpen(true)}
          />

          {/* 3. Bons cadeaux à gratter */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: "Tous", icon: "✨" },
                { label: "Coquin", icon: "🔥" },
                { label: "Romantique", icon: "🌹" },
                { label: "Amusant", icon: "👑" },
              ].map((tab) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setFilter(tab.label)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    filter === tab.label
                      ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md"
                      : "bg-[#FFFDF9] text-gray-600 hover:bg-rose-50 border border-amber-200/70"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsOpened(false)}
              className="text-xs font-semibold text-gray-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
            >
              <Cake className="w-3.5 h-3.5" />
              <span>Revenir souffler les bougies</span>
            </button>
          </div>

          <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCoupons.map((coupon) => (
              <ScratchCard
                key={coupon.id}
                coupon={coupon}
                onReveal={handleRevealCoupon}
                onClaim={handleClaimCoupon}
                onUnlockRequest={() => setIsChallengeOpen(true)}
              />
            ))}
          </main>

          {/* Mot final */}
          <section className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 rounded-3xl p-1 shadow-xl mb-8">
            <div className="bg-[#FFFDF9] rounded-[1.4rem] p-6 sm:p-8 relative">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Heart className="w-5 h-5 fill-rose-500" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                      Un dernier mot pour toi
                    </h2>
                    <p className="text-xs text-gray-500">
                      À relire quand tu veux
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCustomizeOpen(true)}
                  className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Modifier ce message"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-5 text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line italic">
                {loveNote}
              </div>
            </div>
          </section>

          <footer className="text-center pb-6">
            {!showResetConfirm ? (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Remettre les cartes à gratter à zéro</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-3 bg-[#FFFDF9] px-4 py-2 rounded-full shadow border border-rose-200 text-xs">
                <span className="font-medium text-gray-700">
                  Tout réinitialiser ?
                </span>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Oui, regratter !
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="font-medium text-gray-500 hover:underline cursor-pointer"
                >
                  Annuler
                </button>
              </div>
            )}
          </footer>
        </div>
      )}

      <CelebrationOverlay
        activeCoupon={celebratingCoupon}
        onClose={() => setCelebratingCoupon(null)}
      />

      <LoveChallengeModal
        isOpen={isChallengeOpen}
        onClose={() => setIsChallengeOpen(false)}
        onSuccess={handleUnlockSecret}
      />

      <CustomizeModal
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        onAddCoupon={handleAddCoupon}
        petitMot={petitMot}
        onSavePetitMot={setPetitMot}
        loveNote={loveNote}
        onSaveLoveNote={setLoveNote}
        ellePhoto={ellePhoto}
        onSaveEllePhoto={setEllePhoto}
        galleryPhotos={galleryPhotos}
        onUpdateGalleryCaption={handleUpdateGalleryCaption}
      />
    </div>
  );
}
