import {
  LayoutDashboard,
  BriefcaseBusiness,
  Sparkles,
  UserRound,
  UsersRound,
  MessageSquareText,
  Bell,
  Settings,
  CalendarDays,
  ClipboardList,
  Building2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/features/auth/types/auth.types";


export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navigationConfig: Record<UserRole, NavigationItem[]> = {
  student: [
    {
      label: "Overview",
      href: "/student",
      icon: LayoutDashboard,
    },
    {
      label: "Opportunities",
      href: "/opportunities",
      icon: BriefcaseBusiness,
    },
    {
      label: "Career",
      href: "/career/recommendations",
      icon: Sparkles,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
    {
      label: "Network",
      href: "/network",
      icon: UsersRound,
    },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquareText,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ],

  graduate: [
    {
      label: "Overview",
      href: "/graduate",
      icon: LayoutDashboard,
    },
    {
      label: "Opportunities",
      href: "/opportunities",
      icon: BriefcaseBusiness,
    },
    {
      label: "Career Recommendations",
      href: "/career/recommendations",
      icon: Sparkles,
    },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
    {
      label: "Network",
      href: "/network",
      icon: UsersRound,
    },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquareText,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ],

  mentor: [
    {
      label: "Overview",
      href: "/mentor",
      icon: LayoutDashboard,
    },
    // {
    //   label: "My Mentees",
    //   href: "/mentor/mentees",
    //   icon: UsersRound,
    // },
    // {
    //   label: "Mentoring Sessions",
    //   href: "/mentor/sessions",
    //   icon: CalendarDays,
    // },
    {
      label: "My Profile",
      href: "/profile",
      icon: UserRound,
    },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquareText,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ],

  recruiter: [
    {
      label: "Overview",
      href: "/recruiter",
      icon: LayoutDashboard,
    },
    {
      label: "My Opportunities",
      href: "/opportunities/manage",
      icon: BriefcaseBusiness,
    },
    {
      label: "Find Candidates",
      href: "/recruiter/candidates",
      icon: UsersRound,
    },
    {
      label: "Applications",
      href: "/recruiter/applications",
      icon: ClipboardList,
    },
    {
      label: "Company Profile",
      href: "/recruiter/company-profile",
      icon: Building2,
    },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquareText,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ]
}