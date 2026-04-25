import type {
  AdminOverview,
  Artist,
  PaymentMethod,
  Playlist,
  PremiumPlan,
  Track,
  UserProfile
} from "@/lib/types";

export const artists: Artist[] = [
  {
    id: "artist-1",
    slug: "meiway-heritage",
    name: "Meiway Heritage",
    location: "Grand-Bassam",
    monthlyListeners: 128000,
    style: "Tradi-moderne solaire et instrumentation live",
    tagline: "Une vibe elegante entre orchestre ivoirien et groove contemporain.",
    coverMood: { from: "#f97316", to: "#7c2d12", accent: "#f5c15d", motif: "percussions" }
  },
  {
    id: "artist-2",
    slug: "zouglou-essence",
    name: "Zouglou Essence",
    location: "Yopougon",
    monthlyListeners: 96000,
    style: "Zouglou rassembleur et refrains populaires",
    tagline: "Des chroniques du quotidien transformees en hymnes de quartier.",
    coverMood: { from: "#fb923c", to: "#111827", accent: "#fde68a", motif: "tissage" }
  },
  {
    id: "artist-3",
    slug: "djawara-soul",
    name: "Djawara Soul",
    location: "Bouake",
    monthlyListeners: 78000,
    style: "Afro-fusion mandingue et choeurs puissants",
    tagline: "Des textures modernes posees sur un coeur profondement local.",
    coverMood: { from: "#92400e", to: "#0f172a", accent: "#facc15", motif: "etoiles" }
  },
  {
    id: "artist-4",
    slug: "akoua-rhythm",
    name: "Akoua Rhythm",
    location: "Abidjan",
    monthlyListeners: 113000,
    style: "Coupé-décalé premium et hooks immediats",
    tagline: "Une energie de scene pensee pour le mobile, la fete et le replay.",
    coverMood: { from: "#ea580c", to: "#1f2937", accent: "#fef3c7", motif: "rayons" }
  },
  {
    id: "artist-5",
    slug: "bolo-famille",
    name: "Bolo Famille",
    location: "Daloa",
    monthlyListeners: 51000,
    style: "Bolo super chaleureux et harmonies familiales",
    tagline: "Un son identitaire qui garde l'ame des ceremonies et la cadence d'aujourd'hui.",
    coverMood: { from: "#f59e0b", to: "#3f3f46", accent: "#fff8f0", motif: "chevrons" }
  },
  {
    id: "artist-6",
    slug: "grace-kong",
    name: "Grace Kong",
    location: "Korhogo",
    monthlyListeners: 42000,
    style: "Gospel tradi et arrangements acoustiques",
    tagline: "Une voix rassembleuse au service du patrimoine et de l'emotion.",
    coverMood: { from: "#78350f", to: "#111827", accent: "#fbbf24", motif: "spirales" }
  }
];

export const tracks: Track[] = [
  {
    id: "track-1",
    slug: "abidjan-au-tam-tam",
    title: "Abidjan au Tam-Tam",
    artist: "Meiway Heritage",
    artistSlug: "meiway-heritage",
    genre: "Tradi-moderne",
    duration: "3:42",
    releaseDate: "2026-03-10",
    description: "Un titre de lancement qui melange cuivres, choeurs et pulsation urbaine.",
    plays: 245000,
    isPopular: true,
    isNew: true,
    playlistSlugs: ["abidjan-fusion", "soir-de-fete"],
    coverMood: { from: "#f97316", to: "#431407", accent: "#f5c15d", motif: "percussions" },
    streamUrl: "/api/stream/preview?freq=392"
  },
  {
    id: "track-2",
    slug: "voix-de-yopougon",
    title: "Voix de Yopougon",
    artist: "Zouglou Essence",
    artistSlug: "zouglou-essence",
    genre: "Zouglou",
    duration: "4:06",
    releaseDate: "2026-01-18",
    description: "Un refrain social et populaire pense pour la rue comme pour les plateformes.",
    plays: 198000,
    isPopular: true,
    isNew: false,
    playlistSlugs: ["paroles-de-rue"],
    coverMood: { from: "#fb923c", to: "#111827", accent: "#fde68a", motif: "tissage" },
    streamUrl: "/api/stream/preview?freq=330"
  },
  {
    id: "track-3",
    slug: "lagune-doree",
    title: "Lagune Doree",
    artist: "Djawara Soul",
    artistSlug: "djawara-soul",
    genre: "Afro-fusion",
    duration: "3:29",
    releaseDate: "2026-02-05",
    description: "Un morceau de transition premium avec guitare chaude et ambiance nocturne.",
    plays: 154000,
    isPopular: false,
    isNew: true,
    playlistSlugs: ["abidjan-fusion", "nuits-premium"],
    coverMood: { from: "#92400e", to: "#172554", accent: "#facc15", motif: "etoiles" },
    streamUrl: "/api/stream/preview?freq=415"
  },
  {
    id: "track-4",
    slug: "feu-de-cocody",
    title: "Feu de Cocody",
    artist: "Akoua Rhythm",
    artistSlug: "akoua-rhythm",
    genre: "Coupé-décalé",
    duration: "3:11",
    releaseDate: "2025-12-12",
    description: "Une energie dance premium, pensee pour les playlists tendances.",
    plays: 287000,
    isPopular: true,
    isNew: false,
    playlistSlugs: ["soir-de-fete"],
    coverMood: { from: "#ea580c", to: "#1f2937", accent: "#fef3c7", motif: "rayons" },
    streamUrl: "/api/stream/preview?freq=523"
  },
  {
    id: "track-5",
    slug: "retour-au-village",
    title: "Retour au Village",
    artist: "Bolo Famille",
    artistSlug: "bolo-famille",
    genre: "Bolo super",
    duration: "4:19",
    releaseDate: "2026-03-26",
    description: "Une chanson sentimentale qui valorise la transmission et les racines.",
    plays: 84000,
    isPopular: false,
    isNew: true,
    playlistSlugs: ["racines-ivoire"],
    coverMood: { from: "#f59e0b", to: "#3f3f46", accent: "#fff8f0", motif: "chevrons" },
    streamUrl: "/api/stream/preview?freq=294"
  },
  {
    id: "track-6",
    slug: "hallelujah-d-abobo",
    title: "Hallelujah d'Abobo",
    artist: "Grace Kong",
    artistSlug: "grace-kong",
    genre: "Gospel tradi",
    duration: "3:58",
    releaseDate: "2025-11-22",
    description: "Une montee douce entre voix lead, choeurs et instrumentation organique.",
    plays: 67000,
    isPopular: false,
    isNew: false,
    playlistSlugs: ["racines-ivoire", "nuits-premium"],
    coverMood: { from: "#78350f", to: "#111827", accent: "#fbbf24", motif: "spirales" },
    streamUrl: "/api/stream/preview?freq=262"
  },
  {
    id: "track-7",
    slug: "balafon-business",
    title: "Balafon Business",
    artist: "Meiway Heritage",
    artistSlug: "meiway-heritage",
    genre: "Tradi-moderne",
    duration: "2:57",
    releaseDate: "2026-04-08",
    description: "Un single court et percutant, ideal pour le partage mobile.",
    plays: 131000,
    isPopular: true,
    isNew: true,
    playlistSlugs: ["abidjan-fusion"],
    coverMood: { from: "#f97316", to: "#111827", accent: "#f5c15d", motif: "percussions" },
    streamUrl: "/api/stream/preview?freq=349"
  },
  {
    id: "track-8",
    slug: "maquis-legend",
    title: "Maquis Legend",
    artist: "Akoua Rhythm",
    artistSlug: "akoua-rhythm",
    genre: "Coupé-décalé",
    duration: "3:33",
    releaseDate: "2026-02-19",
    description: "Une production faite pour les enceintes, la route et les reels.",
    plays: 176000,
    isPopular: true,
    isNew: false,
    playlistSlugs: ["soir-de-fete", "paroles-de-rue"],
    coverMood: { from: "#fb923c", to: "#292524", accent: "#fde68a", motif: "rayons" },
    streamUrl: "/api/stream/preview?freq=466"
  }
];

export const playlists: Playlist[] = [
  {
    id: "playlist-1",
    slug: "abidjan-fusion",
    title: "Abidjan Fusion",
    description: "La rencontre entre heritage ivoirien et textures premium actuelles.",
    mood: "Escapade urbaine",
    trackSlugs: ["abidjan-au-tam-tam", "lagune-doree", "balafon-business"],
    coverMood: { from: "#f97316", to: "#111827", accent: "#f5c15d", motif: "arcades" }
  },
  {
    id: "playlist-2",
    slug: "soir-de-fete",
    title: "Soir de Fete",
    description: "Les titres qui montent vite dans les maquis, events et afterworks.",
    mood: "Dance premium",
    trackSlugs: ["abidjan-au-tam-tam", "feu-de-cocody", "maquis-legend"],
    coverMood: { from: "#ea580c", to: "#431407", accent: "#fff8f0", motif: "vagues" }
  },
  {
    id: "playlist-3",
    slug: "racines-ivoire",
    title: "Racines d'Ivoire",
    description: "Une selection plus organique pour les amateurs de profondeur culturelle.",
    mood: "Patrimoine et emotion",
    trackSlugs: ["retour-au-village", "hallelujah-d-abobo"],
    coverMood: { from: "#f59e0b", to: "#172554", accent: "#fef3c7", motif: "spirales" }
  },
  {
    id: "playlist-4",
    slug: "paroles-de-rue",
    title: "Paroles de Rue",
    description: "Une energie populaire, des refrains francs et une vraie identite locale.",
    mood: "Ambiance quartier",
    trackSlugs: ["voix-de-yopougon", "maquis-legend"],
    coverMood: { from: "#fb923c", to: "#1f2937", accent: "#fde68a", motif: "traits" }
  },
  {
    id: "playlist-5",
    slug: "nuits-premium",
    title: "Nuits Premium",
    description: "Les morceaux a ecouter tard, au casque, quand l'image compte autant que le son.",
    mood: "Nocturne chic",
    trackSlugs: ["lagune-doree", "hallelujah-d-abobo"],
    coverMood: { from: "#92400e", to: "#111827", accent: "#facc15", motif: "etoiles" }
  }
];

export const premiumPlans: PremiumPlan[] = [
  {
    id: "monthly",
    name: "Offre mensuelle",
    priceFcfa: 8000,
    cycleLabel: "/ mois",
    billingPeriod: "monthly",
    durationDays: 30,
    features: [
      "Telechargements illimites",
      "Acces a des contenus exclusifs",
      "Soutien direct aux artistes locaux",
      "Gestion simple de l'abonnement"
    ]
  },
  {
    id: "yearly",
    name: "Offre annuelle",
    priceFcfa: 60000,
    cycleLabel: "/ an",
    billingPeriod: "yearly",
    durationDays: 365,
    equivalentMonthlyFcfa: 5000,
    badge: "Meilleure offre",
    highlighted: true,
    features: [
      "Telechargements illimites",
      "Tous les avantages Premium",
      "Economisez sur 12 mois",
      "Badge prioritaire et contenus exclusifs"
    ]
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: "orange-money",
    label: "Orange Money",
    description: "Canal mobile money principal pour un usage rapide sur smartphone.",
    channel: "mobile-money",
    provider: "cinetpay",
    operatorCode: "OM",
    ready: false
  },
  {
    id: "mtn-money",
    label: "MTN Money",
    description: "Support prevu pour les paiements telecom en Cote d'Ivoire.",
    channel: "mobile-money",
    provider: "cinetpay",
    operatorCode: "MOMO",
    ready: false
  },
  {
    id: "moov-money",
    label: "Moov Money",
    description: "Route de paiement mobile a brancher dans une phase suivante.",
    channel: "mobile-money",
    provider: "cinetpay",
    operatorCode: "FLOOZ",
    ready: false
  },
  {
    id: "bank-card",
    label: "Carte bancaire",
    description: "Integrez Stripe, CinetPay ou un PSP compatible carte plus tard.",
    channel: "card",
    provider: "cinetpay",
    operatorCode: "VISAM",
    ready: false
  }
];

export const mockUserProfile: UserProfile = {
  id: "user-1",
  firstName: "Awa",
  lastName: "Kouassi",
  email: "awa@ngowamix.ci",
  tier: "premium",
  currentPlanId: "yearly",
  listeningHistory: [
    { trackSlug: "abidjan-au-tam-tam", listenedAt: "2026-04-24T21:30:00.000Z", progressPercent: 92 },
    { trackSlug: "lagune-doree", listenedAt: "2026-04-24T18:12:00.000Z", progressPercent: 78 },
    { trackSlug: "retour-au-village", listenedAt: "2026-04-23T09:05:00.000Z", progressPercent: 100 }
  ],
  downloads: [
    { trackSlug: "abidjan-au-tam-tam", downloadedAt: "2026-04-22T11:00:00.000Z" },
    { trackSlug: "feu-de-cocody", downloadedAt: "2026-04-20T14:42:00.000Z" }
  ],
  favoriteGenres: ["Tradi-moderne", "Coupé-décalé", "Afro-fusion"]
};

export const adminOverview: AdminOverview = {
  trackCount: tracks.length,
  artistCount: artists.length,
  totalStreams: tracks.reduce((total, track) => total + track.plays, 0),
  totalDownloads: 41800,
  premiumSubscribers: 1240,
  activeUsers: 18650,
  topTracks: [...tracks].sort((a, b) => b.plays - a.plays).slice(0, 4)
};
