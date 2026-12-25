
import PublicProfilePage from "@/features/profile/components/PublicProfilePage";

interface PageProps {
  params: Promise<{
    userId: string;
  }>;
}

export default async function PublicProfileRoute({
  params,
}: PageProps) {
  const { userId } = await params;

  return <PublicProfilePage userId={userId} />;
}
