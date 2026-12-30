import useGameQueryStore from "@/features/game/stores/useGameQueryStore";
import usePlatform from "@/features/platform/hooks/usePlatform";
import useGenre from "@/features/genre/hooks/useGenre";

export default function GameHeading() {
  const { platformId, genreId } = useGameQueryStore((state) => state.query);

  const platform = usePlatform(platformId);
  const genre = useGenre(genreId);

  return (
    <h2 className="text-3xl font-bold">{`${platform?.name || ""} ${genre?.name || ""} Games`}</h2>
  );
}
