import { artists as fallbackArtists, playlists as fallbackPlaylists, tracks as fallbackTracks } from "@/lib/data/mock-data";
import { getPrismaClient } from "@/lib/db";
import type { Artist, CatalogFilter, Playlist, Track } from "@/lib/types";
import { artistRecordToDto, playlistRecordToDto, trackRecordToDto } from "@/lib/services/serializers";

type CatalogQuery = {
  search?: string;
  filter?: CatalogFilter;
};

function filterAndSortTracks(inputTracks: Track[], { search = "", filter = "all" }: CatalogQuery = {}) {
  const normalizedQuery = search.trim().toLowerCase();

  let filteredTracks = inputTracks.filter((track) => {
    if (!normalizedQuery) {
      return true;
    }

    return [track.title, track.artist, track.genre, track.description].some((value) =>
      value.toLowerCase().includes(normalizedQuery)
    );
  });

  if (filter === "popular") {
    filteredTracks = filteredTracks.filter((track) => track.isPopular);
  }

  if (filter === "recent") {
    filteredTracks = filteredTracks.filter((track) => track.isNew);
  }

  if (filter === "artists") {
    filteredTracks = [...filteredTracks].sort((a, b) => a.artist.localeCompare(b.artist));
  } else if (filter === "playlists") {
    filteredTracks = filteredTracks.filter((track) => track.playlistSlugs.length > 0);
  } else {
    filteredTracks = [...filteredTracks].sort((a, b) => b.plays - a.plays);
  }

  return filteredTracks;
}

export async function getCatalog(query: CatalogQuery = {}) {
  const prisma = getPrismaClient();

  if (!prisma) {
    const filteredTracks = filterAndSortTracks(fallbackTracks, query);

    return {
      total: filteredTracks.length,
      tracks: filteredTracks
    };
  }

  const trackRecords = await prisma.track.findMany({
    include: {
      artist: true,
      playlistItems: {
        include: {
          playlist: true
        }
      }
    }
  });

  const tracks = trackRecords.map(trackRecordToDto);
  const filteredTracks = filterAndSortTracks(tracks, query);

  return {
    total: filteredTracks.length,
    tracks: filteredTracks
  };
}

export async function getTrackBySlug(slug: string) {
  const prisma = getPrismaClient();

  if (!prisma) {
    return fallbackTracks.find((track) => track.slug === slug);
  }

  const trackRecord = await prisma.track.findUnique({
    where: { slug },
    include: {
      artist: true,
      playlistItems: {
        include: {
          playlist: true
        }
      }
    }
  });

  return trackRecord ? trackRecordToDto(trackRecord) : undefined;
}

export async function getArtists(): Promise<Artist[]> {
  const prisma = getPrismaClient();

  if (!prisma) {
    return fallbackArtists;
  }

  const artistRecords = await prisma.artist.findMany({
    orderBy: {
      monthlyListeners: "desc"
    }
  });

  return artistRecords.map(artistRecordToDto);
}

export async function getPlaylists(): Promise<Playlist[]> {
  const prisma = getPrismaClient();

  if (!prisma) {
    return fallbackPlaylists;
  }

  const playlistRecords = await prisma.playlist.findMany({
    include: {
      tracks: {
        orderBy: {
          position: "asc"
        },
        include: {
          track: true
        }
      }
    }
  });

  return playlistRecords.map(playlistRecordToDto);
}
