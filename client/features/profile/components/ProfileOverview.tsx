"use client";

import React from 'react'
import type { IProfile } from '../types/profile.types';
import { useAuth } from '@/hooks/queries/useAuth';
import ProfileHeader from './ProfileHeader';
import AboutSection from './AboutSection';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';
import { ProfileSidebar } from './ProfileSidebar';



interface ProfileOverviewProps {
  profile: IProfile;
}


const ProfileOverview: React.FC<ProfileOverviewProps> = ({ profile }) => {

  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-5">
      <ProfileHeader
        firstName={user.firstName}
        lastName={user.lastName}
        headline={profile.headline}
        location={profile.location}
        profilePicture={profile.profilePicture}
      />

      {/* main content */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(280px,0.9fr)]">
        {/* left */}
        <div className='space-y-6'>
          <AboutSection profile={profile} />
          <EducationSection profile={profile} />
          <ExperienceSection profile={profile} />
        </div>
        {/* right col */}
        <ProfileSidebar profile={profile} />
      </section>
    </div>
  )
}

export default ProfileOverview;