
import React from 'react';


interface ProfileFormActionsProps {
  isSubmitting: boolean;
  onCancel: () => void;
}

const ProfileFormActions = ({ isSubmitting, onCancel }: ProfileFormActionsProps) => {
  return (
    <div className="sticky bottom-0 z-10 flex justify-end gap-3 border-t bg-background/95 py-4 backdrop-blur">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-accent disabled:opacity-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : "Save profile"}
      </button>
    </div>
  )
}

export default ProfileFormActions