import InfiniteScroll from "react-infinite-scroll-component";

import Loader from "@/components/Loader";
import GameListItem from "@/features/game/components/GameListItem";
import GameListItemSkeleton from "@/features/game/components/GameListItemSkeleton";

import useGames from "@/features/game/hooks/useGames";

export default function GameList() {
  const { isLoading, data, error, hasNextPage, fetchNextPage } = useGames();

  if (error) return <p className="text-muted-foreground">{error.message}</p>;

  const dataLength =
    data?.pages.reduce((acc, item) => acc + item.results.length, 0) || 0;

  return (
    <InfiniteScroll
      dataLength={dataLength}
      next={fetchNextPage}
      hasMore={hasNextPage}
      loader={<Loader />}
    >
      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {isLoading &&
          Array.from({ length: 10 }).map((_, index) => (
            <GameListItemSkeleton key={index} />
          ))}

        {data?.pages.map((page) =>
          page.results.map((game) => (
            <GameListItem key={game.id} game={game} />
          )),
        )}
      </ul>
    </InfiniteScroll>
  );
}
