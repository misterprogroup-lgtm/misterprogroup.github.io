import { PrismaClient } from "@prisma/client";

import { hashPassword } from "../lib/auth/password";
import { artists, mockUserProfile, playlists, premiumPlans, tracks } from "../lib/data/mock-data";

const prisma = new PrismaClient();

const genreMap = {
  "Tradi-moderne": "TRADI_MODERNE",
  Zouglou: "ZOUGLOU",
  "Coupé-décalé": "COUPE_DECALE",
  "Afro-fusion": "AFRO_FUSION",
  "Bolo super": "BOLO_SUPER",
  "Gospel tradi": "GOSPEL_TRADI"
} as const;

async function main() {
  await prisma.paymentWebhookEvent.deleteMany();
  await prisma.paymentTransaction.deleteMany();
  await prisma.download.deleteMany();
  await prisma.listeningHistory.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.trackAsset.deleteMany();
  await prisma.playlistTrack.deleteMany();
  await prisma.playlist.deleteMany();
  await prisma.track.deleteMany();
  await prisma.artist.deleteMany();
  await prisma.premiumPlan.deleteMany();
  await prisma.user.deleteMany();

  const defaultPasswordHash = hashPassword("NgowaMix123");

  const adminUser = await prisma.user.create({
    data: {
      firstName: "Admin",
      lastName: "NgowaMix",
      email: "admin@ngowamix.ci",
      passwordHash: defaultPasswordHash,
      role: "ADMIN",
      tier: "PREMIUM",
      favoriteGenres: ["TRADI_MODERNE", "COUPE_DECALE", "AFRO_FUSION"]
    }
  });

  const awaUser = await prisma.user.create({
    data: {
      firstName: mockUserProfile.firstName,
      lastName: mockUserProfile.lastName,
      email: mockUserProfile.email,
      passwordHash: defaultPasswordHash,
      role: "USER",
      tier: "PREMIUM",
      favoriteGenres: mockUserProfile.favoriteGenres.map((genre) => genreMap[genre])
    }
  });

  const artistIdsBySlug = new Map<string, string>();

  for (const artist of artists) {
    const createdArtist = await prisma.artist.create({
      data: {
        slug: artist.slug,
        name: artist.name,
        location: artist.location,
        monthlyListeners: artist.monthlyListeners,
        style: artist.style,
        tagline: artist.tagline,
        coverFrom: artist.coverMood.from,
        coverTo: artist.coverMood.to,
        coverAccent: artist.coverMood.accent,
        coverMotif: artist.coverMood.motif,
        ownerId: adminUser.id
      }
    });

    artistIdsBySlug.set(artist.slug, createdArtist.id);
  }

  const trackIdsBySlug = new Map<string, string>();

  for (const track of tracks) {
    const [minutes, seconds] = track.duration.split(":").map(Number);
    const frequency = Number(new URL(track.streamUrl, "https://ngowamix.local").searchParams.get("freq") || "392");

    const createdTrack = await prisma.track.create({
      data: {
        slug: track.slug,
        title: track.title,
        genre: genreMap[track.genre],
        durationSeconds: minutes * 60 + seconds,
        releaseDate: new Date(track.releaseDate),
        description: track.description,
        plays: track.plays,
        isPopular: track.isPopular,
        isNew: track.isNew,
        previewFrequency: frequency,
        coverFrom: track.coverMood.from,
        coverTo: track.coverMood.to,
        coverAccent: track.coverMood.accent,
        coverMotif: track.coverMood.motif,
        artistId: artistIdsBySlug.get(track.artistSlug)!
      }
    });

    trackIdsBySlug.set(track.slug, createdTrack.id);
  }

  for (const playlist of playlists) {
    const createdPlaylist = await prisma.playlist.create({
      data: {
        slug: playlist.slug,
        title: playlist.title,
        description: playlist.description,
        mood: playlist.mood,
        coverFrom: playlist.coverMood.from,
        coverTo: playlist.coverMood.to,
        coverAccent: playlist.coverMood.accent,
        coverMotif: playlist.coverMood.motif
      }
    });

    for (const [index, trackSlug] of playlist.trackSlugs.entries()) {
      await prisma.playlistTrack.create({
        data: {
          playlistId: createdPlaylist.id,
          trackId: trackIdsBySlug.get(trackSlug)!,
          position: index + 1
        }
      });
    }
  }

  for (const plan of premiumPlans) {
    await prisma.premiumPlan.create({
      data: {
        id: plan.id,
        name: plan.name,
        priceFcfa: plan.priceFcfa,
        cycleLabel: plan.cycleLabel,
        billingPeriod: plan.billingPeriod === "yearly" ? "YEARLY" : "MONTHLY",
        durationDays: plan.durationDays,
        equivalentMonthlyFcfa: plan.equivalentMonthlyFcfa,
        badge: plan.badge,
        highlighted: Boolean(plan.highlighted),
        features: plan.features
      }
    });
  }

  const yearlyPlan = await prisma.premiumPlan.findUniqueOrThrow({
    where: { id: "yearly" }
  });

  await prisma.subscription.create({
    data: {
      userId: awaUser.id,
      planId: yearlyPlan.id,
      status: "ACTIVE",
      startedAt: new Date("2026-01-01T00:00:00.000Z"),
      endsAt: new Date("2026-12-31T23:59:59.000Z"),
      autoRenew: true
    }
  });

  for (const historyItem of mockUserProfile.listeningHistory) {
    await prisma.listeningHistory.create({
      data: {
        userId: awaUser.id,
        trackId: trackIdsBySlug.get(historyItem.trackSlug)!,
        listenedAt: new Date(historyItem.listenedAt),
        progressPercent: historyItem.progressPercent
      }
    });
  }

  for (const downloadItem of mockUserProfile.downloads) {
    await prisma.download.create({
      data: {
        userId: awaUser.id,
        trackId: trackIdsBySlug.get(downloadItem.trackSlug)!,
        downloadedAt: new Date(downloadItem.downloadedAt)
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
