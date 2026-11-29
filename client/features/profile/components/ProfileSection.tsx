import { cn } from "cn";
import type { ReactNode } from "react";
import React from 'react'


interface ProfileSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}


const ProfileSection: React.FC<ProfileSectionProps> = (props) => {
  const { title, children, className } = props;
  return (
    <section className={cn("w-full border border-border shadow-sm rounded-xl bg-white p-6", className)}>
      <h2 className="text-base font-semibold tracking-tight">
        {title}
      </h2>

      <div className="mt-4">
        {children}
      </div>
    </section>
  )
}

export default ProfileSection