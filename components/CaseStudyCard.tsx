import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { CaseStudy } from '@/types'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const title = getMetafieldValue(caseStudy.metadata?.project_title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const image = caseStudy.metadata?.featured_image
  const relatedService = caseStudy.metadata?.related_service

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {image && (
        <div className="relative h-52 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=520&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={260}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {relatedService && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur">
              {getMetafieldValue(relatedService.metadata?.service_name) || relatedService.title}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {client && <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{client}</p>}
        <h3 className="mt-1 text-lg font-bold text-ink-900">{title}</h3>
        {summary && <p className="mt-2 line-clamp-3 text-sm text-gray-600">{summary}</p>}
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-600">
          View case study
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  )
}