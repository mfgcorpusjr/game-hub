import GenreListItem from "@/features/genre/components/GenreListItem";
import GenreListItemSkeleton from "@/features/genre/components/GenreListItemSkeleton";

import useGenres from "@/features/genre/hooks/useGenres";

export default function GenreList() {
  const { isLoading, data, error } = useGenres();

  if (error) return null;

  return (
    <ul className="space-y-4">
      {isLoading &&
        Array.from({ length: 10 }).map((_, index) => (
          <GenreListItemSkeleton key={index} />
        ))}

      {data?.results.map((genre) => (
        <GenreListItem key={genre.id} genre={genre} />
      ))}
    </ul>
  );
}
