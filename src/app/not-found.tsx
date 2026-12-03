import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
      <p className="text-sm font-medium tracking-[0.2em] uppercase text-black/50">
        404 — Page Not Found
      </p>
      <h1 className="font-display text-3xl sm:text-5xl text-black uppercase">
        THIS PAGE IS COMING SOON
      </h1>
      <p className="text-sm sm:text-base text-black/60 max-w-md mx-auto">
        The page you&apos;re looking for hasn&apos;t been built yet or doesn&apos;t
        exist.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-8 py-3.5 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-black/85 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="px-8 py-3.5 rounded-full border border-black/15 text-black text-sm sm:text-base font-medium hover:bg-surface-muted transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
