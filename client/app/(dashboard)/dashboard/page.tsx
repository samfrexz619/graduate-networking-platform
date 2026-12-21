"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/queries/useAuth";

const roleRoutes = {
  student: "/student",
  graduate: "/graduate",
  mentor: "/mentor",
  recruiter: "/recruiter",
} as const;

export default function DashboardRedirect() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/auth/login");
      return;
    }

    router.replace(roleRoutes[user.role]);
  }, [user, isLoading, router]);
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <p className="text-muted-foreground text-sm">
        Taking you to your dashboard...
      </p>
    </div>
  );

}

