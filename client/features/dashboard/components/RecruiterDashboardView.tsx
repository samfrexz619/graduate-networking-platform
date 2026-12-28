
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock,
  LoaderCircle,
  MessageSquareText,
  Plus,
  XCircle,
} from "lucide-react";

import DashboardWelcome from "./DashboardWelcome";
import DashboardSectionCard from "./DashboardSectionCard";
import StatCard from "./StatCard";

import { useMyOpportunities } from "@/features/opportunities/hooks/useOpportunities";
import type {
  Opportunity,
  OpportunityStatus,
} from "@/features/opportunities/types/opportunity.types";

const statusStyles: Record<OpportunityStatus, string> = {
  published: "bg-green-50 text-green-700",
  draft: "bg-amber-50 text-amber-700",
  closed: "bg-gray-100 text-gray-600",
};

const statusLabels: Record<OpportunityStatus, string> = {
  published: "Published",
  draft: "Draft",
  closed: "Closed",
};

const opportunityTypeLabels: Record<string, string> = {
  graduate_job: "Graduate job",
  internship: "Internship",
  graduate_scheme: "Graduate scheme",
  placement: "Placement",
  apprenticeship: "Apprenticeship",
  full_time: "Full-time",
  part_time: "Part-time",
};

function formatDate(dateString: string) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function OpportunityStatusBadge({
  status,
}: {
  status: OpportunityStatus;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function RecentOpportunity({
  opportunity,
}: {
  opportunity: Opportunity;
}) {
  return (
    <article className="space-y-3 rounded-lg border border-border p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h3 className="font-semibold text-foreground">
            {opportunity.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            {opportunity.companyName}
          </p>
        </div>

        <OpportunityStatusBadge status={opportunity.status} />
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span>
          {opportunityTypeLabels[opportunity.type] ?? opportunity.type}
        </span>

        <span>{opportunity.location}</span>

        <span className="flex items-center gap-1">
          <CalendarDays size={13} />
          Created {formatDate(opportunity.createdAt)}
        </span>
      </div>

      {opportunity.applicationDeadline && (
        <p className="text-xs text-muted-foreground">
          Application deadline: {formatDate(opportunity.applicationDeadline)}
        </p>
      )}
    </article>
  );
}

const RecruiterDashboardView = () => {
  const {
    data: opportunitiesResponse,
    isPending,
    isError,
  } = useMyOpportunities();

  const opportunities = opportunitiesResponse?.data ?? [];

  const publishedCount = opportunities.filter(
    (item) => item.status === "published",
  ).length;

  const draftCount = opportunities.filter(
    (item) => item.status === "draft",
  ).length;

  const closedCount = opportunities.filter(
    (item) => item.status === "closed",
  ).length;

  const recentOpportunities = opportunities.slice(0, 5);

  return (
    <section className="w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <DashboardWelcome description="Manage your opportunities, reach emerging talent and build your organisation's future workforce." />

      {/* Primary action */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-semibold text-foreground">
            Manage your recruitment opportunities
          </h2>

          <p className="text-sm text-muted-foreground">
            Create and manage the opportunities your organisation shares on
            OrbitGrad.
          </p>
        </div>

        <Link
          href="/opportunities/manage"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={16} />
          Manage opportunities
        </Link>
      </div>

      {/* Opportunity statistics */}
      <section
        aria-label="Recruitment overview"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          cardTitle="Total opportunities"
          cardDesc="All your opportunity listings"
          cardStat={isPending ? "..." : opportunities.length}
        />

        <StatCard
          cardTitle="Published"
          cardDesc="Currently published listings"
          cardStat={isPending ? "..." : publishedCount}
        />

        <StatCard
          cardTitle="Drafts"
          cardDesc="Listings not yet published"
          cardStat={isPending ? "..." : draftCount}
        />

        <StatCard
          cardTitle="Closed"
          cardDesc="Listings no longer open"
          cardStat={isPending ? "..." : closedCount}
        />
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-6">
          {/* Recent opportunities */}
          <DashboardSectionCard
            title="Recent opportunities"
            description="A snapshot of the opportunities you've created."
            icon={<BriefcaseBusiness size={20} />}
          >
            {isPending ? (
              <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading your opportunities...
              </div>
            ) : isError ? (
              <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
                <CircleAlert
                  size={18}
                  className="mt-0.5 shrink-0 text-muted-foreground"
                />

                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    Unable to load your opportunities
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Please try again later or visit your opportunity
                    management page.
                  </p>
                </div>
              </div>
            ) : opportunities.length > 0 ? (
              <div className="space-y-3">
                {recentOpportunities.map((opportunity) => (
                  <RecentOpportunity
                    key={opportunity._id}
                    opportunity={opportunity}
                  />
                ))}

                <Link
                  href="/opportunities/manage"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  View all opportunities
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3 rounded-lg border border-dashed border-border p-5 text-center">
                <BriefcaseBusiness
                  size={28}
                  className="mx-auto text-muted-foreground"
                />

                <div className="space-y-1">
                  <p className="font-medium text-foreground">
                    No opportunities created yet
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Your opportunity listings will appear here once you create
                    them.
                  </p>
                </div>

                <Link
                  href="/opportunities/manage"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Get started
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </DashboardSectionCard>
        </div>

        {/* Right-hand dashboard column */}
        <aside className="min-w-0 space-y-6">
          {/* Status breakdown */}
          <DashboardSectionCard
            title="Opportunity status"
            description="Understand the current state of your listings."
            icon={<CheckCircle2 size={20} />}
          >
            {isPending ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading opportunity statistics...
              </div>
            ) : isError ? (
              <p className="text-sm text-muted-foreground">
                Opportunity status information is currently unavailable.
              </p>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2
                      size={17}
                      className="text-green-600"
                    />
                    <span>Published</span>
                  </div>

                  <span className="font-semibold tabular-nums">
                    {publishedCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock
                      size={17}
                      className="text-amber-600"
                    />
                    <span>Drafts</span>
                  </div>

                  <span className="font-semibold tabular-nums">
                    {draftCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <XCircle
                      size={17}
                      className="text-muted-foreground"
                    />
                    <span>Closed</span>
                  </div>

                  <span className="font-semibold tabular-nums">
                    {closedCount}
                  </span>
                </div>

                <div className="border-t border-border pt-3">
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Published share</span>
                    <span>
                      {opportunities.length > 0
                        ? `${Math.round(
                          (publishedCount / opportunities.length) * 100,
                        )}%`
                        : "0%"}
                    </span>
                  </div>

                  <div
                    className="h-2 w-full overflow-hidden rounded-full bg-muted"
                    role="progressbar"
                    aria-label="Published opportunities share"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={
                      opportunities.length > 0
                        ? Math.round(
                          (publishedCount / opportunities.length) * 100,
                        )
                        : 0
                    }
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{
                        width: `${opportunities.length > 0
                          ? (publishedCount / opportunities.length) * 100
                          : 0
                          }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </DashboardSectionCard>

          {/* Quick actions */}
          <DashboardSectionCard
            title="Recruitment quick actions"
            description="Manage your organisation's opportunity listings."
            icon={<BriefcaseBusiness size={20} />}
          >
            <div className="space-y-2">
              <Link
                href="/opportunities/manage"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} />
                  Manage opportunities
                </span>

                <ArrowRight
                  size={16}
                  className="text-muted-foreground"
                />
              </Link>

              <Link
                href="/messages"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <MessageSquareText size={16} />
                  Open messages
                </span>

                <ArrowRight
                  size={16}
                  className="text-muted-foreground"
                />
              </Link>

              <Link
                href="/notifications"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <CircleAlert size={16} />
                  View notifications
                </span>

                <ArrowRight
                  size={16}
                  className="text-muted-foreground"
                />
              </Link>
            </div>
          </DashboardSectionCard>
        </aside>
      </div>
    </section>
  );
};

export default RecruiterDashboardView;
