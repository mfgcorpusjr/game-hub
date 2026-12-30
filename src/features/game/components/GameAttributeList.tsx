import GameAttributeListItem from "@/features/game/components/GameAttributeListItem";
import GameScore from "@/features/game/components/GameScore";

import type { Game } from "@/features/game/utils/types";

type Props = {
  game: Game;
};

export default function GameAttributeList({ game }: Props) {
  return (
    <div className="grid sm:grid-cols-2 gap-8">
      <GameAttributeListItem title="Platforms">
        <ul>
          {game.parent_platforms?.map(({ platform }) => (
            <li key={platform.id}>{platform.name}</li>
          ))}
        </ul>
      </GameAttributeListItem>

      <GameAttributeListItem title="Genres">
        <ul>
          {game.genres.map((genre) => (
            <li key={genre.id}>{genre.name}</li>
          ))}
        </ul>
      </GameAttributeListItem>

      <GameAttributeListItem title="Metascore">
        <GameScore score={game.metacritic} />
      </GameAttributeListItem>

      <GameAttributeListItem title="Publishers">
        <ul>
          {game.publishers.map((publisher) => (
            <li key={publisher.id}>{publisher.name}</li>
          ))}
        </ul>
      </GameAttributeListItem>
    </div>
  );
}
