const exampleProfile = {
  username: "june.bsky.social",
  bio: "Collecting small moments. Currently in Seoul.",
  events: [
    {
      title: "Moved to Seoul",
      description: "New city, new chapter. Learning to slow down.",
      dates: "Mar 2025 – present",
    },
    {
      title: "Ran my first marathon",
      description: "4:12:36. Never again. (Probably again.)",
      dates: "Oct 2024",
    },
    {
      title: "Software engineer at a small startup",
      description: "Building tools for independent writers.",
      dates: "Jun 2022 – Feb 2025",
    },
    {
      title: "Studied design in college",
      description: "Fell in love with typography and quiet interfaces.",
      dates: "Sep 2018 – May 2022",
    },
  ],
}

const ExampleProfile = () => (
  <div className="rounded-xl border border-stone-200 bg-white shadow-sm overflow-hidden">
    <div className="border-b border-stone-100 bg-stone-50 px-4 py-2.5 flex items-center gap-2">
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone-200" />
      </div>
      <p className="flex-1 text-center text-xs text-stone-400 select-none">
        lifepo.st/{exampleProfile.username}
      </p>
    </div>

    <div className="px-6 py-10 sm:px-10">
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-full bg-stone-200 flex items-center justify-center shrink-0 select-none">
          <span className="text-lg font-medium text-stone-500">
            {exampleProfile.username.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex flex-col gap-1 pt-1">
          <p className="text-sm font-medium text-stone-700">
            @{exampleProfile.username}
          </p>
          <p className="text-xs text-stone-500">{exampleProfile.bio}</p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-8">
        {exampleProfile.events.map((event) => (
          <div
            key={event.title}
            className="flex flex-col gap-1 sm:flex-row sm:gap-6"
          >
            <p className="w-32 shrink-0 text-xs text-stone-400 sm:text-right whitespace-nowrap sm:pt-0.5">
              {event.dates}
            </p>
            <div className="flex flex-col gap-1 text-sm text-stone-500">
              <p className="font-medium text-stone-700">{event.title}</p>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-stone-50 scroll-smooth">
      <header className="sticky top-0 z-10 border-b border-stone-100 bg-stone-50/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-stone-800">lifepo.st</span>
        <a
          href="/login"
          className="rounded-md bg-stone-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-stone-700 transition-colors"
        >
          Sign in
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-2xl px-6 pt-20 pb-16 text-center sm:pt-28">
          <h1 className="text-3xl font-semibold tracking-tight text-stone-800 sm:text-4xl">
            Your life, on a single page.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-500 sm:text-base">
            A quiet timeline of the moments that matter — owned by you, built
            on your Bluesky identity.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="/login"
              className="rounded-md bg-stone-800 px-5 py-2 text-sm font-medium text-white hover:bg-stone-700 transition-colors"
            >
              Create your page
            </a>
            <a
              href="#about"
              className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
            >
              Learn more ↓
            </a>
          </div>
        </section>

        {/* Example profile */}
        <section className="mx-auto max-w-2xl px-6 pb-24">
          <ExampleProfile />
        </section>

        {/* About — placeholder copy to fill in later */}
        <section id="about" className="border-t border-stone-100 bg-white">
          <div className="mx-auto max-w-2xl px-6 py-20 flex flex-col gap-16">
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-stone-800">
                What is lifepo.st?
              </h2>
              <p className="text-sm leading-relaxed text-stone-500">
                {/* TODO: fill in */}
                lifepo.st is a minimal home for your life&apos;s milestones —
                the places you&apos;ve lived, the work you&apos;ve done, the
                things you&apos;re proud of. One page, no feed, no noise.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-stone-800">
                How it works
              </h2>
              <ol className="flex flex-col gap-4 text-sm leading-relaxed text-stone-500">
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">1</span>
                  Sign in with your Bluesky handle — no new account needed.
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">2</span>
                  Add life events with just a title, a date, and an optional
                  note.
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">3</span>
                  Share your page — it lives at lifepo.st/your-handle.
                </li>
              </ol>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-stone-800">
                Yours, for real
              </h2>
              <p className="text-sm leading-relaxed text-stone-500">
                {/* TODO: fill in */}
                Built on the AT Protocol, your data lives in your own personal
                data store — not locked away on our servers.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 border-t border-stone-100 pt-12 text-center">
              <p className="text-sm text-stone-500">
                Ready to start your page?
              </p>
              <a
                href="/login"
                className="rounded-md bg-stone-800 px-5 py-2 text-sm font-medium text-white hover:bg-stone-700 transition-colors"
              >
                Sign in with Bluesky
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-100 px-6 py-8 text-center">
        <p className="text-xs text-stone-400">lifepo.st</p>
      </footer>
    </div>
  )
}
