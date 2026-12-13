import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Heart,
  Gift,
  Sparkles,
  Flame,
  Coffee,
  Utensils,
  Crown,
  Lock,
  Unlock,
  Plus,
  Edit3,
  Check,
  X,
  RotateCcw,
  Star,
  Smile,
  Send,
  Eye,
  Settings,
  Music,
  Award,
  Cake,
  PartyPopper,
  Zap,
  Trophy,
  ChevronRight,
  HelpCircle,
  FastForward,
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
    locked: true, // Déblocable via le mini-défi d'amour
  },
];

const INITIAL_LOVE_NOTE = `Joyeux Anniversaire ma chère Henintsoa ! 🎂❤️\n\nChaque jour à tes côtés est un cadeau, mais aujourd'hui c'est TA journée et j'avais envie de te gâter comme une reine. Que tu aies envie de tendresse, de rires ou d'une soirée un peu plus pimentée, pioche dans ces bons quand tu le souhaites.\n\nJe t'aime à la folie ❤️`;

const INITIAL_QUIZ = [
  {
    question: "Quel est le programme parfait pour fêter ton anniversaire ?",
    options: [
      {
        text: "Un date dans le resto de mon choix comme notre un an 🥂",
        reaction: "Exactement ! Prépare ta plus belle tenue 😘",
      },
      {
        text: "Une soirée coquine où je décide de tout 🔥",
        reaction: "J’aime beaucoup cette réponse… validation immédiate ! 😈",
      },
      {
        text: "Les deux à la suite, sans limite ! 👑",
        reaction: "La meilleure réponse possible ! Tu mérites tout ❤️",
      },
    ],
  },
  {
    question: "Qui est la plus belle femme du monde aujourd’hui ?",
    options: [
      {
        text: "Henintsoa (moi, évidemment !) ✨",
        reaction: "100% vrai, aujourd’hui et tous les autres jours 😍",
      },
      {
        text: "La fille d’anniversaire qui lit cet écran 🎂",
        reaction: "Ouiii, celle qui fait battre mon cœur ! 💓",
      },
    ],
  },
];

/**
 * Parcours de 4 Mini-Jeux d'Anniversaire pour débloquer les cartes cadeaux
 */
const BirthdayMiniGames = ({
  onCompleteAll,
  quizQuestions,
  onOpenCustomize,
}) => {
  const [step, setStep] = useState(0); // 0: Accueil + Bougies, 1: Attrape-Cœurs, 2: Quiz & Bouton Fuyant, 3: Machine à Sous VIP

  // --- État Mini-Jeu 1 : Souffler les bougies ---
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [wishMade, setWishMade] = useState(false);

  // --- État Mini-Jeu 2 : Attrape 8 cœurs volants ---
  const [caughtHearts, setCaughtHearts] = useState(0);
  const [floatingTargets, setFloatingTargets] = useState([]);
  const [bombMessage, setBombMessage] = useState("");

  // --- État Mini-Jeu 3 : Quiz & Bouton "Non" qui s'enfuit ---
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [runawayPos, setRunawayPos] = useState({ x: 0, y: 0 });
  const [runawayCount, setRunawayCount] = useState(0);

  // --- État Mini-Jeu 4 : Machine à sous VIP d'anniversaire ---
  const [slots, setSlots] = useState(["🎂", "❤️", "🔥"]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [jackpotWon, setJackpotWon] = useState(false);

  // Logique Mini-Jeu 1 : Éteindre une bougie
  const blowCandle = (index) => {
    if (!candles[index]) return;
    const updated = [...candles];
    updated[index] = false;
    setCandles(updated);

    if (updated.every((lit) => !lit)) {
      setWishMade(true);
    }
  };

  // Logique Mini-Jeu 2 : Génération périodique de cœurs et pièges taquins
  useEffect(() => {
    if (step !== 1) return;

    const spawnItem = () => {
      const isTease = Math.random() < 0.25;
      const newItem = {
        id: Date.now() + Math.random(),
        left: 10 + Math.random() * 76,
        top: 12 + Math.random() * 68,
        emoji: isTease
          ? "🥦"
          : ["💖", "💋", "💘", "🎂", "🌹"][Math.floor(Math.random() * 5)],
        isTease,
      };
      setFloatingTargets((prev) => [...prev.slice(-6), newItem]);
    };

    spawnItem();
    const interval = setInterval(spawnItem, 850);
    return () => clearInterval(interval);
  }, [step]);

  const handleTapTarget = (item) => {
    setFloatingTargets((prev) => prev.filter((t) => t.id !== item.id));
    if (item.isTease) {
      setBombMessage(
        "Beurk un brocoli ! Attrape plutôt les cœurs et les bisous 😘",
      );
      setTimeout(() => setBombMessage(""), 1800);
      return;
    }
    setCaughtHearts((prev) => {
      const next = prev + 1;
      if (next >= 8) {
        setTimeout(() => setStep(2), 500);
      }
      return next;
    });
  };

  // Logique Mini-Jeu 3 : Bouton fuyant & Quiz
  const moveRunawayButton = () => {
    const randomX = (Math.random() - 0.5) * 180;
    const randomY = (Math.random() - 0.5) * 90;
    setRunawayPos({ x: randomX, y: randomY });
    setRunawayCount((c) => c + 1);
  };

  const handleQuizOption = (reaction) => {
    setQuizFeedback(reaction);
    setTimeout(() => {
      setQuizFeedback("");
      if (quizIdx + 1 < quizQuestions.length) {
        setQuizIdx(quizIdx + 1);
      } else {
        setStep(3);
      }
    }, 1300);
  };

  // Logique Mini-Jeu 4 : Lancer la machine à sous
  const handleSpinSlots = () => {
    if (isSpinning || jackpotWon) return;
    setIsSpinning(true);
    const symbols = ["🎂", "🔥", "💋", "👑", "🥂", "💎"];
    let ticks = 0;

    const spinTimer = setInterval(() => {
      ticks++;
      setSlots([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
      ]);

      if (ticks >= 14) {
        clearInterval(spinTimer);
        setIsSpinning(false);
        const nextSpin = spinCount + 1;
        setSpinCount(nextSpin);

        // Jackpot garanti au 2ème essai (ou dès le 1er avec 50% de chance)
        if (nextSpin >= 2 || Math.random() > 0.5) {
          setSlots(["👑", "🎂", "🔥"]);
          setJackpotWon(true);
        }
      }
    }, 85);
  };

  const gamesMeta = [
    { label: "1. Bougies", icon: "🕯️" },
    { label: "2. Cœurs", icon: "💘" },
    { label: "3. Quiz", icon: "🧠" },
    { label: "4. Jackpot", icon: "🎰" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Ballons et confettis festifs en arrière-plan */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute top-8 left-[6%] text-4xl opacity-40 animate-float">
          🎈
        </span>
        <span
          className="absolute top-16 right-[8%] text-4xl opacity-40 animate-float"
          style={{ animationDelay: "0.8s" }}
        >
          🎂
        </span>
        <span
          className="absolute bottom-14 left-[10%] text-4xl opacity-35 animate-float"
          style={{ animationDelay: "1.4s" }}
        >
          🎉
        </span>
        <span
          className="absolute bottom-20 right-[10%] text-4xl opacity-35 animate-float"
          style={{ animationDelay: "0.4s" }}
        >
          💖
        </span>
        <span
          className="absolute top-1/2 left-[4%] text-3xl opacity-25 animate-float"
          style={{ animationDelay: "1.9s" }}
        >
          ✨
        </span>
        <span
          className="absolute top-1/3 right-[5%] text-3xl opacity-25 animate-float"
          style={{ animationDelay: "1.1s" }}
        >
          🥂
        </span>
      </div>

      {/* Barre supérieure discrète : Personnaliser ou Passer les jeux */}
      <div className="w-full max-w-xl flex items-center justify-between mb-3 px-1 z-10">
        <button
          onClick={onOpenCustomize}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700/80 hover:text-rose-700 bg-white/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-rose-200/70 shadow-sm cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Personnaliser</span>
        </button>

        <button
          onClick={onCompleteAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-rose-600 bg-white/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-gray-200/70 shadow-sm cursor-pointer"
          title="Accéder directement aux cartes cadeaux"
        >
          <span>Passer aux cadeaux</span>
          <FastForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Carte principale d'anniversaire & mini-jeux */}
      <div className="max-w-xl w-full bg-white/95 backdrop-blur-md rounded-[2rem] p-6 sm:p-9 text-center shadow-2xl border-2 border-rose-200/90 relative z-10">
        {/* Badge Joyeux Anniversaire */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-100 via-pink-100 to-amber-100 text-rose-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3 border border-rose-200">
          <PartyPopper className="w-4 h-4 text-amber-500" />
          <span>Joyeux Anniversaire Henintsoa !</span>
          <Cake className="w-4 h-4 text-rose-500" />
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
          Bon Anniversaire{" "}
          <span className="bg-gradient-to-r from-rose-600 via-red-500 to-amber-500 bg-clip-text text-transparent">
            mon amour
          </span>{" "}
          🎂💖
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 mb-5 max-w-md mx-auto">
          Avant d’ouvrir ton coffret rempli de bons romantiques et coquins,
          réussis ces{" "}
          <span className="font-bold text-rose-600">
            4 mini-défis d’anniversaire
          </span>{" "}
          !
        </p>

        {/* Barre de progression des 4 mini-jeux */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {gamesMeta.map((g, i) => {
            const isDone = i < step;
            const isCurrent = i === step;
            return (
              <div
                key={g.label}
                className={`py-2 px-1.5 rounded-xl border text-center transition-all ${
                  isDone
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : isCurrent
                      ? "bg-rose-50 border-rose-400 text-rose-700 shadow-sm scale-[1.03]"
                      : "bg-gray-50 border-gray-200 text-gray-400"
                }`}
              >
                <div className="text-base leading-none mb-1">
                  {isDone ? "✅" : g.icon}
                </div>
                <div className="text-[10px] sm:text-xs font-bold truncate">
                  {g.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* =======================================================
            MINI-JEU 1 : SOUFFLE TES BOUGIES D'ANNIVERSAIRE
           ======================================================= */}
        {step === 0 && (
          <div className="bg-gradient-to-b from-rose-50/80 to-amber-50/70 rounded-2xl p-5 sm:p-6 border border-rose-100">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 mb-1">
              Défi 1 : Fais un vœu & souffle tes bougies ! 🕯️
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-5">
              Touche chaque flamme pour souffler toutes les bougies de ton
              gâteau d’anniversaire.
            </p>

            {/* Gâteau d'anniversaire interactif */}
            <div className="relative max-w-xs mx-auto pt-6 pb-2">
              {/* Rangée des 5 bougies */}
              <div className="flex justify-center items-end gap-4 sm:gap-5 mb-1">
                {candles.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => blowCandle(idx)}
                    className="group flex flex-col items-center focus:outline-none cursor-pointer p-1"
                    aria-label={`Souffler la bougie ${idx + 1}`}
                  >
                    {/* Flamme animée ou fumée */}
                    <div className="h-8 flex items-center justify-center">
                      {isLit ? (
                        <span className="text-2xl animate-bounce group-hover:scale-125 transition-transform select-none">
                          🔥
                        </span>
                      ) : (
                        <span className="text-lg opacity-60 select-none">
                          💨
                        </span>
                      )}
                    </div>
                    {/* Corps de la bougie */}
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
              <div className="w-52 h-10 mx-auto bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 rounded-t-2xl border-b-4 border-rose-400 flex items-center justify-center shadow-sm">
                <span className="text-xs font-extrabold text-rose-800 tracking-wider">
                  ✨ HENINTSOA ✨
                </span>
              </div>
              <div className="w-64 h-12 mx-auto bg-gradient-to-r from-rose-500 via-red-500 to-rose-500 rounded-t-xl rounded-b-2xl shadow-md flex items-center justify-around px-4">
                <span>🍓</span>
                <span>💖</span>
                <span>🍓</span>
              </div>
            </div>

            {wishMade ? (
              <div className="mt-5 animate-fadeIn">
                <p className="text-sm font-bold text-emerald-700 mb-3">
                  🎉 Vœu enregistré ! Que tous tes désirs se réalisent cette
                  année !
                </p>
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Passer au Défi 2</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <p className="text-xs font-semibold text-rose-500 mt-4">
                Il reste {candles.filter(Boolean).length} bougie(s) allumée(s) !
              </p>
            )}
          </div>
        )}

        {/* =======================================================
            MINI-JEU 2 : ATTRAPE LES CŒURS VOLANTS
           ======================================================= */}
        {step === 1 && (
          <div className="bg-gradient-to-b from-pink-50 to-rose-50 rounded-2xl p-5 border border-rose-200">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                Défi 2 : Attrape 8 cœurs & bisous ! 💘
              </h2>
              <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
                {caughtHearts} / 8
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Touche vite les cœurs qui apparaissent (évite les brocolis 🥦) !
            </p>

            {bombMessage && (
              <div className="text-xs font-bold text-amber-800 bg-amber-100 py-1.5 px-3 rounded-lg mb-2">
                {bombMessage}
              </div>
            )}

            {/* Arène interactive */}
            <div className="relative w-full h-56 bg-white rounded-2xl border-2 border-dashed border-rose-200 overflow-hidden select-none">
              {floatingTargets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTapTarget(item)}
                  style={{ left: `${item.left}%`, top: `${item.top}%` }}
                  className="absolute text-3xl sm:text-4xl transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 active:scale-90 transition-transform animate-bounce cursor-pointer p-2"
                >
                  {item.emoji}
                </button>
              ))}
              {floatingTargets.length === 0 && (
                <div className="h-full flex items-center justify-center text-xs text-gray-400">
                  Prépare tes doigts…
                </div>
              )}
            </div>
          </div>
        )}

        {/* =======================================================
            MINI-JEU 3 : QUIZ DE NOUS DEUX + BOUTON FUYANT
           ======================================================= */}
        {step === 2 && (
          <div className="bg-gradient-to-b from-amber-50/80 to-rose-50/80 rounded-2xl p-5 sm:p-6 border border-amber-200">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-2">
              Défi 3 : Le Quiz de Nous Deux ({quizIdx + 1}/
              {quizQuestions.length})
            </span>

            <h2 className="text-lg font-extrabold text-gray-900 mb-4">
              {quizQuestions[quizIdx]?.question}
            </h2>

            {quizFeedback ? (
              <div className="py-6 px-4 bg-white rounded-2xl border border-rose-200 shadow-sm animate-fadeIn">
                <p className="text-base font-bold text-rose-600">
                  {quizFeedback}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 text-left">
                {quizQuestions[quizIdx]?.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuizOption(opt.reaction)}
                    className="w-full p-3.5 rounded-xl bg-white border-2 border-rose-100 hover:border-rose-500 hover:bg-rose-50 text-sm font-semibold text-gray-800 transition-all flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span>{opt.text}</span>
                    <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                  </button>
                ))}

                {/* Bouton piège taquin qui s'enfuit quand on essaie de le toucher */}
                <div className="pt-3 flex justify-center relative h-12">
                  <button
                    type="button"
                    onMouseEnter={moveRunawayButton}
                    onClick={moveRunawayButton}
                    style={{
                      transform: `translate(${runawayPos.x}px, ${runawayPos.y}px)`,
                    }}
                    className="px-4 py-2 rounded-xl bg-gray-200 text-gray-500 text-xs font-semibold transition-transform duration-200 cursor-pointer select-none"
                  >
                    {runawayCount === 0
                      ? "Je ne veux pas de cadeaux 🙈"
                      : runawayCount < 3
                        ? "Raté ! Trop lente 😜"
                        : "Impossible de cliquer ici 😂"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =======================================================
            MINI-JEU 4 : MACHINE À SOUS VIP D'ANNIVERSAIRE
           ======================================================= */}
        {step === 3 && (
          <div className="bg-gradient-to-br from-rose-900 via-red-900 to-amber-900 text-white rounded-2xl p-6 border-2 border-amber-400/60 shadow-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300 mb-2">
              <Trophy className="w-4 h-4" />
              <span>Dernier Défi : Le Jackpot VIP</span>
            </span>

            <h2 className="text-xl font-extrabold mb-2">
              Lance la Roue d’Anniversaire ! 🎰🔥
            </h2>
            <p className="text-xs text-rose-100 mb-5">
              Aligne les symboles porte-bonheur pour déverrouiller ton coffret
              de cartes à gratter !
            </p>

            {/* Rouleaux de la machine à sous */}
            <div className="flex justify-center gap-3 sm:gap-4 mb-6">
              {slots.map((symbol, idx) => (
                <div
                  key={idx}
                  className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-white text-4xl sm:text-5xl flex items-center justify-center shadow-inner border-4 border-amber-400 select-none"
                >
                  <span className={isSpinning ? "animate-pulse" : ""}>
                    {symbol}
                  </span>
                </div>
              ))}
            </div>

            {!jackpotWon ? (
              <button
                type="button"
                onClick={handleSpinSlots}
                disabled={isSpinning}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-rose-500 text-gray-950 font-extrabold text-sm sm:text-base shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
              >
                {isSpinning ? "Ça tourne… 🍀" : "Tirer le levier ! 🎰"}
              </button>
            ) : (
              <div className="animate-fadeIn">
                <p className="text-sm sm:text-base font-extrabold text-amber-300 mb-4">
                  🎉 JACKPOT ROYAL ! Tous tes cadeaux sont débloqués ! 🎉
                </p>
                <button
                  type="button"
                  onClick={onCompleteAll}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-extrabold text-base shadow-2xl animate-glow hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Gift className="w-5 h-5" />
                  <span>Ouvrir mes cartes cadeaux ! 🎁</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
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

  // Initialisation du calque doré/rosé à gratter sur le canvas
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

    // Dégradé métallique doré / rose gold
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#f43f5e");
    gradient.addColorStop(0.5, "#fb7185");
    gradient.addColorStop(1, "#d97706");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Motifs décoratifs subtils sur le calque à gratter
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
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

    // Texte indicatif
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
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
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

  // Calcul du pourcentage gratté
  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    const totalPixels = pixels.length / 4;

    // Échantillonnage tous les 16 pixels pour la fluidité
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

  // Effacer la zone sous le curseur ou le doigt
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
      className={`relative rounded-2xl border-2 ${coupon.borderLight} bg-white shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[250px]`}
    >
      {/* Contenu révélé du bon */}
      <div
        className={`p-5 flex-1 flex flex-col justify-between ${coupon.bgLight}/40`}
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

        <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          {coupon.claimed ? (
            <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm flex items-center justify-center gap-2">
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Bon réclamé par Henintsoa !</span>
            </div>
          ) : (
            <button
              onClick={() => onClaim(coupon)}
              className={`w-full py-2.5 px-4 rounded-xl bg-gradient-to-r ${coupon.color} text-white font-semibold text-sm shadow-md hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer`}
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Réclamer ce bon</span>
            </button>
          )}
        </div>
      </div>

      {/* État Verrouillé (Mini-défi requis) */}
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
            onClick={onUnlockRequest}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Relever le défi</span>
          </button>
        </div>
      )}

      {/* Couche Canvas à gratter */}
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
          {/* Bouton discret d'aide si l'utilisateur préfère cliquer */}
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
 * Explosion de cœurs et confettis lors de la validation d'un bon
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
      {/* Pluie de cœurs */}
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

      {/* Carte de confirmation */}
      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border-2 border-rose-200 transform transition-all">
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

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-md hover:opacity-95 transition-all cursor-pointer"
          >
            Trop hâte ! ❤️
          </button>
        </div>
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
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-rose-200 relative">
        <button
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

            {/* Barre de progression */}
            <div className="w-full h-4 bg-rose-100 rounded-full overflow-hidden mb-6 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 rounded-full transition-all duration-200"
                style={{ width: `${loveScore}%` }}
              />
            </div>

            <button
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
                onClick={() => handleAnswer(true)}
                className="w-full p-3.5 rounded-xl border-2 border-rose-200 hover:border-rose-500 hover:bg-rose-50 font-semibold text-sm text-gray-800 transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Moi, Henintsoa évidemment ! 👑</span>
                <Sparkles className="w-4 h-4 text-rose-500" />
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="w-full p-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 font-medium text-sm text-gray-600 transition-all cursor-pointer"
              >
                La voisine du dessus
              </button>
              <button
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
 * Modal de personnalisation pour ajouter un bon ou éditer le mot doux final
 */
const CustomizeModal = ({
  isOpen,
  onClose,
  onAddCoupon,
  loveNote,
  onSaveLoveNote,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Coquin");
  const [emoji, setEmoji] = useState("🔥");
  const [noteDraft, setNoteDraft] = useState(loveNote);
  const [activeTab, setActiveTab] = useState("coupon");

  useEffect(() => {
    setNoteDraft(loveNote);
  }, [loveNote, isOpen]);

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

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    onSaveLoveNote(noteDraft);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-rose-100 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-extrabold text-gray-900 mb-1">
          Atelier Secret du Copain ✍️
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          Ajoute un bon sur mesure à gratter ou modifie la lettre d’amour pour
          Henintsoa.
        </p>

        {/* Onglets */}
        <div className="flex gap-2 p-1 bg-rose-50 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => setActiveTab("coupon")}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "coupon"
                ? "bg-white text-rose-600 shadow-sm"
                : "text-gray-600 hover:text-rose-600"
            }`}
          >
            + Nouveau Bon à Gratter
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("letter")}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "letter"
                ? "bg-white text-rose-600 shadow-sm"
                : "text-gray-600 hover:text-rose-600"
            }`}
          >
            💌 Message Secret Final
          </button>
        </div>

        {activeTab === "coupon" ? (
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
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm"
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
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-sm shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              Ajouter ce bon à gratter ✨
            </button>
          </form>
        ) : (
          <form onSubmit={handleNoteSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Ta déclaration pour Henintsoa
              </label>
              <textarea
                rows={6}
                required
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-sm leading-relaxed"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold text-sm shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              Enregistrer le mot doux 💌
            </button>
          </form>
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
      const saved = localStorage.getItem("henintsoa_gift_coupons_v1");
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });
  const [loveNote, setLoveNote] = useState(() => {
    try {
      return (
        localStorage.getItem("henintsoa_love_note_v1") || INITIAL_LOVE_NOTE
      );
    } catch {
      return INITIAL_LOVE_NOTE;
    }
  });

  const [filter, setFilter] = useState("Tous");
  const [celebratingCoupon, setCelebratingCoupon] = useState(null);
  const [isChallengeOpen, setIsChallengeOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Sauvegarde automatique dans le navigateur
  useEffect(() => {
    try {
      localStorage.setItem(
        "henintsoa_gift_coupons_v1",
        JSON.stringify(coupons),
      );
    } catch (e) {
      console.error("Erreur sauvegarde coupons:", e);
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem("henintsoa_love_note_v1", loveNote);
    } catch (e) {
      console.error("Erreur sauvegarde note:", e);
    }
  }, [loveNote]);

  // Animation d'ouverture du coffret cadeau
  const handleOpenGift = () => {
    setIsOpeningAnim(true);
    setTimeout(() => {
      setIsOpened(true);
      setIsOpeningAnim(false);
    }, 750);
  };

  // Révéler un coupon gratté
  const handleRevealCoupon = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, scratched: true } : c)),
    );
  };

  // Réclamer un coupon
  const handleClaimCoupon = (coupon) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === coupon.id ? { ...c, claimed: true } : c)),
    );
    setCelebratingCoupon(coupon);
  };

  // Débloquer le coupon secret après réussite du défi
  const handleUnlockSecret = () => {
    setCoupons((prev) =>
      prev.map((c) => (c.locked ? { ...c, locked: false } : c)),
    );
    setIsChallengeOpen(false);
  };

  // Ajouter un bon personnalisé
  const handleAddCoupon = (newCoupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  // Réinitialiser tous les bons à gratter
  const handleResetAll = () => {
    setCoupons(INITIAL_COUPONS);
    setLoveNote(INITIAL_LOVE_NOTE);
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
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 text-gray-800 font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Styles d'animations personnalisées */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(4deg); }
        }
        @keyframes heartFall {
          0% { transform: translateY(-10vh) rotate(0deg) scale(0.8); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg) scale(1.2); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 25px rgba(244, 63, 94, 0.35); }
          50% { box-shadow: 0 0 45px rgba(251, 113, 133, 0.65); }
        }
        .animate-float { animation: floatSlow 4s ease-in-out infinite; }
        .animate-heartFall { animation: heartFall linear forwards; }
        .animate-glow { animation: pulseGlow 3s infinite; }
      `}</style>

      {/* =========================================================
          ÉCRAN 1 : JOYEUX ANNIVERSAIRE & MINI-JEUX INTERACTIFS
         ========================================================= */}
      {!isOpened ? (
        <div
          className={`transition-all duration-700 ${
            isOpeningAnim
              ? "scale-110 opacity-0 rotate-1"
              : "scale-100 opacity-100"
          }`}
        >
          <BirthdayMiniGames
            onCompleteAll={handleOpenGift}
            quizQuestions={INITIAL_QUIZ}
            onOpenCustomize={() => setIsCustomizeOpen(true)}
          />
        </div>
      ) : (
        /* =========================================================
           ÉCRAN 2 : TABLEAU DE BORD DES BONS D'AMOUR À GRATTER
           ========================================================= */
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* En-tête supérieur */}
          <header className="bg-white/85 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-lg border border-rose-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
                <Cake className="w-4 h-4 text-rose-500" />
                <span>Joyeux Anniversaire Henintsoa 🎂</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Tes Bons d’Amour & Désirs ✨
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Gratte chaque carte dorée pour découvrir ta surprise, puis
                clique sur{" "}
                <span className="font-semibold text-rose-600">
                  « Réclamer ce bon »
                </span>{" "}
                quand tu es prête !
              </p>
            </div>

            {/* Compteurs & Bouton d'édition */}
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
                <span className="block text-lg font-extrabold text-amber-600">
                  {claimedCount}/{coupons.length}
                </span>
                <span className="text-[11px] font-semibold text-gray-500 uppercase">
                  Réclamés
                </span>
              </div>

              <button
                onClick={() => setIsCustomizeOpen(true)}
                className="px-4 py-3 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                title="Ajouter un bon ou modifier le message"
              >
                <Plus className="w-4 h-4 text-amber-400" />
                <span>Personnaliser</span>
              </button>
            </div>
          </header>

          {/* Barre de filtres par humeur */}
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
                  onClick={() => setFilter(tab.label)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    filter === tab.label
                      ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md"
                      : "bg-white text-gray-600 hover:bg-rose-50 border border-rose-100"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsOpened(false)}
              className="text-xs font-semibold text-gray-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
            >
              <Cake className="w-3.5 h-3.5" />
              <span>Rejouer aux mini-jeux d’anniversaire</span>
            </button>
          </div>

          {/* Grille des cartes à gratter */}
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

          {/* Section Lettre d'amour finale */}
          <section className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 rounded-3xl p-1 shadow-xl mb-8">
            <div className="bg-white rounded-[1.4rem] p-6 sm:p-8 relative">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Heart className="w-5 h-5 fill-rose-500" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                      Un petit mot doux pour toi, Henintsoa
                    </h2>
                    <p className="text-xs text-gray-500">
                      À relire sans modération
                    </p>
                  </div>
                </div>

                <button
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

          {/* Pied de page avec option de réinitialisation */}
          <footer className="text-center pb-6">
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Remettre les cartes à gratter à zéro</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow border border-rose-200 text-xs">
                <span className="font-medium text-gray-700">
                  Tout réinitialiser ?
                </span>
                <button
                  onClick={handleResetAll}
                  className="font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Oui, regratter !
                </button>
                <button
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

      {/* Modals interactives */}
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
        loveNote={loveNote}
        onSaveLoveNote={setLoveNote}
      />
    </div>
  );
}
