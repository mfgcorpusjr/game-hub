import { useQuery } from "@tanstack/react-query";

import type { Movie } from "@/features/movie/utils/types";
import api from "@/lib/axios";
import type { Response } from "@/utils/types";

const useMovies = (id: number) => {
  return useQuery<Response<Movie>, Error>({
    queryKey: ["games", id, "movies"],
    queryFn: async () => {
      const { data } = await api.get(`/games/${id}/movies`);
      return data;
    },
  });
};

export default useMovies;
