"use client";

import { useState } from "react";
import TileCard from "./TileCard";

export default function TilesSearch({ tiles }) {
  const [search, setSearch] = useState("");

  const filteredTiles = tiles.filter((tile) =>
    tile.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search tile..."
        className="input input-bordered w-full mb-8"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTiles.map((tile) => (
          <TileCard
            key={tile.id}
            tile={tile}
          />
        ))}
      </div>
    </>
  );
}