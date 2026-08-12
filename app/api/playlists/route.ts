import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

const S3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
  },
});

const BUCKET = process.env.R2_BUCKET_NAME || "find-ur-playlist";
const CDN = process.env.R2_PUBLIC_URL || "";

interface PlaylistConfig {
  r2Folder: string;
  id: string;
  title: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  background: string;
  image: string;
  logo: string;
  accentColor: string;
  accentColorRGB: string;
}

const PLAYLIST_MAP: PlaylistConfig[] = [
  { r2Folder: "Bus Driver Playlist", id: "bus-driver", title: "BUS DRIVER", name: "BUS DRIVER", slug: "bus-driver", description: "Dusty roads & golden sunsets", tagline: "Dusty roads & golden sunsets", background: "/image/bg/BusWala_img.png", image: "/image/bg/BusWala_img.png", logo: "/image/logo/Bus_Driver_logo.png", accentColor: "#C4956A", accentColorRGB: "196, 149, 106" },
  { r2Folder: "Kamlesh nayi", id: "salon", title: "KAMLESH NAYI", name: "KAMLESH NAYI", slug: "salon", description: "Fresh fades & smooth cuts", tagline: "Fresh fades & smooth cuts", background: "/image/bg/Indian_Saloon_img.png", image: "/image/bg/Indian_Saloon_img.png", logo: "/image/logo/Kamlesh_nayi.png", accentColor: "#8B3A3A", accentColorRGB: "139, 58, 58" },
  { r2Folder: "Party", id: "gym", title: "PARTY", name: "PARTY", slug: "gym", description: "High energy party anthems & dance beats", tagline: "High energy party anthems & dance beats", background: "/image/bg/Party.png", image: "/image/bg/Party.png", logo: "/image/logo/party logo.png", accentColor: "#D500F9", accentColorRGB: "213, 0, 249" },
  { r2Folder: "Long Drive", id: "long-drive", title: "LONG DRIVE", name: "LONG DRIVE", slug: "long-drive", description: "Night rides & endless vibes", tagline: "Night rides & endless vibes", background: "/image/bg/Long_Drive_img.png", image: "/image/bg/Long_Drive_img.png", logo: "/image/logo/LongDrive_logo.png", accentColor: "#2A4B6F", accentColorRGB: "42, 75, 111" },
  { r2Folder: "Raju Mistri", id: "90s", title: "RAJU MISTRI", name: "RAJU MISTRI", slug: "90s", description: "Back to the good old days", tagline: "Back to the good old days", background: "/image/bg/Raju_Mistri.png", image: "/image/bg/Raju_Mistri.png", logo: "/image/logo/Raju_mistri.png", accentColor: "#B8863B", accentColorRGB: "184, 134, 59" },
  { r2Folder: "Bablu Painter", id: "haryanwi", title: "BABLU PAINTER", name: "BABLU PAINTER", slug: "haryanwi", description: "Desi roots & open fields", tagline: "Desi roots & open fields", background: "/image/bg/Bablu_painter.png", image: "/image/bg/Bablu_painter.png", logo: "/image/logo/Bablu_painter.png", accentColor: "#8B7D3C", accentColorRGB: "139, 125, 60" },
  // SWAPPED: BOLLYWOOD folder -> punjabi, Saleem Mistry folder -> bollywood
  { r2Folder: "BOLLYWOOD", id: "punjabi", title: "SALIM MECHANIC", name: "SALIM MECHANIC", slug: "punjabi", description: "Beats, bhangra & celebrations", tagline: "Beats, bhangra & celebrations", background: "/image/bg/Salim_Mechanic.png", image: "/image/bg/Salim_Mechanic.png", logo: "/image/logo/SALIM_MECHANIC.png", accentColor: "#C45B28", accentColorRGB: "196, 91, 40" },
  { r2Folder: "Saleem Mistry", id: "bollywood", title: "BOLLYWOOD", name: "BOLLYWOOD", slug: "bollywood", description: "Filmy vibes & timeless hits", tagline: "Filmy vibes & timeless hits", background: "/image/bg/Bollywood_img.png", image: "/image/bg/Bollywood_img.png", logo: "/image/logo/Bollywood.png", accentColor: "#9B2335", accentColorRGB: "155, 35, 53" },
];

function cleanTitle(key: string): string {
  // Extract filename from full key path
  const filename = key.split("/").pop() || key;
  let title = filename.replace(/\.mp3$/i, "");
  title = title.replace(/_spotdown\.org/i, "");
  title = title.replace(/ - From _[^_]+_/i, "");
  title = title.replace(/\(From _[^_]+_\)/i, "");
  title = title.replace(/_/g, " ").trim();
  return title;
}

async function listFolderFiles(prefix: string): Promise<string[]> {
  const files: string[] = [];
  let continuationToken: string | undefined;

  do {
    const command = new ListObjectsV2Command({
      Bucket: BUCKET,
      Prefix: prefix + "/",
      ContinuationToken: continuationToken,
    });

    const response = await S3.send(command);

    if (response.Contents) {
      for (const obj of response.Contents) {
        if (obj.Key && obj.Key.toLowerCase().endsWith(".mp3")) {
          files.push(obj.Key);
        }
      }
    }

    continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined;
  } while (continuationToken);

  return files;
}

export async function GET() {
  try {
    const playlists = await Promise.all(
      PLAYLIST_MAP.map(async (cfg) => {
        const files = await listFolderFiles(cfg.r2Folder);

        const tracks = files.map((key, idx) => {
          const encodedKey = key.split("/").map(encodeURIComponent).join("/");
          const audioUrl = `${CDN}/${encodedKey}`;
          const title = cleanTitle(key);

          return {
            id: `${cfg.id}-${idx + 1}`,
            title,
            artist: cfg.title,
            duration: "4:00",
            audioSrc: audioUrl,
            artwork: `/image/artwork/${cfg.id}-${idx + 1}.jpg`,
          };
        });

        const firstTrack = tracks[0] || {
          title: cfg.title,
          artist: cfg.description,
          duration: "4:00",
          audioSrc: "",
          artwork: cfg.background,
        };

        return {
          id: cfg.id,
          title: cfg.title,
          name: cfg.name,
          slug: cfg.slug,
          description: cfg.description,
          tagline: cfg.tagline,
          background: cfg.background,
          image: cfg.image,
          logo: cfg.logo,
          accentColor: cfg.accentColor,
          accentColorRGB: cfg.accentColorRGB,
          song: {
            title: firstTrack.title,
            artist: firstTrack.artist,
            artwork: firstTrack.artwork,
            audio: firstTrack.audioSrc,
            duration: firstTrack.duration,
          },
          tracks,
        };
      })
    );

    return NextResponse.json({ playlists }, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error: unknown) {
    console.error("R2 list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch playlists from R2" },
      { status: 500 }
    );
  }
}
