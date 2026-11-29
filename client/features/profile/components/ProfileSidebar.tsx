import type { IProfile } from "../types/profile.types";
import SkillsSection from "./SkillsSection";
// import { CareerGoalsSection } from "./CareerGoalsSection";
// import { InterestsSection } from "./InterestsSection";
// import { ProfessionalLinksSection } from "./ProfessionalLinksSection";
// import { ProfileVisibilitySection } from "./ProfileVisibilitySection";

export function ProfileSidebar({
  profile,
}: {
  profile: IProfile;
}) {
  return (
    <aside className="space-y-5">
      <SkillsSection profile={profile} />

      {/* <CareerGoalsSection profile={profile} />

      <InterestsSection profile={profile} />

      <ProfessionalLinksSection profile={profile} />

      <ProfileVisibilitySection profile={profile} /> */}
    </aside>
  );
}