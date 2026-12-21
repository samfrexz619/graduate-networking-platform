
import React from 'react';
import {
  BriefcaseBusiness,
  UsersRound,
  ClipboardList,
} from "lucide-react";

import DashboardWelcome from "./DashboardWelcome";
import DashboardSectionCard from "./DashboardSectionCard";

const RecruiterDashboardView = () => {
  return (
    <div className="w-full max-w-7xl space-y-8">
      <DashboardWelcome
        description="Find emerging talent, manage opportunities and build your future workforce."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <DashboardSectionCard
          title="Manage opportunities"
          description="Create, publish and manage your job opportunities."
          icon={<BriefcaseBusiness size={20} />}
        />

        <DashboardSectionCard
          title="Discover candidates"
          description="Find students and graduates with the skills your organisation needs."
          icon={<UsersRound size={20} />}
        />

        <DashboardSectionCard
          title="Applications"
          description="Review and manage applications for your opportunities."
          icon={<ClipboardList size={20} />}
        />
      </div>

      <DashboardSectionCard
        title="Recruitment activity"
        description="Your published opportunities and recruitment activity will appear here."
      />
    </div>
  );
}

export default RecruiterDashboardView;
