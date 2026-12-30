import { useParams } from "react-router";

import Loader from "@/components/Loader";
import ExpandableText from "@/components/ExpandableText";
import GameAttributeList from "@/features/game/components/GameAttributeList";
import GameMovie from "@/features/movie/components/GameMovie";
import GameScreenshots from "@/features/screenshot/components/GameScreenshots";

import useGame from "@/features/game/hooks/useGame";

export default function GameDetailsPage() {
  const { slug } = useParams();

  const { isLoading, data, error } = useGame(slug!);

  if (isLoading) return <Loader />;

  if (error || !data) throw error;

  return (
    <main className="flex flex-col lg:flex-row gap-8">
      <section className="flex-1 space-y-8">
        <h2 className="text-3xl font-bold">{data.name}</h2>

        <ExpandableText>{data.description_raw}</ExpandableText>

        <GameAttributeList game={data} />
      </section>

      <section className="flex-1 space-y-8">
        <GameMovie id={data.id} />

        <GameScreenshots id={data.id} />
      </section>
    </main>
  );
}
