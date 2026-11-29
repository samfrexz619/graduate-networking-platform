"use client";

import Link from "next/link";

export function ProfileEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-primary/10">
        <span className="text-2xl">👤</span>
      </div>

      <h2 className="text-xl font-semibold">
        Let's build your professional profile
      </h2>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Showcase your skills, education, experience and career
        ambitions to help recruiters, mentors and other professionals
        discover you.
      </p>

      <Link
        href="/dashboard/profile/edit"
        className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
      >
        Create my profile
      </Link>
    </div>
  );
}