import React from 'react';
import ProfileSection from '../ProfileSection';
import TagInput from './TagInput';




const InterestsForm: React.FC = () => {

  return (
    <ProfileSection title="Interests">
      <TagInput
        name="interests"
        placeholder="Add an interest, e.g. Accessibility"
      />
    </ProfileSection>
  )
}

export default InterestsForm