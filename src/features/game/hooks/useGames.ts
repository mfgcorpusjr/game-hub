import { useInfiniteQuery } from "@tanstack/react-query";

import type { Game } from "@/features/game/utils/types";
import useGameQueryStore from "@/features/game/stores/useGameQueryStore";
import api from "@/lib/axios";
import type { Response } from "@/utils/types";

const useGames = () => {
  const query = useGameQueryStore((state) => state.query);

  return useInfiniteQuery<Response<Game>, Error>({
    queryKey: ["games", query],
    queryFn: async ({ pageParam }) => {
      const { data } = await api.get("/games", {
        params: {
          page: pageParam,
          ...(query.genreId && { genres: query.genreId }),
          ...(query.platformId && { parent_platforms: query.platformId }),
          ...(query.ordering && { ordering: query.ordering }),
          ...(query.search && { search: query.search }),
        },
      });
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.next ? allPages.length + 1 : undefined;
    },
  });
};

export default useGames;
