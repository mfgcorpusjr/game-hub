import { useQuery } from "@tanstack/react-query";

import type { Genre } from "@/features/genre/utils/types";
import api from "@/lib/axios";
import type { Response } from "@/utils/types";

const useGenres = () => {
  return useQuery<Response<Genre>, Error>({
    queryKey: ["genres"],
    queryFn: async () => {
      const { data } = await api.get("/genres");
      return data;
    },
  });
};

export default useGenres;
