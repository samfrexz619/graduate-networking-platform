
"use client";

import { useAuth } from "@/hooks/queries/useAuth";

interface DashboardWelcomeProps {
  description: string;
}

export default function DashboardWelcome({
  description,
}: DashboardWelcomeProps) {
  const { user } = useAuth();

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 18
        ? "Good afternoon"
        : "Good evening";

  return (
    <section className="space-y-2">
      <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
        {greeting}, {user?.firstName} 👋
      </h1>

      <p className="text-muted-foreground">
        {description}
      </p>
    </section>
  );
}
