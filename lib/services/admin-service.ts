import { adminOverview as fallbackAdminOverview } from "@/lib/data/mock-data";
import { getPrismaClient, requirePrismaClient } from "@/lib/db";
import { trackRecordToDto } from "@/lib/services/serializers";

export async function getAdminOverview() {
  const prisma = getPrismaClient();

  if (!prisma) {
    return fallbackAdminOverview;
  }

  const [trackCount, artistCount, premiumSubscribers, activeUsers, totalDownloads, topTrackRecords] = await Promise.all([
    prisma.track.count(),
    prisma.artist.count(),
    prisma.user.count({
      where: {
        tier: "PREMIUM"
      }
    }),
    prisma.user.count({
      where: {
        isActive: true
      }
    }),
    prisma.download.count(),
    prisma.track.findMany({
      orderBy: {
        plays: "desc"
      },
      take: 4,
      include: {
        artist: true,
        playlistItems: {
          include: {
            playlist: true
          }
        }
      }
    })
  ]);

  const totalStreamsAggregate = await prisma.track.aggregate({
    _sum: {
      plays: true
    }
  });

  return {
    trackCount,
    artistCount,
    totalStreams: totalStreamsAggregate._sum.plays || 0,
    totalDownloads,
    premiumSubscribers,
    activeUsers,
    topTracks: topTrackRecords.map(trackRecordToDto)
  };
}

export async function requireAdminContext(userId: string) {
  const prisma = requirePrismaClient();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      role: true,
      isActive: true
    }
  });

  if (!user || !user.isActive || user.role !== "ADMIN") {
    throw new Error("ADMIN_REQUIRED");
  }

  return user;
}
