import { cn } from "cn";

import type { Genre } from "@/features/genre/utils/types";
import useGameQueryStore from "@/features/game/stores/useGameQueryStore";
import { getCroppedImageUrl } from "@/utils/image";

type Props = {
  genre: Genre;
};

export default function GenreListItem({ genre }: Props) {
  const selectedGenreId = useGameQueryStore((state) => state.query.genreId);
  const setGenreId = useGameQueryStore((state) => state.setGenreId);

  return (
    <div
      className="flex items-center gap-2 cursor-pointer group"
      onClick={() => setGenreId(genre.id)}
    >
      <img
        src={getCroppedImageUrl(genre.image_background)}
        alt={genre.name}
        className="size-10 object-cover rounded"
      />

      <h4
        className={cn("group-hover:underline group-hover:font-bold", {
          "underline font-bold": genre.id === selectedGenreId,
        })}
      >
        {genre.name}
      </h4>
    </div>
  );
}
