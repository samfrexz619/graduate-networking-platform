
import React from 'react'
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';



interface ExperienceSectionProps {
  profile: IProfile;
}



function formatDate(date?: Date | string) {
  if (!date) {
    return "";
  }

  return new Date(date).toLocaleDateString('en-GB', {
    month: "long",
    year: "numeric"
  });
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ profile }) => {

  const experiences = profile.experience ?? [];
  return (
    <ProfileSection title="Work experience">
      {experiences.length > 0 ? (
        <div className="divide-y">
          {
            experiences.map((experience, index) => (
              <article
                key={`${experience.company}-${index}`}
                className={`${index !== 0 ? "pt-5" : ""} ${index !== experiences.length - 1 ? "pb-5" : ""
                  } space-y-2`}
              >
                <h3 className="font-semibold">
                  {experience.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {experience.company}
                  {experience.location &&
                    ` · ${experience.location}`}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatDate(experience.startDate)}
                  {" – "}
                  {experience.currentlyWorking
                    ? "Present"
                    : formatDate(experience.endDate)}
                </p>

                {experience.employmentType && (
                  <p className="text-xs text-muted-foreground">
                    {experience.employmentType}
                  </p>
                )}

                {experience.description && (
                  <p className="pt-2 text-sm leading-6 text-muted-foreground">
                    {experience.description}
                  </p>
                )}

                {experience.skills?.length ? (
                  <p className="text-xs text-foreground">
                    {experience.skills.join(" · ")}
                  </p>
                ) : null}
              </article>
            ))
          }
        </div>
      )
        : (
          <p className="text-sm text-muted-foreground">
            Add your work experience, internships or volunteering.
          </p>
        )
      }
    </ProfileSection>
  )
}

export default ExperienceSection