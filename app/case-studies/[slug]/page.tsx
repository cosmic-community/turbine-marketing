// app/case-studies/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ContactCTA from '@/components/ContactCTA'
import { getCaseStudy, getCaseStudies, getMetafieldValue } from '@/lib/cosmic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)
  if (!caseStudy) return { title: 'Case Study Not Found' }
  const title = getMetafieldValue(caseStudy.metadata?.project_title) || caseStudy.title
  return {
    title: `${title} — Turbine Marketing`,
    description: getMetafieldValue(caseStudy.metadata?.summary),
  }
}

function ContentBlock({ heading, body }: { heading: string; body: string }) {
  if (!body) return null
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-ink-900">{heading}</h2>
      <div className="prose prose-lg mt-4 max-w-none text-gray-700">
        <p className="whitespace-pre-line">{body}</p>
      </div>
    </div>
  )
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.project_title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const solution = getMetafieldValue(caseStudy.metadata?.solution)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const gallery = caseStudy.metadata?.gallery
  const relatedService = caseStudy.metadata?.related_service

  return (
    <>
      <section className="gradient-hero text-white">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="text-sm font-medium text-brand-200 hover:text-white">
            ← All case studies
          </Link>
          {client && <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-200">{client}</p>}
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          {summary && <p className="mt-4 text-lg text-gray-300">{summary}</p>}
          {relatedService && (
            <Link
              href={`/services/${relatedService.slug}`}
              className="mt-6 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/20"
            >
              {getMetafieldValue(relatedService.metadata?.service_name) || relatedService.title}
            </Link>
          )}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {image && (
            <img
              src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={title}
              width={800}
              height={450}
              className="w-full rounded-2xl object-cover shadow-md"
            />
          )}

          <ContentBlock heading="The Challenge" body={challenge} />
          <ContentBlock heading="Our Solution" body={solution} />
          <ContentBlock heading="The Results" body={results} />

          {gallery && gallery.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-ink-900">Gallery</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {gallery.map((img, idx) => (
                  <img
                    key={idx}
                    src={`${img.imgix_url}?w=1000&h=700&fit=crop&auto=format,compress`}
                    alt={`${title} gallery image ${idx + 1}`}
                    width={500}
                    height={350}
                    className="w-full rounded-xl object-cover shadow-sm"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export async function generateStaticParams() {
  const caseStudies = await getCaseStudies()
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}