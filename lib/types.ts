export type Genre =
  | "Tradi-moderne"
  | "Zouglou"
  | "Coupé-décalé"
  | "Afro-fusion"
  | "Bolo super"
  | "Gospel tradi";

export type AudienceTier = "free" | "premium";
export type UserRole = "user" | "admin";

export type CatalogFilter = "all" | "popular" | "recent" | "artists" | "playlists";
export type BillingPeriod = "monthly" | "yearly";
export type SubscriptionStatus = "active" | "pending_payment" | "cancelled" | "expired";
export type PaymentProvider = "cinetpay";
export type PaymentTransactionStatus =
  | "pending"
  | "waiting_customer"
  | "accepted"
  | "refused"
  | "cancelled"
  | "expired"
  | "error"
  | "pending_configuration";
export type AssetKind = "audio" | "cover";

export type CoverMood = {
  from: string;
  to: string;
  accent: string;
  motif: string;
};

export type Track = {
  id: string;
  slug: string;
  title: string;
  artist: string;
  artistSlug: string;
  genre: Genre;
  duration: string;
  releaseDate: string;
  description: string;
  plays: number;
  isPopular: boolean;
  isNew: boolean;
  playlistSlugs: string[];
  coverMood: CoverMood;
  streamUrl: string;
};

export type Artist = {
  id: string;
  slug: string;
  name: string;
  location: string;
  monthlyListeners: number;
  style: string;
  tagline: string;
  coverMood: CoverMood;
};

export type Playlist = {
  id: string;
  slug: string;
  title: string;
  description: string;
  mood: string;
  trackSlugs: string[];
  coverMood: CoverMood;
};

export type PremiumPlan = {
  id: string;
  name: string;
  priceFcfa: number;
  cycleLabel: string;
  billingPeriod: BillingPeriod;
  durationDays: number;
  equivalentMonthlyFcfa?: number;
  badge?: string;
  highlighted?: boolean;
  features: string[];
};

export type PaymentMethod = {
  id: string;
  label: string;
  description: string;
  channel: "mobile-money" | "card";
  provider: PaymentProvider;
  operatorCode: "OM" | "MOMO" | "FLOOZ" | "VISAM";
  ready: boolean;
};

export type ListeningHistoryItem = {
  trackSlug: string;
  listenedAt: string;
  progressPercent: number;
  track?: Track;
};

export type DownloadItem = {
  trackSlug: string;
  downloadedAt: string;
  track?: Track;
};

export type SubscriptionSnapshot = {
  id: string;
  status: SubscriptionStatus;
  planId: string;
  startedAt: string;
  endsAt: string | null;
  autoRenew: boolean;
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  tier: AudienceTier;
  role?: UserRole;
  currentPlanId?: string;
  currentPlan?: PremiumPlan;
  subscription?: SubscriptionSnapshot | null;
  listeningHistory: ListeningHistoryItem[];
  downloads: DownloadItem[];
  favoriteGenres: Genre[];
};

export type AdminOverview = {
  trackCount: number;
  artistCount: number;
  totalStreams: number;
  totalDownloads: number;
  premiumSubscribers: number;
  activeUsers: number;
  topTracks: Track[];
};

export type CheckoutPayload = {
  planId: string;
  paymentMethodId: string;
  email: string;
  phoneNumber?: string;
  firstName?: string;
  lastName?: string;
};

export type CheckoutSession = {
  sessionId: string;
  planId: string;
  paymentMethodId: string;
  provider: PaymentProvider;
  transactionId: string;
  status: PaymentTransactionStatus;
  paymentUrl?: string;
  nextStep?: string;
};

export type SessionUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  tier: AudienceTier;
  tokenVersion: number;
};

export type AuthResult = {
  token: string;
  user: SessionUser;
  redirectTo: string;
};

export type StorageUploadPayload = {
  fileName: string;
  contentType: string;
  kind: AssetKind;
  trackId?: string;
};

export type StorageUploadResult = {
  storageKey: string;
  uploadUrl: string;
  expiresInSeconds: number;
};
