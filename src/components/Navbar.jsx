import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-3xl font-bold text-blue-600"
        >
          🏠 TileNest
        </Link>

        <div className="flex items-center gap-6">

          <Link href="/">
            Home
          </Link>

          <Link href="/all-tiles">
            All Tiles
          </Link>

          <Link href="/my-profile">
            My Profile
          </Link>

        </div>

        <Link
          href="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Login
        </Link>

      </div>
    </nav>
  );
}