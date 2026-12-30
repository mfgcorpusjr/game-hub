export default function HomePage() {
  return (
    <main className="grid md:grid-cols-12 gap-8">
      <aside className="hidden md:block md:col-span-3 lg:col-span-2">
        Aside
      </aside>

      <section className="md:col-span-9 lg:col-span-10">Section</section>
    </main>
  );
}
