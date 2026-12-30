import { useQuery } from "@tanstack/react-query";

import type { Game } from "@/features/game/utils/types";
import api from "@/lib/axios";

const useGame = (slug: string) => {
  return useQuery<Game, Error>({
    queryKey: ["games", slug],
    queryFn: async () => {
      const { data } = await api.get(`/games/${slug}`);
      return data;
    },
  });
};

export default useGame;
