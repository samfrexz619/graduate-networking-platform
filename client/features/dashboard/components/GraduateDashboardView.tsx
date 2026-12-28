
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  CircleUserRound,
  GraduationCap,
  LoaderCircle,
  Network,
  Sparkles,
  UserRound,
} from "lucide-react";

import DashboardWelcome from "./DashboardWelcome";
import DashboardSectionCard from "./DashboardSectionCard";
import StatCard from "./StatCard";

import { useConnections } from "@/features/connections/hooks/useConnections";
import { useCareerRecommendations } from "@/features/careers/hooks/useCareerRecommendations";
import { useOpportunityRecommendations } from "@/features/opportunities/hooks/useOpportunities";
import { useProfile } from "@/features/profile/hooks/queries/useProfile";
// import { useProfile } from "@/features/profile/hooks/useProfile";

const GraduateDashboardView = () => {
  const {
    data: connectionsData,
    isPending: connectionsLoading,
    isError: connectionsError,
  } = useConnections();

  const {
    data: careerData,
    isPending: careerLoading,
    isError: careerError,
  } = useCareerRecommendations();

  const {
    data: opportunityData,
    isPending: opportunitiesLoading,
    isError: opportunitiesError,
  } = useOpportunityRecommendations();

  const {
    data: profileResponse,
    isPending: profileLoading,
    isError: profileError,
  } = useProfile();

  const connections = connectionsData?.data ?? [];
  const recommendations = careerData?.data?.recommendations;
  const profile = profileResponse?.data;
  const opportunityRecommendations = opportunityData?.data ?? [];

  const careerSummary = recommendations?.careerSummary;
  const nextStep = recommendations?.overallRecommendations?.[0];

  const profileCompletionItems = [
    Boolean(profile?.headline),
    Boolean(profile?.bio),
    Boolean(profile?.location),
    Boolean(profile?.skills?.length),
    Boolean(profile?.interests?.length),
    Boolean(profile?.careerGoals?.length),
    Boolean(profile?.education?.length),
    Boolean(profile?.experience?.length),
    Boolean(profile?.linkedinUrl || profile?.githubUrl),
  ];

  const profileCompletion = profile
    ? Math.round(
      (profileCompletionItems.filter(Boolean).length /
        profileCompletionItems.length) *
      100,
    )
    : 0;

  return (
    <section className="w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <DashboardWelcome description="Your next career opportunity starts with the right connections, relevant experience and continuous professional development." />

      {/* Overview statistics */}
      <section
        aria-label="Graduate dashboard overview"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <StatCard
          cardTitle="Connections"
          cardDesc="Your professional network"
          cardStat={connectionsLoading ? "..." : connections.length}
        />

        <StatCard
          cardTitle="Opportunity matches"
          cardDesc="Personalised career opportunities"
          cardStat={
            opportunitiesLoading ? "..." : opportunityRecommendations.length
          }
        />

        <StatCard
          cardTitle="Profile completion"
          cardDesc="Your professional profile progress"
          cardStat={profileLoading ? "..." : `${profileCompletion}%`}
        />
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-6">
          {/* Career recommendations */}
          <DashboardSectionCard
            title="Your career direction"
            description="AI-powered career guidance based on your professional profile."
            icon={<Sparkles size={20} />}
          >
            {careerLoading ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading your career guidance...
              </div>
            ) : careerError ? (
              <p className="text-sm text-muted-foreground">
                We couldn't load your career recommendations. Please try again
                later.
              </p>
            ) : recommendations ? (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-foreground">
                  {careerSummary}
                </p>

                {nextStep && (
                  <div className="space-y-2 rounded-lg bg-main p-4">
                    <div className="flex items-center gap-2 text-primary">
                      <CheckCircle2 size={16} />
                      <p className="text-xs font-semibold uppercase tracking-wide">
                        Your recommended next step
                      </p>
                    </div>

                    <p className="text-sm text-foreground">{nextStep}</p>
                  </div>
                )}

                <Link
                  href="/career/recommendations"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Explore your career recommendations
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  You haven't generated your career recommendations yet.
                  Get personalised guidance to help plan your next career move.
                </p>

                <Link
                  href="/career/recommendations"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Generate career recommendations
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </DashboardSectionCard>

          {/* Opportunity recommendations */}
          <DashboardSectionCard
            title="Opportunities worth exploring"
            description="Discover opportunities that align with your skills and career goals."
            icon={<BriefcaseBusiness size={20} />}
          >
            {opportunitiesLoading ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Finding relevant opportunities...
              </div>
            ) : opportunitiesError ? (
              <p className="text-sm text-muted-foreground">
                We couldn't load your opportunity recommendations at the
                moment.
              </p>
            ) : opportunityRecommendations.length > 0 ? (
              <div className="space-y-3">
                {opportunityRecommendations.slice(0, 3).map((item) => (
                  <article
                    key={item.opportunity._id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-semibold text-foreground">
                          {item.opportunity.title}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {item.opportunity.companyName}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {item.opportunity.location} ·{" "}
                          {item.opportunity.workMode}
                        </p>
                      </div>

                      <span className="w-fit shrink-0 rounded-full bg-main px-3 py-1 text-xs font-semibold text-primary">
                        {item.matchScore}% match
                      </span>
                    </div>

                    {item.matchReasons?.length > 0 && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {item.matchReasons[0]}
                      </p>
                    )}
                  </article>
                ))}

                <Link
                  href="/opportunities"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Explore all opportunities
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  There are no personalised opportunity matches available
                  yet. Keep your profile and career goals up to date to improve
                  your recommendations.
                </p>

                <Link
                  href="/opportunities"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Browse opportunities
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </DashboardSectionCard>

          {/* Professional network */}
          <DashboardSectionCard
            title="Your professional network"
            description="Build relationships that can support your career journey."
            icon={<Network size={20} />}
          >
            {connectionsLoading ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading your network...
              </div>
            ) : connectionsError ? (
              <p className="text-sm text-muted-foreground">
                We couldn't load your connections at the moment.
              </p>
            ) : connections.length > 0 ? (
              <div className="space-y-3">
                {connections.slice(0, 5).map((connection) => (
                  <div
                    key={connection.connectionId}
                    className="flex min-w-0 items-center gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-main font-semibold text-primary">
                      {connection.user.profilePicture ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={connection.user.profilePicture}
                          alt={`${connection.user.firstName} ${connection.user.lastName}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>
                          {connection.user.firstName?.charAt(0)}
                          {connection.user.lastName?.charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {connection.user.firstName} {connection.user.lastName}
                      </p>

                      <p className="truncate text-xs text-muted-foreground">
                        {connection.user.headline ||
                          "Professional connection"}
                      </p>
                    </div>
                  </div>
                ))}

                <Link
                  href="/network"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  View your network
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Your professional network is just getting started. Connect
                  with other graduates, students and experienced professionals.
                </p>

                <Link
                  href="/network"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Discover professionals
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </DashboardSectionCard>
        </div>

        {/* Right-hand dashboard column */}
        <aside className="min-w-0 space-y-6">
          {/* Profile progress */}
          <DashboardSectionCard
            title="Professional profile"
            description="Showcase your experience, qualifications and professional strengths."
            icon={<CircleUserRound size={20} />}
          >
            {profileLoading ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading your profile...
              </div>
            ) : profileError ? (
              <p className="text-sm text-muted-foreground">
                We couldn't load your profile information.
              </p>
            ) : profile ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Profile completion
                  </span>

                  <span className="text-sm font-semibold text-primary">
                    {profileCompletion}%
                  </span>
                </div>

                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-label="Profile completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={profileCompletion}
                >
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  {!profile.headline && (
                    <p>• Add a professional headline.</p>
                  )}
                  {!profile.bio && <p>• Write a professional summary.</p>}
                  {!profile.skills?.length && (
                    <p>• Showcase your professional skills.</p>
                  )}
                  {!profile.experience?.length && (
                    <p>• Add your employment or project experience.</p>
                  )}
                  {!profile.education?.length && (
                    <p>• Add your qualifications.</p>
                  )}
                  {!profile.careerGoals?.length && (
                    <p>• Define your career goals.</p>
                  )}

                  {profileCompletion === 100 && (
                    <p className="flex items-center gap-2 text-primary">
                      <CheckCircle2 size={16} />
                      Your profile information is complete.
                    </p>
                  )}
                </div>

                <Link
                  href="/profile"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Manage your profile
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  You haven't created your professional profile yet. Add your
                  qualifications, skills and experience to get started.
                </p>

                <Link
                  href="/profile"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Create your profile
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </DashboardSectionCard>

          {/* Quick actions */}
          <DashboardSectionCard
            title="Career quick actions"
            description="Take the next step in your professional journey."
            icon={<GraduationCap size={20} />}
          >
            <div className="space-y-2">
              <Link
                href="/opportunities"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} />
                  Find opportunities
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>

              <Link
                href="/career/recommendations"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <Sparkles size={16} />
                  Explore career guidance
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>

              <Link
                href="/network"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <Network size={16} />
                  Grow your network
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>

              <Link
                href="/profile"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <UserRound size={16} />
                  Update your profile
                </span>
                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>
            </div>
          </DashboardSectionCard>
        </aside>
      </div>
    </section>
  );
};

export default GraduateDashboardView;
