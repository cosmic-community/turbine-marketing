import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import CaseStudyCard from '@/components/CaseStudyCard'
import ContactCTA from '@/components/ContactCTA'
import { getCaseStudies } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Case Studies — Turbine Marketing',
  description: 'Explore how Turbine Marketing drives measurable results for our clients.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our work"
            title="Case studies"
            description="Real projects, real results. See how we help brands grow with data-driven marketing."
          />
          {caseStudies.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-gray-500">No case studies available yet.</p>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}