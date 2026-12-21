"use client";

import React from 'react';
import StatCard from './StatCard';
import { useAuth } from '@/hooks/queries/useAuth';
import Link from 'next/link';
import { useConnections } from '@/features/connections/hooks/useConnections';
import { useCareerRecommendations } from '@/features/careers/hooks/useCareerRecommendations';
import DashboardSectionCard from './DashboardSectionCard';




const DashboardView: React.FC = () => {

  const { user, isAuthenticated, isLoading } = useAuth();
  const { data: connectionsData, isLoading: connectionsLoading } =
    useConnections();

  const connections = connectionsData?.data ?? [];
  const connectionCount = connections.length;

  const {
    data: careerData,
    isLoading: careerLoading,
    isError: careerError,
  } = useCareerRecommendations();

  const recommendations = careerData?.data.recommendations;

  const careerSummary = recommendations?.careerSummary;

  const nextStep = recommendations?.overallRecommendations?.[0];

  const hour = new Date().getHours();
  let greeting;

  switch (true) {
    case hour < 12:
      greeting = "Good morning";
      break;
    case hour < 18:
      greeting = "Good afternoon";
      break;
    default:
      greeting = "Good evening"
  }

  return (
    <section className='w-full p-8 space-y-6 max-w-285'>
      <div>
        <h2 className='text-foreground font-bold text-3xl'>{greeting}, {user?.firstName} 👋</h2>
        <p>A few meaningful steps towards your next chapter.</p>
      </div>
      <section className='w-full grid grid-cols-3 gap-4'>
        <StatCard
          cardTitle="Connections"
          cardDesc="Your professional network"
          cardStat={connectionsLoading ? "..." : connectionCount}
        />
        <StatCard cardTitle='Role matches' cardDesc='4 new this week' cardStat={12} />
        <StatCard cardTitle='Mentor matches' cardDesc='Ready to help' cardStat={8} />
      </section>
      <section className='w-full flex'>
        <div className='w-200 space-y-6'>
          <DashboardSectionCard
            title="AI Career Insight"
            description="Your personalised career guidance"
          >
            {careerLoading ? (
              <p className="text-sm text-muted-foreground">
                Loading your career insights...
              </p>
            ) : careerError ? (
              <p className="text-sm text-muted-foreground">
                We couldn't load your career insights. Please try again later.
              </p>
            ) : recommendations ? (
              <div className="space-y-4">
                <p className="text-sm text-foreground leading-relaxed">
                  {careerSummary}
                </p>

                {nextStep && (
                  <div className="rounded-lg bg-main p-4 space-y-2">
                    <p className="text-xs font-semibold text-primary uppercase">
                      Recommended next step
                    </p>

                    <p className="text-sm text-foreground">
                      {nextStep}
                    </p>
                  </div>
                )}

                <Link
                  href="/dashboard/career/recommendations"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Explore all recommendations →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  You haven't generated your AI career recommendations yet.
                </p>

                <Link
                  href="/dashboard/career/recommendations"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Generate career recommendations →
                </Link>
              </div>
            )}
          </DashboardSectionCard>
          {/* <div className='w-full h-41.5 rounded-xl border border-border bg-main p-5'>
            <div className='space-y-4.5'>
              <h6 className='text-14 font-semibold text-primary'>✦ AI insight · A clearer next step</h6>
              <p>Your profile strongly matches frontend development opportunities. Consider adding accessibility testing and Next.js to strengthen your profile.</p>
              <Link href="#" className='text-14 font-semibold text-primary'>Explore your recommendations →</Link>
            </div>
          </div> */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Your Connections</h3>

            {connectionsLoading ? (
              <p className="text-sm text-muted-foreground">
                Loading your connections...
              </p>
            ) : connections.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                You haven't made any connections yet.
              </p>
            ) : (
              <div className="space-y-3">
                {connections.slice(0, 5).map((connection) => (
                  <div
                    key={connection.connectionId}
                    className="flex items-center gap-3 rounded-lg border border-border bg-white p-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-main font-semibold text-primary">
                      {connection.user.firstName.charAt(0)}
                    </div>

                    <div>
                      <p className="font-medium text-sm">
                        {connection.user.firstName} {connection.user.lastName}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {connection.user.headline || "Professional connection"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* right side */}
        <aside></aside>
      </section>
    </section>
  )
}

export default DashboardView;