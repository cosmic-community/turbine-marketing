import { getMetafieldValue } from '@/lib/cosmic'
import type { TeamMember } from '@/types'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const headshot = member.metadata?.headshot
  const social = member.metadata?.social_links

  return (
    <div className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all hover:shadow-md">
      {headshot ? (
        <img
          src={`${headshot.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
          alt={name}
          width={160}
          height={160}
          className="h-32 w-32 rounded-full object-cover ring-4 ring-brand-50"
        />
      ) : (
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-brand-50 text-3xl font-bold text-brand-600">
          {name.charAt(0)}
        </div>
      )}
      <h3 className="mt-4 text-lg font-bold text-ink-900">{name}</h3>
      {role && <p className="text-sm font-medium text-brand-600">{role}</p>}
      {bio && <p className="mt-3 line-clamp-4 text-sm text-gray-600">{bio}</p>}

      {social && (
        <div className="mt-4 flex gap-3">
          {social.linkedin && (
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-600" aria-label="LinkedIn">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8.5 18V10h-2.5v8h2.5zM7.25 8.75a1.44 1.44 0 100-2.88 1.44 1.44 0 000 2.88zM18 18v-4.4c0-2.35-1.26-3.44-2.94-3.44-1.36 0-1.96.75-2.31 1.28V10H10.5v8H13v-4.44c0-.34.02-.68.12-.92.27-.68.9-1.38 1.95-1.38 1.38 0 1.93 1.05 1.93 2.58V18H18z" /></svg>
            </a>
          )}
          {social.twitter && (
            <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-600" aria-label="Twitter">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 5.8a8.5 8.5 0 01-2.4.66 4.2 4.2 0 001.84-2.32 8.4 8.4 0 01-2.66 1.02 4.18 4.18 0 00-7.13 3.81A11.86 11.86 0 013.15 4.6a4.18 4.18 0 001.3 5.58 4.14 4.14 0 01-1.9-.52v.05a4.18 4.18 0 003.35 4.1 4.2 4.2 0 01-1.89.07 4.18 4.18 0 003.9 2.9A8.38 8.38 0 012 18.57a11.82 11.82 0 006.4 1.88c7.69 0 11.9-6.37 11.9-11.9 0-.18 0-.36-.01-.54A8.5 8.5 0 0022 5.8z" /></svg>
            </a>
          )}
          {social.instagram && (
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-600" aria-label="Instagram">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5.01-4.74.07-.9.04-1.38.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.33-.28.81-.32 1.71C3.21 8.5 3.2 8.85 3.2 12s.01 3.5.07 4.74c.04.9.19 1.38.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.33.13.81.28 1.71.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.38-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.33.28-.81.32-1.71.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.38-.32-1.71a2.85 2.85 0 00-.69-1.06 2.85 2.85 0 00-1.06-.69c-.33-.13-.81-.28-1.71-.32C15.5 4.01 15.15 4 12 4zm0 3.06A4.94 4.94 0 1112 17a4.94 4.94 0 010-9.88zm0 1.8a3.14 3.14 0 100 6.28 3.14 3.14 0 000-6.28zm5.14-.9a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z" /></svg>
            </a>
          )}
        </div>
      )}
    </div>
  )
}