
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';


interface AboutSectionProps {
  profile: IProfile;
}

const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <ProfileSection title='About'>
      {profile.bio ? (
        <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
          {profile.bio}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Tell people a little about yourself, your interests and
          what you're looking to achieve.
        </p>
      )}
    </ProfileSection>
  )
}

export default AboutSection