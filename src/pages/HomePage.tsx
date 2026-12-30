import GenreList from "@/features/genre/components/GenreList";
import GameHeading from "@/features/game/components/GameHeading";
import PlatformSelector from "@/features/platform/components/PlatformSelector";
import OrderingSelector from "@/features/game/components/OrderingSelector";
import GameList from "@/features/game/components/GameList";

export default function HomePage() {
  return (
    <main className="grid md:grid-cols-12 gap-8">
      <aside className="hidden md:block md:col-span-3 lg:col-span-2 space-y-8">
        <h3 className="text-xl font-bold">Genres</h3>

        <GenreList />
      </aside>

      <section className="md:col-span-9 lg:col-span-10 space-y-8">
        <GameHeading />

        <div className="flex flex-col md:flex-row items-center gap-4">
          <PlatformSelector />

          <OrderingSelector />
        </div>

        <GameList />
      </section>
    </main>
  );
}
