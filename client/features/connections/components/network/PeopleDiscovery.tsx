"use client";
import React, { useState } from 'react';
import PersonCard from "./PersonCard";
import { useDiscoverPeople } from "../../hooks/useDiscoverPeople";
import type {
  DiscoverableRole,
  DiscoverPeopleFilters,
} from "../../types/connection.types";
import { useNetworkingRecommendations } from '../../hooks/useNetworkingRecommendations';

const roles: { label: string; value: DiscoverableRole | "" }[] = [
  { label: "All people", value: "" },
  { label: "Students", value: "student" },
  { label: "Graduates", value: "graduate" },
  { label: "Mentors", value: "mentor" },
  { label: "Recruiters", value: "recruiter" },
];

const PeopleDiscovery = () => {

  const {
    data: recommendationsData,
    isPending: recommendationsPending,
    isError: recommendationsError,
  } = useNetworkingRecommendations(6);

  const recommendedPeople = recommendationsData?.data ?? [];

  const [search, setSearch] = useState("");
  const [role, setRole] = useState<DiscoverableRole | "">("");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(1);

  const filters: DiscoverPeopleFilters = {
    page,
    limit: 12,
    ...(search.trim() && { search: search.trim() }),
    ...(role && { role }),
    ...(location.trim() && { location: location.trim() }),
  };

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
  } = useDiscoverPeople(filters);
  // console.log("DISCOVERY RESPONSE:", data);
  function clearFilters() {
    setSearch("");
    setRole("");
    setLocation("");
    setPage(1);
  }

  function updateSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function updateRole(value: string) {
    setRole(value as DiscoverableRole | "");
    setPage(1);
  }

  function updateLocation(value: string) {
    setLocation(value);
    setPage(1);
  }

  const people = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <section className='space-y-6'>
      <div>
        <h1 className="text-2xl font-semibold">
          Discover people
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Connect with students, graduates and professionals
          who share your interests and career ambitions.
        </p>
      </div>

      {/* Personalised networking recommendations */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">
            Recommended for you
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            People selected based on your skills, career goals,
            interests and professional relevance.
          </p>
        </div>

        {recommendationsPending && (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Finding people who match your career interests...
          </p>
        )}

        {recommendationsError && (
          <p className="rounded-lg border p-4 text-sm text-muted-foreground">
            We couldn't load your recommendations. You can still
            explore people using the directory below.
          </p>
        )}

        {!recommendationsPending &&
          !recommendationsError &&
          recommendedPeople.length === 0 && (
            <div className="rounded-xl border p-6 text-center">
              <p className="font-medium">
                No recommendations yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add skills, interests and career goals to your profile
                to receive more relevant networking recommendations.
              </p>
            </div>
          )}

        {recommendedPeople.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recommendedPeople.map((person) => (
              <PersonCard key={person.userId} person={person} />
            ))}
          </div>
        )}
      </div>

      {/* Search and filters */}
      <div className="space-y-4 rounded-xl border bg-card p-4">
        <div>
          <label
            htmlFor="people-search"
            className="mb-2 block text-sm font-medium"
          >
            Search people
          </label>

          <input
            id="people-search"
            type="search"
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search by name, headline or skill..."
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="people-role"
              className="mb-2 block text-sm font-medium"
            >
              Role
            </label>

            <select
              id="people-role"
              value={role}
              onChange={(event) => updateRole(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              {roles.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="people-location"
              className="mb-2 block text-sm font-medium"
            >
              Location
            </label>

            <input
              id="people-location"
              type="text"
              value={location}
              onChange={(event) => updateLocation(event.target.value)}
              placeholder="e.g. London"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      </div>

      {/* Results heading */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold">People you can connect with</h2>

          {pagination && (
            <p className="mt-1 text-xs text-muted-foreground">
              {pagination.total} people found
            </p>
          )}
        </div>

        {isFetching && !isPending && (
          <span className="text-xs text-muted-foreground">
            Updating...
          </span>
        )}
      </div>

      {/* Loading */}
      {isPending && (
        <div className="py-12 text-center text-sm text-muted-foreground">
          Discovering people...
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-lg border p-6 text-center">
          <p className="text-sm text-destructive">
            {error.message || "Unable to discover people."}
          </p>
        </div>
      )}

      {/* Empty state */}
      {!isPending && !isError && people.length === 0 && (
        <div className="rounded-xl border p-10 text-center">
          <h3 className="font-semibold">No people found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try changing your search or filters.
          </p>
        </div>
      )}

      {/* People */}
      {!isPending && !isError && people.length > 0 && (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {people.map((person) => (
              <PersonCard key={person.userId} person={person} />
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                type="button"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-md border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <span className="text-sm text-muted-foreground">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  page >= pagination.totalPages || isFetching
                }
                onClick={() => setPage((current) => current + 1)}
                className="rounded-md border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default PeopleDiscovery;
