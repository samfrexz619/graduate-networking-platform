
"use client";

import React from "react";
import { usePublicProfile } from "../hooks/queries/usePublicProfile";
import ProfileOverview from "./ProfileOverview";
import PublicProfileActions from "@/features/connections/components/network/PublicProfileActions";


interface PublicProfilePageProps {
  userId: string;
}

const PublicProfilePage: React.FC<PublicProfilePageProps> = ({
  userId,
}) => {
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = usePublicProfile(userId);

  if (isPending) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto size-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
          <p className="mt-4 text-sm text-muted-foreground">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    const status =
      error instanceof Error && "status" in error
        ? error.status
        : undefined;

    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <h2 className="font-semibold">
          {status === 403
            ? "This profile is private"
            : status === 404
              ? "Profile not found"
              : "Unable to load profile"}
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {status === 403
            ? "This user has chosen not to make their profile public."
            : status === 404
              ? "The profile you're looking for may no longer exist."
              : error.message || "Something went wrong. Please try again."}
        </p>

        {status !== 403 && status !== 404 && (
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <h2 className="font-semibold">Profile unavailable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We couldn't find the requested profile.
        </p>
      </div>
    );
  }

  return (
    <ProfileOverview
      profile={data.data.profile}
      profileUser={data.data.user}
      viewMode="public"
      headerActions={
        <PublicProfileActions
          userId={data.data.user.userId}
          connectionStatus={data.data.connectionStatus}
        />
      }
    />
  );
};

export default PublicProfilePage;
