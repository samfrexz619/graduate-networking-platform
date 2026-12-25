"use client";

import React, { type ReactNode } from 'react'
import type { IProfile, PublicProfileUser } from '../types/profile.types';
import { useAuth } from '@/hooks/queries/useAuth';
import ProfileHeader from './ProfileHeader';
import AboutSection from './AboutSection';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';
import { ProfileSidebar } from './ProfileSidebar';



interface ProfileOverviewProps {
  profile: IProfile;
  viewMode?: "owner" | "public";
  profileUser?: PublicProfileUser;
  headerActions?: ReactNode;

}


const ProfileOverview: React.FC<ProfileOverviewProps> = (props) => {
  const { profile, profileUser, viewMode = "owner", headerActions } = props;

  const { user } = useAuth();

  const displayedUser = viewMode === "public" ? profileUser : user;

  if (!displayedUser) {
    return null;
  }

  return (
    <div className="space-y-5">
      <ProfileHeader
        firstName={displayedUser.firstName}
        lastName={displayedUser.lastName}
        headline={profile.headline}
        location={profile.location}
        profilePicture={profile.profilePicture}
        viewMode={viewMode}
        headerActions={headerActions}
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
        <ProfileSidebar profile={profile} viewMode={viewMode} />
      </section>
    </div>
  )
}

export default ProfileOverview;