export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-gray-900 via-gray-800 to-blue-900 px-6 py-12 text-white sm:px-12 sm:py-16">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative max-w-xl">
        <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-blue-200 ring-1 ring-white/20">
          New arrivals every week
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
          Find something you&rsquo;ll love
        </h1>
        <p className="mt-3 text-sm text-gray-300 sm:text-base">
          Browse our collection, compare prices, and add your favorites to the
          cart in seconds.
        </p>
        <a
          href="#products"
          className="mt-6 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-blue-50 active:scale-[0.98]"
        >
          Shop now
        </a>
      </div>
    </section>
  );
}
