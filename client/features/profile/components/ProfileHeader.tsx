import Image from 'next/image';
import Link from 'next/link';
import React from 'react'




interface ProfileHeaderProps {
  firstName: string;
  lastName: string;
  headline?: string;
  location?: string;
  profilePicture?: string;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = (props) => {

  const { firstName, lastName, headline, location, profilePicture } = props;

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`
  return (
    <section className='w-full border border-border rounded-xl p-7 bg-white'>
      <h5 className='text-primary  mb-5 tracking-wide font-semibold text-13'>BUILDING WHAT’S NEXT.</h5>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* avatar */}
          <div className="flex size-16 bg-primary text-white shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted sm:size-20">
            {profilePicture ? (
              <img src={profilePicture}
                alt={`${firstName} ${lastName}`}
                height={50}
                width={50}
                className="size-full object-cover"
              />

            ) : (
              <span className="text-xl font-semibold uppercase text-muted-foreground">
                {initials}
              </span>
            )}
          </div>

          {/* Identity */}
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              {firstName} {lastName}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {headline || "Add your professional headline"}
            </p>

            {location && (
              <p className="mt-1 text-sm text-muted-foreground">
                {location}
              </p>
            )}
          </div>
        </div>

        {/* Edit button */}
        <Link
          href="/dashboard/profile/edit"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-primary text-white px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <span aria-hidden="true">✎</span>
          Edit Profile
        </Link>
      </div>
    </section>
  )
}

export default ProfileHeader