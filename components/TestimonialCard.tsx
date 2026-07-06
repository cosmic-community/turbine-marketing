import StarRating from '@/components/StarRating'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Testimonial } from '@/types'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const clientName = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const company = getMetafieldValue(testimonial.metadata?.client_company)
  const photo = testimonial.metadata?.client_photo
  const rating = testimonial.metadata?.rating ?? 0

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <StarRating rating={rating} />
      {quote && (
        <blockquote className="mt-4 flex-1 text-gray-700">
          <p className="text-base leading-relaxed">“{quote}”</p>
        </blockquote>
      )}
      <figcaption className="mt-6 flex items-center gap-3">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={clientName}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-600">
            {clientName.charAt(0)}
          </div>
        )}
        <div>
          <div className="text-sm font-semibold text-ink-900">{clientName}</div>
          {company && <div className="text-sm text-gray-500">{company}</div>}
        </div>
      </figcaption>
    </figure>
  )
}