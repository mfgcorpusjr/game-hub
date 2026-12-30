import type { Genre } from "@/features/genre/utils/types";
import { getCroppedImageUrl } from "@/utils/image";

type Props = {
  genre: Genre;
};

export default function GenreListItem({ genre }: Props) {
  return (
    <div className="flex items-center gap-2 cursor-pointer group">
      <img
        src={getCroppedImageUrl(genre.image_background)}
        alt={genre.name}
        className="size-10 object-cover rounded"
      />

      <h4 className="group-hover:underline group-hover:font-bold">
        {genre.name}
      </h4>
    </div>
  );
}
