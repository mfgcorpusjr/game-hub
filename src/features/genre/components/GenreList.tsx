import GenreListItem from "@/features/genre/components/GenreListItem";

import useGenres from "@/features/genre/hooks/useGenres";

export default function GenreList() {
  const { isLoading, data, error } = useGenres();

  if (error) return null;

  return (
    <ul className="space-y-4">
      {data?.results.map((genre) => (
        <GenreListItem key={genre.id} genre={genre} />
      ))}
    </ul>
  );
}
