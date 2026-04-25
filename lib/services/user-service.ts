import { mockUserProfile, premiumPlans, tracks } from "@/lib/data/mock-data";
import { requirePrismaClient } from "@/lib/db";
import { planRecordToDto, subscriptionRecordToSnapshot, trackRecordToDto } from "@/lib/services/serializers";
import { syncUserAccessTier } from "@/lib/services/premium-service";

const genreLabelMap = {
  TRADI_MODERNE: "Tradi-moderne",
  ZOUGLOU: "Zouglou",
  COUPE_DECALE: "Coupé-décalé",
  AFRO_FUSION: "Afro-fusion",
  BOLO_SUPER: "Bolo super",
  GOSPEL_TRADI: "Gospel tradi"
} as const;

export async function getUserProfile(userId: string) {
  if (!userId) {
    return {
      ...mockUserProfile,
      currentPlan: premiumPlans.find((plan) => plan.id === mockUserProfile.currentPlanId),
      listeningHistory: mockUserProfile.listeningHistory.map((entry) => ({
        ...entry,
        track: tracks.find((track) => track.slug === entry.trackSlug)
      })),
      downloads: mockUserProfile.downloads.map((entry) => ({
        ...entry,
        track: tracks.find((track) => track.slug === entry.trackSlug)
      })),
      subscription: null
    };
  }

  const prisma = requirePrismaClient();
  await syncUserAccessTier(userId);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      listeningEvents: {
        orderBy: {
          listenedAt: "desc"
        },
        take: 10,
        include: {
          track: {
            include: {
              artist: true,
              playlistItems: {
                include: {
                  playlist: true
                }
              }
            }
          }
        }
      },
      downloads: {
        orderBy: {
          downloadedAt: "desc"
        },
        take: 10,
        include: {
          track: {
            include: {
              artist: true,
              playlistItems: {
                include: {
                  playlist: true
                }
              }
            }
          }
        }
      },
      subscriptions: {
        orderBy: {
          endsAt: "desc"
        },
        take: 5,
        include: {
          plan: true
        }
      }
    }
  });

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const currentSubscription = user.subscriptions.find((subscription) => subscription.status === "ACTIVE") || user.subscriptions[0] || null;
  const currentPlan = currentSubscription?.plan ? planRecordToDto(currentSubscription.plan) : undefined;

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    tier: user.tier === "PREMIUM" ? "premium" : "free",
    role: user.role === "ADMIN" ? "admin" : "user",
    currentPlanId: currentPlan?.id,
    currentPlan,
    subscription: currentSubscription ? subscriptionRecordToSnapshot(currentSubscription) : null,
    favoriteGenres: user.favoriteGenres
      .map((genre) => genreLabelMap[genre])
      .filter((genre): genre is (typeof genreLabelMap)[keyof typeof genreLabelMap] => Boolean(genre)),
    listeningHistory: user.listeningEvents.map((item) => ({
      trackSlug: item.track.slug,
      listenedAt: item.listenedAt.toISOString(),
      progressPercent: item.progressPercent,
      track: trackRecordToDto(item.track)
    })),
    downloads: user.downloads.map((item) => ({
      trackSlug: item.track.slug,
      downloadedAt: item.downloadedAt.toISOString(),
      track: trackRecordToDto(item.track)
    }))
  };
}
