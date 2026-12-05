import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";
import { DEFAULT_WHATSAPP, GOOGLE_SHARE_URL, STUDIO_EMAIL, STUDIO_PHONE } from "@/lib/brand";

export function useSettings() {
  const { data } = useQuery(settingsQuery);
  return {
    phonePrimary: STUDIO_PHONE,
    phoneSecondary: data?.phone_primary && data.phone_primary !== STUDIO_PHONE ? data.phone_primary : (data?.phone_secondary ?? null),
    whatsapp: data?.whatsapp ?? DEFAULT_WHATSAPP,
    email: data?.email || STUDIO_EMAIL,
    instagram: data?.instagram_url ?? "https://www.instagram.com/mana_praveen/",
    address: data?.address ?? null,
    mapQuery: data?.map_query ?? GOOGLE_SHARE_URL,
    googleUrl: GOOGLE_SHARE_URL,
    artistPhoto: data?.artist_photo_url ?? null,
  };
}
