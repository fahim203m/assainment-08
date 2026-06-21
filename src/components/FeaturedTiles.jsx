import TileCard from "./TileCard";

async function getTiles() {
  const res = await fetch(
    "http://localhost:5000/tiles",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function FeaturedTiles() {
  const tiles = await getTiles();

  const featured = tiles.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto py-16">
      <h2 className="text-4xl font-bold text-center mb-10">
        Featured Tiles
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((tile) => (
          <TileCard
            key={tile.id}
            tile={tile}
          />
        ))}
      </div>
    </section>
  );
}