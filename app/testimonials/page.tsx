import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import ContactCTA from '@/components/ContactCTA'
import { getTestimonials } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Testimonials — Turbine Marketing',
  description: 'See what our clients say about working with Turbine Marketing.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client love"
            title="What our clients say"
            description="Don't just take our word for it — here's what brands say about working with us."
          />
          {testimonials.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-gray-500">No testimonials available yet.</p>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}