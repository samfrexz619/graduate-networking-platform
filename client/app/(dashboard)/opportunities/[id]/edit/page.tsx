import OpportunityForm from "@/features/opportunities/components/OpportunityForm";


interface EditOpportunityPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditOpportunityPage({
  params,
}: EditOpportunityPageProps) {
  const { id } = await params;

  return <OpportunityForm mode="edit" opportunityId={id} />;
}