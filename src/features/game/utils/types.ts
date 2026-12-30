import type { Platform } from "@/features/platform/utils/types";
import type { Genre } from "@/features/genre/utils/types";

type Publisher = {
  id: number;
  name: string;
};

export type Game = {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  parent_platforms?: { platform: Platform }[];
  metacritic: number | null;
  description_raw: string;
  genres: Genre[];
  publishers: Publisher[];
};
