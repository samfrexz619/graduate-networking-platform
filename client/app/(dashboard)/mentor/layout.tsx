import RoleGuard from "@/features/auth/components/RoleGuard";

export default function MentorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["mentor"]}>
      {children}
    </RoleGuard>
  );
}