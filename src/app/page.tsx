import Link from "next/link";

function TreeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22V12" />
      <path d="M12 12L8 8" />
      <path d="M12 12L16 8" />
      <path d="M12 8L9 5" />
      <path d="M12 8L15 5" />
      <path d="M12 5L10 2" />
      <path d="M12 5L14 2" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="border-b border-card-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TreeIcon className="w-6 h-6 text-accent" />
            <span className="font-semibold text-lg">Aspen Labs</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-muted">
            <Link href="/" className="text-foreground">
              Home
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="animate-fade-in max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-muted px-4 py-1.5 text-sm text-accent mb-8">
              <span className="inline-block w-2 h-2 rounded-full bg-accent" />
              Client Portal
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
              Your website changes,{" "}
              <span className="text-accent">streamlined.</span>
            </h1>

            <p className="text-lg text-muted leading-relaxed mb-10 max-w-xl">
              Submit change requests, track progress in real time, and preview
              updates before they go live. One portal for everything your
              website needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/request/demo-token-acme"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover"
              >
                Submit a Request
              </Link>
              <Link
                href="/dashboard/demo-token-acme"
                className="inline-flex items-center justify-center rounded-lg border border-card-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
              >
                View Dashboard
              </Link>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid sm:grid-cols-3 gap-6 mt-24">
            {[
              {
                title: "Submit Requests",
                desc: "Describe the change you need — text updates, new sections, bug fixes, and more.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                ),
              },
              {
                title: "Track Progress",
                desc: "See real-time status updates as your request moves through our pipeline.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                  </svg>
                ),
              },
              {
                title: "Preview & Approve",
                desc: "Review a live preview of your changes before they go to production.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-card-border bg-card p-6 transition-colors hover:border-accent/30"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent-muted text-accent mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-muted">
          <span>&copy; {new Date().getFullYear()} Aspen Labs</span>
          <span>Built with care in Colorado</span>
        </div>
      </footer>
    </div>
  );
}
