import RoleGuard from "@/features/auth/components/RoleGuard";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["recruiter"]}>
      {children}
    </RoleGuard>
  );
}