
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';


interface ProfessionalLink {
  label: string;
  url?: string;
}

interface ProfessionalLinksSectionProps {
  profile: IProfile;
}

const ProfessionalLinksSection: React.FC<ProfessionalLinksSectionProps> = ({ profile }) => {

  const links: ProfessionalLink[] = [
    {
      label: "LinkedIn",
      url: profile.linkedinUrl,
    },
    {
      label: "GitHub",
      url: profile.githubUrl,
    },
    {
      label: "Portfolio",
      url: profile.portfolioUrl,
    },
  ];

  const availableLinks = links.filter(
    (link) => Boolean(link.url)
  )
  return (
    <ProfileSection title="Find me elsewhere">
      {availableLinks.length > 0 ? (
        <div className="space-y-3">
          {availableLinks.map(link => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block break-all text-sm font-medium text-primary hover:underline"
            >
              {link.url?.replace(/^https?:\/\//, "")} ↗
            </a>
          ))}
        </div>
      )
        : (
          <p className="text-sm text-muted-foreground">
            Add your professional links.
          </p>
        )
      }
    </ProfileSection >
  )
}

export default ProfessionalLinksSection;