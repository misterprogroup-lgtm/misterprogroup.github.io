import type {
  Artist,
  CoverMood,
  Genre,
  PaymentMethod,
  Playlist,
  PremiumPlan,
  SubscriptionSnapshot,
  Track
} from "@/lib/types";

function enumGenreToLabel(value: string): Genre {
  const map: Record<string, Genre> = {
    TRADI_MODERNE: "Tradi-moderne",
    ZOUGLOU: "Zouglou",
    COUPE_DECALE: "Coupé-décalé",
    AFRO_FUSION: "Afro-fusion",
    BOLO_SUPER: "Bolo super",
    GOSPEL_TRADI: "Gospel tradi"
  };

  return map[value] || "Tradi-moderne";
}

export function secondsToDurationLabel(value: number) {
  const minutes = Math.floor(value / 60);
  const seconds = `${value % 60}`.padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function moodFromRecord(record: {
  coverFrom: string;
  coverTo: string;
  coverAccent: string;
  coverMotif: string;
}): CoverMood {
  return {
    from: record.coverFrom,
    to: record.coverTo,
    accent: record.coverAccent,
    motif: record.coverMotif
  };
}

export function artistRecordToDto(record: {
  id: string;
  slug: string;
  name: string;
  location: string;
  monthlyListeners: number;
  style: string;
  tagline: string;
  coverFrom: string;
  coverTo: string;
  coverAccent: string;
  coverMotif: string;
}): Artist {
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    location: record.location,
    monthlyListeners: record.monthlyListeners,
    style: record.style,
    tagline: record.tagline,
    coverMood: moodFromRecord(record)
  };
}

export function trackRecordToDto(record: {
  id: string;
  slug: string;
  title: string;
  genre: string;
  durationSeconds: number;
  releaseDate: Date;
  description: string;
  plays: number;
  isPopular: boolean;
  isNew: boolean;
  artist: { name: string; slug: string };
  coverFrom: string;
  coverTo: string;
  coverAccent: string;
  coverMotif: string;
  playlistItems?: Array<{ playlist: { slug: string } }>;
}): Track {
  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    artist: record.artist.name,
    artistSlug: record.artist.slug,
    genre: enumGenreToLabel(record.genre),
    duration: secondsToDurationLabel(record.durationSeconds),
    releaseDate: record.releaseDate.toISOString(),
    description: record.description,
    plays: record.plays,
    isPopular: record.isPopular,
    isNew: record.isNew,
    playlistSlugs: record.playlistItems?.map((item) => item.playlist.slug) || [],
    coverMood: moodFromRecord(record),
    streamUrl: `/api/catalog/${record.slug}/stream`
  };
}

export function playlistRecordToDto(record: {
  id: string;
  slug: string;
  title: string;
  description: string;
  mood: string;
  coverFrom: string;
  coverTo: string;
  coverAccent: string;
  coverMotif: string;
  tracks?: Array<{ track: { slug: string } }>;
}): Playlist {
  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    description: record.description,
    mood: record.mood,
    trackSlugs: record.tracks?.map((item) => item.track.slug) || [],
    coverMood: moodFromRecord(record)
  };
}

export function planRecordToDto(record: {
  id: string;
  name: string;
  priceFcfa: number;
  cycleLabel: string;
  billingPeriod: string;
  durationDays: number;
  equivalentMonthlyFcfa?: number | null;
  badge?: string | null;
  highlighted: boolean;
  features: unknown;
}): PremiumPlan {
  return {
    id: record.id,
    name: record.name,
    priceFcfa: record.priceFcfa,
    cycleLabel: record.cycleLabel,
    billingPeriod: record.billingPeriod === "YEARLY" ? "yearly" : "monthly",
    durationDays: record.durationDays,
    equivalentMonthlyFcfa: record.equivalentMonthlyFcfa ?? undefined,
    badge: record.badge ?? undefined,
    highlighted: record.highlighted,
    features: Array.isArray(record.features) ? record.features.filter((item): item is string => typeof item === "string") : []
  };
}

export function subscriptionRecordToSnapshot(record: {
  id: string;
  status: string;
  planId: string;
  startedAt: Date;
  endsAt: Date | null;
  autoRenew: boolean;
}): SubscriptionSnapshot {
  const statusMap: Record<string, SubscriptionSnapshot["status"]> = {
    ACTIVE: "active",
    PENDING_PAYMENT: "pending_payment",
    CANCELLED: "cancelled",
    EXPIRED: "expired"
  };

  return {
    id: record.id,
    status: statusMap[record.status] || "pending_payment",
    planId: record.planId,
    startedAt: record.startedAt.toISOString(),
    endsAt: record.endsAt?.toISOString() || null,
    autoRenew: record.autoRenew
  };
}

export function paymentMethodWithReadiness(method: PaymentMethod, ready: boolean): PaymentMethod {
  return {
    ...method,
    ready
  };
}
