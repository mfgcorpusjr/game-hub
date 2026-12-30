import { Card, CardHeader, CardContent } from "@/components/ui/card";

import type { Game } from "@/features/game/utils/types";
import { getCroppedImageUrl } from "@/utils/image";

type Props = {
  game: Game;
};

export default function GameListItem({ game }: Props) {
  return (
    <Card className="pt-0 hover:scale-105 transition-transform duration-300">
      <CardHeader className="p-0">
        <img
          src={getCroppedImageUrl(game.background_image)}
          alt={game.name}
          className="object-cover"
        />
      </CardHeader>

      <CardContent>
        <h4 className="text-lg font-bold">{game.name}</h4>
      </CardContent>
    </Card>
  );
}
