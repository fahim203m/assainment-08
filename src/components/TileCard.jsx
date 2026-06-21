import Link from "next/link";

export default function TileCard({ tile }) {
  return (
    <div className="card bg-base-100 shadow-xl">
      <figure>
        <img
          src={tile.image}
          alt={tile.title}
          className="h-60 w-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">
          {tile.title}
        </h2>

        <div className="card-actions">
          <Link
            href={`/tile/${tile.id}`}
            className="btn btn-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}