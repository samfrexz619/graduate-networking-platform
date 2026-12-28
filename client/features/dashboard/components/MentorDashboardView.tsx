
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  CircleUserRound,
  MessageSquareText,
  Network,
  UserRound,
  UsersRound,
  CalendarDays,
  LoaderCircle,
} from "lucide-react";

import DashboardWelcome from "./DashboardWelcome";
import DashboardSectionCard from "./DashboardSectionCard";
import StatCard from "./StatCard";

import { useConnections } from "@/features/connections/hooks/useConnections";
import { useProfile } from "@/features/profile/hooks/queries/useProfile";
// import { useProfile } from "@/features/profile/hooks/useProfile";

const MentorDashboardView = () => {
  const {
    data: connectionsData,
    isPending: connectionsLoading,
    isError: connectionsError,
  } = useConnections();

  const {
    data: profileResponse,
    isPending: profileLoading,
    isError: profileError,
  } = useProfile();

  const connections = connectionsData?.data ?? [];
  const profile = profileResponse?.data;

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
      <DashboardWelcome description="Share your professional experience, build meaningful connections and prepare to support the next generation of professionals." />

      {/* Overview statistics */}
      <section
        aria-label="Mentor dashboard overview"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <StatCard
          cardTitle="Connections"
          cardDesc="Your professional network"
          cardStat={connectionsLoading ? "..." : connections.length}
        />

        <StatCard
          cardTitle="Profile completion"
          cardDesc="Your professional profile progress"
          cardStat={profileLoading ? "..." : `${profileCompletion}%`}
        />

        <StatCard
          cardTitle="Mentoring features"
          cardDesc="Mentee management and sessions"
          cardStat="Coming soon"
        />
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-6">
          {/* Mentoring availability */}
          <DashboardSectionCard
            title="Your mentoring journey"
            description="OrbitGrad is working towards connecting experienced professionals with students and graduates seeking career guidance."
            icon={<UsersRound size={20} />}
          >
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-main p-4">
                <p className="font-semibold text-foreground">
                  Mentoring features are coming soon
                </p>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Dedicated mentee management and mentoring session
                  functionality are not available yet. In the meantime, you
                  can build your professional presence and connect with other
                  members of the OrbitGrad community.
                </p>
              </div>

              <Link
                href="/profile"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Complete your mentor profile
                <ArrowRight size={15} />
              </Link>
            </div>
          </DashboardSectionCard>

          {/* Professional network */}
          <DashboardSectionCard
            title="Your professional network"
            description="Stay connected with professionals in the OrbitGrad community."
            icon={<Network size={20} />}
          >
            {connectionsLoading ? (
              <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading your connections...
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
                  with students, graduates and other professionals.
                </p>

                <Link
                  href="/network"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Discover people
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
            title="Your mentor profile"
            description="Help the community understand your professional background and areas of expertise."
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
                    <p>• Add your professional headline.</p>
                  )}

                  {!profile.bio && (
                    <p>• Write about your professional experience.</p>
                  )}

                  {!profile.skills?.length && (
                    <p>• Add your areas of expertise.</p>
                  )}

                  {!profile.experience?.length && (
                    <p>• Showcase your work experience.</p>
                  )}

                  {!profile.education?.length && (
                    <p>• Add your educational background.</p>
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
                  You haven't created your professional profile yet. Add
                  information about your experience, skills and expertise.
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
            title="Quick actions"
            description="Manage your professional presence and stay connected."
            icon={<UserRound size={20} />}
          >
            <div className="space-y-2">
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

              <Link
                href="/network"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <Network size={16} />
                  Discover people
                </span>

                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>

              <Link
                href="/messages"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <MessageSquareText size={16} />
                  Open messages
                </span>

                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>

              <Link
                href="/notifications"
                className="flex items-center justify-between rounded-lg border border-border p-3 text-sm transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <Bell size={16} />
                  View notifications
                </span>

                <ArrowRight size={16} className="text-muted-foreground" />
              </Link>
            </div>
          </DashboardSectionCard>

          {/* Future functionality */}
          <DashboardSectionCard
            title="Mentoring tools"
            description="Features planned for a future OrbitGrad update."
            icon={<CalendarDays size={20} />}
          >
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <UsersRound
                  size={18}
                  className="mt-0.5 shrink-0 text-muted-foreground"
                />

                <div>
                  <p className="text-sm font-medium text-foreground">
                    Mentee management
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Manage mentoring relationships and mentee progress.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarDays
                  size={18}
                  className="mt-0.5 shrink-0 text-muted-foreground"
                />

                <div>
                  <p className="text-sm font-medium text-foreground">
                    Mentoring sessions
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Organise and keep track of mentoring sessions.
                  </p>
                </div>
              </div>

              <span className="inline-block rounded-full bg-main px-3 py-1 text-xs font-semibold text-primary">
                Coming soon
              </span>
            </div>
          </DashboardSectionCard>
        </aside>
      </div>
    </section>
  );
};

export default MentorDashboardView;
