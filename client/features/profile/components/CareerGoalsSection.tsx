
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';



interface CareerGoalsSectionProps {
  profile: IProfile;

}
const CareerGoalsSection: React.FC<CareerGoalsSectionProps> = ({ profile }) => {
  const goals = profile.careerGoals ?? [];
  return (
    <ProfileSection title='Career goals'>
      {
        goals.length > 0 ? (
          <div className='space-y-5'>
            {goals.map((goal, index) => (
              <article key={`${goal.targetRole}-${index}`}>
                <h3 className="text-sm font-semibold text-primary">
                  {goal.targetRole}
                </h3>

                {goal.description && (
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {goal.description}
                  </p>
                )}

                {goal.preferredLocations?.length ? (
                  <p className="mt-4 text-sm text-muted-foreground">
                    {goal.preferredLocations.join(" · ")}
                  </p>
                ) : null}

                {goal.preferredIndustries?.length ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {goal.preferredIndustries.join(" · ")}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        )
          : (
            <p className="text-sm text-muted-foreground">
              Add your career goals.
            </p>
          )
      }
    </ProfileSection >
  )
}

export default CareerGoalsSection;