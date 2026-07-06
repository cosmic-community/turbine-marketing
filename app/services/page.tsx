import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import ContactCTA from '@/components/ContactCTA'
import { getServices } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Services — Turbine Marketing',
  description: 'SEO-optimized website building, organic social media management, and paid advertising.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our services"
            title="Everything you need to grow"
            description="A full suite of growth marketing services designed to generate leads and scale your brand."
          />
          {services.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-gray-500">No services available yet.</p>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}