// app/services/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ContactCTA from '@/components/ContactCTA'
import { getService, getServices, getMetafieldValue } from '@/lib/cosmic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service Not Found' }
  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  return {
    title: `${name} — Turbine Marketing`,
    description: getMetafieldValue(service.metadata?.description) || getMetafieldValue(service.metadata?.tagline),
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const description = getMetafieldValue(service.metadata?.description)
  const icon = getMetafieldValue(service.metadata?.icon) || '⭐'
  const image = service.metadata?.featured_image
  const features = service.metadata?.key_features

  return (
    <>
      <section className="gradient-hero text-white">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <Link href="/services" className="text-sm font-medium text-brand-200 hover:text-white">
            ← All services
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl">
              {icon}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{name}</h1>
          </div>
          {tagline && <p className="mt-4 text-xl text-brand-200">{tagline}</p>}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {image && (
            <img
              src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={name}
              width={800}
              height={400}
              className="mb-10 w-full rounded-2xl object-cover shadow-md"
            />
          )}

          {description && (
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>{description}</p>
            </div>
          )}

          {features && features.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-ink-900">Key Features</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <svg className="mt-0.5 h-6 w-6 flex-shrink-0 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{getMetafieldValue(feature)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}