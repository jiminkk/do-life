import { Main } from "@/app/ui-components"

export const DashboardPage = ({ username }: { username: string }) => {
  return (
    <Main>
      <div className="flex justify-center py-18">
        <aside className="w-40 shrink-0 pr-6">
          <nav className="flex flex-col gap-2 items-end text-right">
            <a
              href="/edit-profile"
              className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              Edit profile
            </a>
            <a
              href={`/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              View your public profile
            </a>
            <a
              href="/logout"
              className="mt-4 text-xs text-stone-400 hover:text-stone-600 transition-colors"
            >
              Log out
            </a>
          </nav>
        </aside>

        <div className="flex flex-col gap-8 w-96">
          <p className="text-sm font-medium text-stone-700">
            Welcome back, @{username} 👋🏼
          </p>

          <div className="rounded-lg border border-stone-200 bg-white px-5 py-4 flex flex-col gap-3">
            <p className="text-sm font-medium text-stone-700">
              Getting started
            </p>
            <ol className="flex flex-col gap-1.5 text-xs text-stone-500">
              <li className="flex gap-2">
                <span className="text-stone-300 font-medium">1</span>
                <span>
                  <a
                    href="/edit-profile"
                    className="underline hover:text-stone-700 transition-colors"
                  >
                    Edit your page
                  </a>{" "}
                  — write a short bio and add your life events.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-stone-300 font-medium">2</span>
                Save — changes publish to your page right away.
              </li>
              <li className="flex gap-2">
                <span className="text-stone-300 font-medium">3</span>
                <span>
                  Share your page:{" "}
                  <a
                    href={`/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-stone-700 transition-colors"
                  >
                    lifepo.st/{username}
                  </a>
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </Main>
  )
}
