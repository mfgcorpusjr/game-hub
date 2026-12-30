import { Link } from "react-router";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import GamePlatforms from "@/features/game/components/GamePlatforms";
import GameScore from "@/features/game/components/GameScore";

import type { Game } from "@/features/game/utils/types";
import { getCroppedImageUrl } from "@/utils/image";

type Props = {
  game: Game;
};

export default function GameListItem({ game }: Props) {
  return (
    <Link to={`/games/${game.slug}`}>
      <Card className="pt-0 hover:scale-105 transition-transform duration-300">
        <CardHeader className="p-0">
          <img
            src={getCroppedImageUrl(game.background_image)}
            alt={game.name}
            className="object-cover"
          />
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex justify-between items-start gap-8">
            <GamePlatforms
              platforms={game.parent_platforms?.map(({ platform }) => platform)}
            />

            <GameScore score={game.metacritic} />
          </div>

          <h4 className="text-lg font-bold">{game.name}</h4>
        </CardContent>
      </Card>
    </Link>
  );
}
