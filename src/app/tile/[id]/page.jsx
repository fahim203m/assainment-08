async function getTile(id) {
  const res = await fetch(
    http://localhost:5000/tiles/${id},
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function TileDetails({
  params,
}) {
  const tile = await getTile(params.id);

  return (
    <section className="max-w-6xl mx-auto py-16 px-4">

      <div className="grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={tile.image}
            alt={tile.title}
            className="w-full rounded-xl"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {tile.title}
          </h1>

          <p className="mb-4">
            {tile.description}
          </p>

          <p>
            <strong>Creator:</strong>{" "}
            {tile.creator}
          </p>

          <p>
            <strong>Material:</strong>{" "}
            {tile.material}
          </p>

          <p>
            <strong>Dimensions:</strong>{" "}
            {tile.dimensions}
          </p>

          <p>
            <strong>Price:</strong>{" "}
            {tile.price} {tile.currency}
          </p>

          <div className="mt-5">
            {tile.tags?.map((tag) => (
              <span
                key={tag}
                className="badge badge-primary mr-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}