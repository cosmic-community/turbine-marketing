import Link from 'next/link'

export default function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden text-white">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-200">
            Growth Marketing Agency
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Marketing that turns attention into{' '}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              revenue
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-300 sm:text-xl">
            SEO-optimized website building, organic social media management, and paid advertising —
            engineered to generate qualified leads and grow your brand.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/#contact"
              className="rounded-full bg-brand-500 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg transition-colors hover:bg-brand-400"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/case-studies"
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}