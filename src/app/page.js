import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero min-h-[70vh] bg-base-200">
        <div className="hero-content text-center">
          <div>
            <h1 className="text-5xl font-bold text-black">
              Discover Your Perfect Aesthetic
            </h1>

            <p className="py-6 text-black">
              Premium Tile Collection For Modern Homes
            </p>

            <Link
              href="/all-tiles"
              className="btn btn-primary"
            >
              Browse Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}