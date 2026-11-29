import type { IProfile } from "../types/profile.types";
import ProfileSection from "./ProfileSection";

export function ProfileVisibilitySection({
  profile,
}: {
  profile: IProfile;
}) {
  return (
    <ProfileSection title="Profile visibility">
      <p className="text-sm leading-6 text-muted-foreground">
        {profile.isPublic
          ? "Your profile is visible to other Orbit-Grad members."
          : "Your profile is currently private."}
      </p>

      <p className="mt-2 text-xs text-muted-foreground">
        Your email address remains private.
      </p>

      <button
        type="button"
        className="mt-4 text-sm font-medium text-primary hover:underline"
      >
        Manage visibility →
      </button>
    </ProfileSection>
  );
}