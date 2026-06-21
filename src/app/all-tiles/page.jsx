import TilesSearch from "@/components/TilesSearch";

async function getTiles() {
  const res = await fetch(
    "http://localhost:5000/tiles",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function AllTilesPage() {
  const tiles = await getTiles();

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-10">
        All Tiles
      </h1>

      <TilesSearch tiles={tiles} />
    </section>
  );
}