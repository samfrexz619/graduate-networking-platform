
import React from 'react'
import type { IProfile } from '../types/profile.types';
import ProfileSection from './ProfileSection';


interface EducationSectionProps {
  profile: IProfile;
}

const EducationSection: React.FC<EducationSectionProps> = ({ profile }) => {

  const education = profile.education ?? [];
  return (
    <ProfileSection title='Education'>
      {
        education.length > 0 ? (
          <div>
            {education.map((item, index) => (
              <article key={`${item.institution}-${index}`} className='space-y-1'>
                <h3 className="font-semibold">
                  {item.institution}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.degree}
                  {item.fieldOfStudy && ` · ${item.fieldOfStudy}`}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.startYear}
                  {item.endYear
                    ? ` – ${item.endYear}`
                    : ""}
                </p>

                {item.grade && (
                  <p className="text-sm text-muted-foreground">
                    {item.grade}
                  </p>
                )}

                {item.description && (
                  <p className="pt-3 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )
          : (
            <p className="text-sm text-muted-foreground">
              Add your educational background.
            </p>
          )
      }
    </ProfileSection>
  )
}

export default EducationSection;