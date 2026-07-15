const exampleProfile = {
  name: "jane doe",
  username: "jane.doe",
  bio: "music lover, aesthete, and problem solver",
  events: [
    {
      title: "moved to London",
      description: "new city, new chapter",
      dates: "Mar 2025 – present",
    },
    {
      title: "ran my first marathon!",
      description: "amazing route in Edinburgh",
      dates: "May 2024",
    },
    {
      title: "engineering at a small startup",
      description: "tools for independent writers",
      dates: "Jun 2022 – Feb 2025",
    },
    {
      title: "design in college",
      description: "typography and quiet interfaces",
      dates: "Sep 2018 – May 2022",
    },
  ],
};

const ExampleProfile = () => {
  const initials = [
    exampleProfile.name.split(" ")[0].charAt(0).toUpperCase(),
    exampleProfile.name.split(" ")[1].charAt(0).toUpperCase(),
  ];

  return (
    <div className="rounded-sm border border-stone-200 bg-white overflow-hidden">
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
          <div className="h-12 w-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0 select-none">
            <span className="text-sm font-medium text-stone-500">
              {initials}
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
              <div className="flex flex-col gap-1 text-xs text-stone-500">
                <p className="font-medium text-stone-700">{event.title}</p>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-stone-50 scroll-smooth">
      <header className="top-0 z-10 bg-stone-50/80 backdrop-blur px-6 py-4 flex justify-between">
        <span className="text-sm font-semibold text-stone-800"></span>
        <a
          href="/login"
          className="rounded-sm bg-stone-700 px-4 py-1.5 text-xs font-medium text-white hover:bg-stone-800 transition-colors"
        >
          Sign in
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-2xl px-6 sm:pt-8 inline-grid gap-1">
          <h3 className="font-bold text-stone-800 sm:text-xl">lifepo.st</h3>
          <p className="leading-relaxed text-sm text-stone-500">
            timeline of your life. whatever you want to say
          </p>
          <div className="mt-4 flex items-center gap-4">
            <a
              href="/login"
              className="rounded-sm bg-stone-700 px-5 py-2 text-xs font-medium text-white hover:bg-stone-700 transition-colors"
            >
              Create your page
            </a>
          </div>
        </section>

        <section className="max-w-2xl px-6 py-24">
          <ExampleProfile />
        </section>

        <section id="about" className="border-t border-stone-100 bg-white">
          <div className="max-w-2xl px-6 py-20 flex flex-col gap-16">
            <div className="flex flex-col gap-3">
              <p className="text-sm leading-relaxed text-stone-500">
                lifepo.st is a quiet place to store your memories, events,
                milestones, anything you want to add that represents you! made
                with ATProto 🫶🏼
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-stone-800">
                easy steps
              </h2>
              <ol className="flex flex-col gap-4 text-sm leading-relaxed text-stone-500">
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">1</span>
                  Sign in with your Bluesky handle
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">2</span>
                  Edit bio, add events
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-stone-300 font-medium">3</span>
                  Share your page at lifepo.st/your-handle
                </li>
              </ol>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-stone-800">
                data ownership
              </h2>
              <p className="text-sm leading-relaxed text-stone-500">
                built on the AT Protocol, your data lives in your own personal
                data store (under Bluesky), instead of our servers.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-12 text-center">
              <a
                href="/login"
                className="rounded-sm bg-stone-700 px-4 py-2 text-xs font-medium text-white hover:bg-stone-700 transition-colors"
              >
                Sign up with Bluesky
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* <footer className="border-t border-stone-100 px-6 py-8 text-center">
        <p className="text-xs text-stone-400">Jasmine Kim © 2026</p>
      </footer> */}
    </div>
  );
};
