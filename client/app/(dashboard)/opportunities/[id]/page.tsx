import StudentOpportunityDetails from '@/features/opportunities/components/StudentOpportunityDetails';
import React from 'react';


interface OpportunityDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const OpportunityDetailsPage: React.FC<OpportunityDetailsPageProps> = async ({ params }) => {

  const { id } = await params;
  return <StudentOpportunityDetails opportunityId={id} />;
}

export default OpportunityDetailsPage;
