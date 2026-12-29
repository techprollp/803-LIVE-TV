import type { Channel } from "@/lib/catalog";
import { youtubeEmbed } from "@/lib/youtube";

const BOSS_LOGO =
  "https://jiotvimages.cdn.jio.com/dare_images/shows/epgdata/e7d538917a9998b66099279f797bdc16.jpg?width=700";

function yt(
  id: string,
  name: string,
  logo = BOSS_LOGO,
): Channel {
  return {
    id: `yt_${id}`,
    name,
    country: "IN",
    categories: ["youtube"],
    quality: "YouTube",
    logo,
    url: youtubeEmbed({ type: "video", id }),
    youtube: { type: "video", id },
  };
}

/** YouTube lives saved with the original guide. Full-movie uploads are not included. */
export const FEATURED: Channel[] = [
  yt("bMSnHu_sd_U", "Big Boss Live"),
  yt("AIfxVQeSkTw", "Big Boss Live"),
  yt("txn3CG6lFaM", "Big Boss Live 1", ""),
  yt("SRef8l096mk", "Big Boss Vote"),
  yt("R31CkV2vRZg", "Big Boss Vote"),
];

export const HERO_CHANNEL_ID = FEATURED[0].id;
