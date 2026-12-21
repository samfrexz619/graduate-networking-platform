import RoleGuard from "@/features/auth/components/RoleGuard";

export default function GraduateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["graduate"]}>
      {children}
    </RoleGuard>
  );
}