
import React from 'react';
import type { IProfile } from "../types/profile.types";
import ProfileSection from './ProfileSection';



interface CareerGoalsSectionProps {
  profile: IProfile;

}
const CareerGoalsSection: React.FC<CareerGoalsSectionProps> = ({ profile }) => {
  return (
    <div>CareerGoalsSection</div>
  )
}

export default CareerGoalsSection