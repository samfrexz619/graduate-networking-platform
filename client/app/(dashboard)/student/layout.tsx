import RoleGuard from "@/features/auth/components/RoleGuard";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["student"]}>
      {children}
    </RoleGuard>
  );
}