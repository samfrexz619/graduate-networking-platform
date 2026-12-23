"use client";

import React from 'react';
import Link from "next/link";
import { useOpportunity } from "../hooks/useOpportunities";



interface StudentOpportunityDetailsProps {
  opportunityId: string;
}

const StudentOpportunityDetails: React.FC<StudentOpportunityDetailsProps> = (props) => {
  const { opportunityId } = props;

  const { data, isPending, isError, error } =
    useOpportunity(opportunityId);

  if (isPending) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        Loading opportunity details...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4 py-12 text-center">
        <p className="text-destructive">
          {error.message || "Unable to load this opportunity."}
        </p>
        <Link
          href="/opportunities"
          className="text-sm font-medium text-primary hover:underline"
        >
          Back to opportunities
        </Link>
      </div>
    );
  }

  const opportunity = data.data;

  const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );

  const formatSalary = () => {
    if (!opportunity.salary) return null;

    const { minimum, maximum, currency } = opportunity.salary;

    if (minimum && maximum) {
      return `${currency} ${minimum.toLocaleString()} – ${maximum.toLocaleString()}`;
    }

    if (minimum) {
      return `From ${currency} ${minimum.toLocaleString()}`;
    }

    if (maximum) {
      return `Up to ${currency} ${maximum.toLocaleString()}`;
    }

    return null;
  };
  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/opportunities"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to opportunities
      </Link>

      <div className="rounded-lg border bg-card p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-muted px-3 py-1">
              {formatLabel(opportunity.type)}
            </span>
            <span className="rounded-full bg-muted px-3 py-1">
              {formatLabel(opportunity.workMode)}
            </span>
          </div>

          <h1 className="text-2xl font-semibold">
            {opportunity.title}
          </h1>

          <p className="text-muted-foreground">
            {opportunity.companyName}
          </p>

          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span>{opportunity.location}</span>
            <span>·</span>
            <span>{opportunity.industry}</span>
            <span>·</span>
            <span>{formatLabel(opportunity.experienceLevel)}</span>
          </div>

          {formatSalary() && (
            <p className="font-medium">{formatSalary()}</p>
          )}
        </div>

        <div className="mt-6 border-t pt-6">
          <h2 className="mb-3 font-semibold">
            About this opportunity
          </h2>
          <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
            {opportunity.description}
          </p>
        </div>

        {opportunity.requiredSkills.length > 0 && (
          <div className="mt-6 border-t pt-6">
            <h2 className="mb-3 font-semibold">
              Required skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {opportunity.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-muted px-3 py-1 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {opportunity.preferredSkills.length > 0 && (
          <div className="mt-6 border-t pt-6">
            <h2 className="mb-3 font-semibold">
              Preferred skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {opportunity.preferredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-muted px-3 py-1 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {opportunity.applicationDeadline && (
          <div className="mt-6 border-t pt-6">
            <h2 className="font-semibold">
              Application deadline
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {new Date(
                opportunity.applicationDeadline
              ).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        )}

        <div className="mt-8 border-t pt-6">
          <a
            href={opportunity.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            Apply for this opportunity
          </a>
        </div>
      </div>
    </section>
  );
}

export default StudentOpportunityDetails;
