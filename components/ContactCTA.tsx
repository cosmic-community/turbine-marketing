export default function ContactCTA() {
  return (
    <section id="contact" className="bg-ink-900">
      <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Ready to grow your business?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          Let's build a lead-generation engine tailored to your brand. Reach out and we'll
          put together a plan that fits your goals and budget.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:hello@turbinemarketing.com"
            className="rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-brand-400"
          >
            hello@turbinemarketing.com
          </a>
          <a
            href="tel:+15555555555"
            className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            (555) 555-5555
          </a>
        </div>
      </div>
    </section>
  )
}