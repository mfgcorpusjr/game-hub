import { useParams } from "react-router";

import Loader from "@/components/Loader";

import useGame from "@/features/game/hooks/useGame";

export default function GameDetailsPage() {
  const { slug } = useParams();

  const { isLoading, data, error } = useGame(slug!);

  if (isLoading) return <Loader />;

  if (error || !data) throw error;

  return (
    <main className="flex flex-col lg:flex-row gap-8">
      <section className="flex-1">
        <h2 className="text-3xl font-bold">{data.name}</h2>
      </section>

      <section className="flex-1">Right</section>
    </main>
  );
}
