import { useQuery } from "@tanstack/react-query";

import type { Screenshot } from "@/features/screenshot/utils/types";
import api from "@/lib/axios";
import type { Response } from "@/utils/types";

const useScreenshots = (id: number) => {
  return useQuery<Response<Screenshot>, Error>({
    queryKey: ["games", id, "screenshots"],
    queryFn: async () => {
      const { data } = await api.get(`/games/${id}/screenshots`);
      return data;
    },
  });
};

export default useScreenshots;
