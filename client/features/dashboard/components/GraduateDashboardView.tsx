
import React from 'react';
import { BriefcaseBusiness, Sparkles, UsersRound } from "lucide-react";
import DashboardWelcome from './DashboardWelcome';
import DashboardSectionCard from './DashboardSectionCard';


const GraduateDashboardView: React.FC = () => {
  return (
    <div className="w-full max-w-7xl space-y-8">
      <DashboardWelcome
        description="Your next career opportunity starts with the right connections and preparation."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <DashboardSectionCard
          title="Discover opportunities"
          description="Explore graduate jobs, internships and graduate schemes."
          icon={<BriefcaseBusiness size={20} />}
        />

        <DashboardSectionCard
          title="Career recommendations"
          description="Get AI-powered guidance based on your professional profile."
          icon={<Sparkles size={20} />}
        />

        <DashboardSectionCard
          title="Build your network"
          description="Connect with professionals and expand your career network."
          icon={<UsersRound size={20} />}
        />
      </div>

      <DashboardSectionCard
        title="Your career journey"
        description="Your professional development activity will appear here."
      />
    </div>
  );
}

export default GraduateDashboardView;
