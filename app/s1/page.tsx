"use client";

import dynamic from "next/dynamic";

const AquariumExperience = dynamic(
  () => import("@/components/features/AquariumExperience"),
  { ssr: false, loading: () => <S1Loading /> }
);

function S1Loading() {
  return (
    <div className="flex h-[100dvh] w-full items-center justify-center bg-[#0a1628] text-[#F7F9FB]">
      <p className="font-[family-name:var(--font-inter)] text-sm tracking-wide opacity-80">
        Loading aquarium…
      </p>
    </div>
  );
}

export default function Screen1Page() {
  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#F7F9FB]">
      <header className="pointer-events-none absolute left-0 right-0 top-0 z-10 flex justify-between px-4 py-3">
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-[#1F2933] shadow-sm backdrop-blur-sm">
          S1 · Aquarium
        </span>
      </header>
      <AquariumExperience />
    </main>
  );
}
