
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';


interface InterestsSectionProps {
  profile: IProfile;
}

const InterestsSection: React.FC<InterestsSectionProps> = ({ profile }) => {
  const interests = profile.interests ?? [];
  return (
    <ProfileSection title='Interests'>
      {interests.length > 0 ? (
        <p className="text-sm leading-7">
          {interests.join(" · ")}
        </p>
      )
        : (
          <p className="text-sm text-muted-foreground">
            Add your interests.
          </p>
        )
      }
    </ProfileSection >
  )
}

export default InterestsSection;