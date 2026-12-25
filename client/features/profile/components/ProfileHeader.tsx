import React, { type ReactNode } from 'react'
// import Image from 'next/image';
import Link from 'next/link';




interface ProfileHeaderProps {
  firstName: string;
  lastName: string;
  headline?: string;
  location?: string;
  profilePicture?: string;
  viewMode?: "owner" | "public";
  headerActions?: ReactNode;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = (props) => {

  const {
    firstName,
    lastName,
    headline,
    location,
    profilePicture,
    viewMode = "owner",
    headerActions
  } = props;

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`
  return (
    <section className="w-full rounded-xl border border-border bg-white p-7">
      <h5 className="mb-5 text-primary tracking-wide font-semibold text-13">
        BUILDING WHAT’S NEXT.
      </h5>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-white sm:size-20">
            {profilePicture ? (
              <img
                src={profilePicture}
                alt={`${firstName} ${lastName}`}
                className="size-full object-cover"
              />
            ) : (
              <span className="text-xl font-semibold uppercase">
                {initials}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              {firstName} {lastName}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {headline || "No professional headline added"}
            </p>

            {location && (
              <p className="mt-1 text-sm text-muted-foreground">
                {location}
              </p>
            )}
          </div>
        </div>
        {viewMode === "owner" ? (
          <Link
            href="/profile/edit"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <span aria-hidden="true">✎</span>
            Edit Profile
          </Link>
        ) : (
          headerActions
        )}
        {/* {viewMode === "owner" && (
          <Link
            href="/profile/edit"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <span aria-hidden="true">✎</span>
            Edit Profile
          </Link>
        )} */}
      </div>
    </section>
  )
}

export default ProfileHeader