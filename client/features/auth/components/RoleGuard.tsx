"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/queries/useAuth";
import type { UserRole } from "@/features/auth/types/auth.types";

const roleRoutes: Record<UserRole, string> = {
  student: "/student",
  graduate: "/graduate",
  mentor: "/mentor",
  recruiter: "/recruiter",
};

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}

const RoleGuard: React.FC<RoleGuardProps> = (props) => {
  const { allowedRoles, children } = props;

  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/auth/login");
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      router.replace(roleRoutes[user.role]);
    }
  }, [user, isLoading, allowedRoles, router])


  if (isLoading || !user || !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-muted-foreground text-sm">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  return (
    <>
      {children}
    </>
  );
}

export default RoleGuard;
