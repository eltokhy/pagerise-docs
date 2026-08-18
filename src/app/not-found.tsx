// Branded 404 for the docs. The Next.js default ("This page could not be
// found.") gave a reader who followed a stale link no search, no sidebar,
// and no way back — a dead end on a site whose whole job is findability.

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm tracking-widest text-fd-muted-foreground">
        404
      </p>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-fd-foreground">
          This page doesn&apos;t exist
        </h1>
        <p className="max-w-md text-fd-muted-foreground">
          The link may be outdated or the page may have moved. Everything is
          still here — try search (⌘K) or start from the docs home.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/docs"
          className="inline-flex h-10 items-center rounded-md bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
        >
          Docs home
        </Link>
        <a
          href="https://app.pagerise.io"
          className="inline-flex h-10 items-center rounded-md border border-fd-border px-4 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent"
        >
          Open the app
        </a>
      </div>
    </div>
  );
}
