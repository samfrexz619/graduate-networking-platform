
import React from 'react';
import {
  UsersRound,
  CalendarDays,
  MessageSquareText,
} from "lucide-react";

import DashboardWelcome from "./DashboardWelcome";
import DashboardSectionCard from "./DashboardSectionCard";



const MentorDashboardView = () => {
  return (
    <div className="w-full max-w-7xl space-y-8">
      <DashboardWelcome
        description="Share your experience, support emerging professionals and make an impact."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <DashboardSectionCard
          title="My mentees"
          description="View and manage your mentoring relationships."
          icon={<UsersRound size={20} />}
        />

        <DashboardSectionCard
          title="Mentoring sessions"
          description="Keep track of your mentoring activities and sessions."
          icon={<CalendarDays size={20} />}
        />

        <DashboardSectionCard
          title="Messages"
          description="Stay connected with your professional network."
          icon={<MessageSquareText size={20} />}
        />
      </div>

      <DashboardSectionCard
        title="Mentoring activity"
        description="Your mentoring activity and upcoming engagements will appear here."
      />
    </div>
  );
}

export default MentorDashboardView;
