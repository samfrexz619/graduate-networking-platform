"use client";

import { useState } from "react";
import Link from "next/link";
import { useMyOpportunities } from "@/features/opportunities/hooks/useOpportunities";
import DashboardSectionCard from "@/features/dashboard/components/DashboardSectionCard";
import DeleteOpportunityDialog from "./DeleteOpportunityDialog";

export default function RecruiterOpportunitiesManage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useMyOpportunities();

  const opportunities = data?.data ?? [];

  const [selectedOpportunity, setSelectedOpportunity] =
    useState<{
      id: string;
      title: string;
    } | null>(null);

  return (
    <section className="w-full max-w-285 space-y-6 p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">
            My Opportunities
          </h1>
          <p className="text-sm text-muted-foreground">
            Create and manage your organisation's opportunities.
          </p>
        </div>

        <Link
          href="/opportunities/create"
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          + Create opportunity
        </Link>
      </div>

      <DashboardSectionCard
        title="Your opportunities"
        description="Manage the opportunities you've created."
      >
        {isLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading your opportunities...
          </p>
        ) : isError ? (
          <div className="space-y-3">
            <p className="text-sm text-error">
              {error.message || "Unable to load your opportunities."}
            </p>

            <button
              onClick={() => refetch()}
              className="text-sm font-semibold text-primary"
            >
              Try again
            </button>
          </div>
        ) : opportunities.length === 0 ? (
          <div className="space-y-3 py-6 text-center">
            <p className="font-medium text-foreground">
              You haven't created any opportunities yet.
            </p>

            <p className="text-sm text-muted-foreground">
              Create your first opportunity to start attracting talented candidates.
            </p>

            <Link
              href="/dashboard/opportunities/create"
              className="inline-block text-sm font-semibold text-primary hover:underline"
            >
              Create your first opportunity →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {opportunities.map((opportunity) => (
              <div
                key={opportunity._id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-2">
                  <h3 className="font-semibold text-foreground">
                    {opportunity.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {opportunity.companyName} · {opportunity.location}
                  </p>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-main px-3 py-1">
                      {opportunity.type.replaceAll("_", " ")}
                    </span>

                    <span className="rounded-full bg-main px-3 py-1 capitalize">
                      {opportunity.workMode}
                    </span>

                    <span className="rounded-full bg-main px-3 py-1 capitalize">
                      {opportunity.status}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 gap-3">
                  <Link
                    href={`/opportunities/${opportunity._id}/edit`}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedOpportunity({
                        id: opportunity._id,
                        title: opportunity.title,
                      })
                    }
                    className="text-sm font-semibold text-error hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </DashboardSectionCard>
      {selectedOpportunity && (
        <DeleteOpportunityDialog
          opportunityId={selectedOpportunity.id}
          opportunityTitle={selectedOpportunity.title}
          open={!!selectedOpportunity}
          onOpenChange={(open) => {
            if (!open) setSelectedOpportunity(null);
          }}
        />
      )}
    </section>
  );
}