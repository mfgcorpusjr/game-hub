import GameListItem from "@/features/game/components/GameListItem";

import useGames from "@/features/game/hooks/useGames";

export default function GameList() {
  const { isLoading, data, error } = useGames();

  if (error) return <p className="text-muted-foreground">{error.message}</p>;

  return (
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {data?.pages.map((page) =>
        page.results.map((game) => <GameListItem key={game.id} game={game} />),
      )}
    </ul>
  );
}
