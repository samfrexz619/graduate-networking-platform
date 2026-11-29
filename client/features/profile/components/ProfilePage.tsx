"use client";

import React from 'react'
import { useProfile } from '../hooks/queries/useProfile';
import { ProfileEmptyState } from './ProfileEmptyState';
import ProfileOverview from './ProfileOverview';




const ProfilePage: React.FC = () => {

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useProfile();

  if (isPending) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto size-8 animate-spin rounded-full border-2 border-muted border-t-primary" />

          <p className="mt-4 text-sm text-muted-foreground">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border bg-card p-6">
        <h2 className="font-semibold">
          Unable to load your profile
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {error.message}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data?.data) {
    return <ProfileEmptyState />;
  }

  return <ProfileOverview profile={data.data} />;
}

export default ProfilePage