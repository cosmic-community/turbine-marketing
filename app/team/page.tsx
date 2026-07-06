import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import ContactCTA from '@/components/ContactCTA'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Team — Turbine Marketing',
  description: 'Meet the team behind Turbine Marketing.',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our people"
            title="Meet the team"
            description="A crew of strategists, creatives, and growth experts obsessed with your results."
          />
          {members.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-gray-500">No team members available yet.</p>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  )
}