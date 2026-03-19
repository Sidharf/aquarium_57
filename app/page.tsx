import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 bg-[var(--color-bg)] px-6">
      <h1
        className="text-center text-3xl font-semibold tracking-tight text-[var(--color-text)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        aquarium_57
      </h1>
      <p className="max-w-md text-center text-sm text-[var(--color-text-muted)]">
        Interactive 3D benchmark scene — open the tank view to explore.
      </p>
      <Link
        href="/s1"
        className="rounded-full bg-[var(--color-primary-1)] px-6 py-2.5 text-sm font-medium text-white shadow-md transition hover:opacity-95"
      >
        Enter aquarium (S1)
      </Link>
    </div>
  );
}
