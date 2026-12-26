
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  useOpportunityRecommendations,
  usePublishedOpportunities,
} from "../hooks/useOpportunities";

import type {
  Opportunity,
  OpportunityRecommendation,
  OpportunityFilters,
  OpportunityType,
  WorkMode,
} from "../types/opportunity.types";

const opportunityTypes: {
  label: string;
  value: OpportunityType;
}[] = [
    { label: "Graduate job", value: "graduate_job" },
    { label: "Internship", value: "internship" },
    { label: "Graduate scheme", value: "graduate_scheme" },
    { label: "Placement", value: "placement" },
    { label: "Apprenticeship", value: "apprenticeship" },
    { label: "Full-time", value: "full_time" },
    { label: "Part-time", value: "part_time" },
  ];

const workModes: {
  label: string;
  value: WorkMode;
}[] = [
    { label: "On-site", value: "onsite" },
    { label: "Remote", value: "remote" },
    { label: "Hybrid", value: "hybrid" },
  ];

function formatSalary(opportunity: Opportunity) {
  if (!opportunity.salary) return null;

  const { minimum, maximum, currency } = opportunity.salary;

  if (minimum === undefined && maximum === undefined) return null;

  const formatter = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

  if (minimum !== undefined && maximum !== undefined) {
    return `${formatter.format(minimum)} - ${formatter.format(maximum)}`;
  }

  if (minimum !== undefined) {
    return `From ${formatter.format(minimum)}`;
  }

  return `Up to ${formatter.format(maximum!)}`;
}

function suitabilityLabel(
  suitability: OpportunityRecommendation["recommendationSuitability"]
) {
  switch (suitability) {
    case "strong_match":
      return "Strong match";

    case "potential_match":
      return "Potential match";

    case "relevant_seniority_mismatch":
      return "Seniority may not align";

    case "limited_match":
      return "Limited match";
  }
}

function RecommendationCard({
  recommendation,
}: {
  recommendation: OpportunityRecommendation;
}) {
  const [showBreakdown, setShowBreakdown] = useState(false);

  const {
    opportunity,
    matchScore,
    matchReasons,
    matchBreakdown,
    seniorityCompatibility,
    recommendationSuitability,
    matchedTargetRoles,
    matchedInterestCategories,
  } = recommendation;

  const salary = formatSalary(opportunity);

  return (
    <article className="rounded-xl border bg-card p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {matchScore}% match
            </span>

            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {suitabilityLabel(recommendationSuitability)}
            </span>
          </div>

          <h3 className="text-lg font-semibold">
            {opportunity.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {opportunity.companyName}
          </p>
        </div>

        <span className="h-fit rounded-full bg-muted px-3 py-1 text-xs capitalize">
          {opportunity.workMode}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted-foreground">
        <span>{opportunity.type.replaceAll("_", " ")}</span>
        <span>·</span>
        <span>{opportunity.location}</span>
        <span>·</span>
        <span>{opportunity.industry}</span>

        {salary && (
          <>
            <span>·</span>
            <span className="font-medium text-foreground">
              {salary}
            </span>
          </>
        )}
      </div>

      {seniorityCompatibility === "possible_mismatch" && (
        <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
            Your experience may exceed this role's expected level.
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            This is an advisory indicator, not a reason to exclude
            the opportunity. Review the requirements before applying.
          </p>
        </div>
      )}

      {seniorityCompatibility === "unknown" && (
        <p className="mt-3 text-xs text-muted-foreground">
          Seniority compatibility could not be determined from the
          available profile information.
        </p>
      )}

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowBreakdown((previous) => !previous)}
          aria-expanded={showBreakdown}
          className="text-sm font-medium text-primary hover:underline"
        >
          {showBreakdown
            ? "Hide match explanation"
            : "Why this opportunity matches you"}
        </button>

        {showBreakdown && (
          <div className="mt-4 space-y-4 border-t pt-4">
            <div>
              <h4 className="text-sm font-semibold">
                Matching breakdown
              </h4>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: "Skills",
                    score: matchBreakdown.skills.score,
                  },
                  {
                    label: "Career goals",
                    score: matchBreakdown.careerGoals,
                  },
                  {
                    label: "Interests",
                    score: matchBreakdown.interests,
                  },
                  {
                    label: "Industry",
                    score: matchBreakdown.industry,
                  },
                  {
                    label: "Location",
                    score: matchBreakdown.location,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-muted/50 p-3"
                  >
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>

                    <p className="mt-1 font-semibold tabular-nums">
                      {Math.round(item.score)}%
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold">
                Skills alignment
              </h4>

              <div className="mt-2 space-y-3 text-sm">
                <div>
                  <p className="font-medium text-green-700 dark:text-green-400">
                    Matched required skills
                  </p>

                  {matchBreakdown.skills.matchedRequired.length > 0 ? (
                    <p className="mt-1 text-muted-foreground">
                      {matchBreakdown.skills.matchedRequired.join(", ")}
                    </p>
                  ) : (
                    <p className="mt-1 text-muted-foreground">
                      No required skills matched.
                    </p>
                  )}
                </div>

                {matchBreakdown.skills.missingRequired.length > 0 && (
                  <div>
                    <p className="font-medium text-amber-700 dark:text-amber-400">
                      Missing required skills
                    </p>

                    <p className="mt-1 text-muted-foreground">
                      {matchBreakdown.skills.missingRequired.join(", ")}
                    </p>
                  </div>
                )}

                {matchBreakdown.skills.matchedPreferred.length > 0 && (
                  <div>
                    <p className="font-medium text-green-700 dark:text-green-400">
                      Matched preferred skills
                    </p>

                    <p className="mt-1 text-muted-foreground">
                      {matchBreakdown.skills.matchedPreferred.join(", ")}
                    </p>
                  </div>
                )}

                {matchBreakdown.skills.missingPreferred.length > 0 && (
                  <div>
                    <p className="font-medium text-muted-foreground">
                      Other preferred skills to develop
                    </p>

                    <p className="mt-1 text-muted-foreground">
                      {matchBreakdown.skills.missingPreferred.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {matchedTargetRoles.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold">
                  Related career goals
                </h4>

                <div className="mt-2 flex flex-wrap gap-2">
                  {matchedTargetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full bg-muted px-3 py-1 text-xs"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {matchedInterestCategories.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold">
                  Related interests
                </h4>

                <div className="mt-2 flex flex-wrap gap-2">
                  {matchedInterestCategories.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full bg-muted px-3 py-1 text-xs"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 className="text-sm font-semibold">
                Recommendation explanation
              </h4>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {matchReasons.map((reason, index) => (
                  <li key={`${index}-${reason}`}>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex justify-end border-t pt-4">
        <Link
          href={`/opportunities/${opportunity._id}`}
          className="text-sm font-semibold text-primary hover:underline"
        >
          View opportunity
        </Link>
      </div>
    </article>
  );
}

function RecommendedOpportunities() {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
  } = useOpportunityRecommendations(10);

  const recommendations = data?.data ?? [];

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold">
            Recommended for you
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Opportunities matched against your skills, career goals
            and interests.
          </p>
        </div>

        {isFetching && !isPending && (
          <span className="text-xs text-muted-foreground">
            Updating recommendations...
          </span>
        )}
      </div>

      {isPending ? (
        <div className="rounded-lg border p-6 text-center text-sm text-muted-foreground">
          Finding opportunities that match your profile...
        </div>
      ) : isError ? (
        <div className="rounded-lg border p-5">
          <p className="text-sm text-destructive">
            {error instanceof Error
              ? error.message
              : "Unable to load your recommendations."}
          </p>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="rounded-lg border p-6">
          <h3 className="font-medium">
            No personalised recommendations yet
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Add more skills, interests and career goals to your
            profile to improve your opportunity matches.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {recommendations.map((recommendation) => (
            <RecommendationCard
              key={recommendation.opportunity._id}
              recommendation={recommendation}
            />
          ))}
        </div>
      )}
    </section>
  );
}

const StudentOpportunityDiscovery = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [workMode, setWorkMode] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const filters: OpportunityFilters = {
    page: 1,
    limit: 10,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(type && { type: type as OpportunityType }),
    ...(location.trim() && { location: location.trim() }),
    ...(workMode && { workMode: workMode as WorkMode }),
  };

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
  } = usePublishedOpportunities(filters);

  const opportunities = data?.data ?? [];

  function resetFilters() {
    setSearch("");
    setDebouncedSearch("");
    setType("");
    setLocation("");
    setWorkMode("");
  }

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">
          Discover opportunities
        </h1>

        <p className="mt-1 text-muted-foreground">
          Explore graduate jobs, internships, placements and other
          opportunities to support your career.
        </p>
      </div>

      <RecommendedOpportunities />

      {/* Search and filters */}
      <div className="space-y-4 rounded-lg border bg-card p-4">
        <div>
          <label
            htmlFor="opportunity-search"
            className="mb-2 block text-sm font-medium"
          >
            Search opportunities
          </label>

          <input
            id="opportunity-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by job title, company or keyword..."
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="opportunity-type"
              className="mb-2 block text-sm font-medium"
            >
              Opportunity type
            </label>

            <select
              id="opportunity-type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option value="">All types</option>

              {opportunityTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="opportunity-location"
              className="mb-2 block text-sm font-medium"
            >
              Location
            </label>

            <input
              id="opportunity-location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. London"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="opportunity-work-mode"
              className="mb-2 block text-sm font-medium"
            >
              Work arrangement
            </label>

            <select
              id="opportunity-work-mode"
              value={workMode}
              onChange={(event) => setWorkMode(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option value="">All arrangements</option>

              {workModes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      </div>

      {/* General opportunity directory */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">
            Available opportunities
          </h2>

          {isFetching && !isPending && (
            <span className="text-xs text-muted-foreground">
              Updating results...
            </span>
          )}
        </div>

        {isPending ? (
          <div className="py-12 text-center text-muted-foreground">
            Loading opportunities...
          </div>
        ) : isError ? (
          <div className="py-12 text-center">
            <p className="text-destructive">
              {error instanceof Error
                ? error.message
                : "Unable to load opportunities."}
            </p>
          </div>
        ) : opportunities.length === 0 ? (
          <div className="rounded-lg border p-8 text-center">
            <h2 className="font-medium">
              No matching opportunities found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or clearing some filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {opportunities.map((opportunity) => (
              <article
                key={opportunity._id}
                className="rounded-lg border bg-card p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {opportunity.title}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {opportunity.companyName}
                    </p>
                  </div>

                  <span className="h-fit rounded-full bg-muted px-3 py-1 text-xs capitalize">
                    {opportunity.workMode}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <span>
                    {opportunity.type.replaceAll("_", " ")}
                  </span>

                  <span>·</span>
                  <span>{opportunity.location}</span>
                  <span>·</span>
                  <span>{opportunity.industry}</span>
                </div>

                <div className="mt-5 flex justify-end">
                  <Link
                    href={`/opportunities/${opportunity._id}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View opportunity
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default StudentOpportunityDiscovery;
