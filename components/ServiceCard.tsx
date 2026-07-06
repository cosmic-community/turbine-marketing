import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Service } from '@/types'

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const description = getMetafieldValue(service.metadata?.description)
  const icon = getMetafieldValue(service.metadata?.icon) || '⭐'
  const image = service.metadata?.featured_image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {image && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={200}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-ink-900">{name}</h3>
        {tagline && <p className="mt-1 text-sm font-medium text-brand-600">{tagline}</p>}
        {description && (
          <p className="mt-3 line-clamp-3 text-sm text-gray-600">{description}</p>
        )}
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-600">
          Learn more
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  )
}