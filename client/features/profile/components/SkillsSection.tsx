
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';


interface SkillsSectionProps {
  profile: IProfile;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ profile }) => {

  const skills = profile.skills ?? [];
  return (
    <ProfileSection title="Skills">
      {
        skills.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-secondary px-2 py-1 text-14"
              >
                {skill}
              </span>
            ))}
          </div>
        )
          : (
            <p className="text-sm text-muted-foreground">
              Add your skills.
            </p>
          )
      }
    </ProfileSection >
  )
}

export default SkillsSection