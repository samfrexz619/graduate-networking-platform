import DashboardSectionCard from '@/features/dashboard/components/DashboardSectionCard';
import StudentOpportunityDiscovery from '@/features/opportunities/components/StudentOpportunityDiscovery';

const OpportunityRoute = () => {
  return (
    <StudentOpportunityDiscovery />
    // <section className="w-full max-w-285 space-y-6 p-8">
    //   <div className="space-y-1">
    //     <h1 className="text-2xl font-bold text-foreground">
    //       Discover Opportunities
    //     </h1>

    //     <p className="text-sm text-muted-foreground">
    //       Explore opportunities that can help you take the next step in your career.
    //     </p>
    //   </div>

    //   <DashboardSectionCard
    //     title="Explore opportunities"
    //     description="Discover graduate jobs, internships, placements and graduate schemes."
    //   >
    //     <div className="py-8 text-center">
    //       <p className="font-medium text-foreground">
    //         Opportunities are coming soon.
    //       </p>

    //       <p className="mt-2 text-sm text-muted-foreground">
    //         We're preparing opportunities to help you discover your next career move.
    //       </p>
    //     </div>
    //   </DashboardSectionCard>
    // </section>
  );
}

export default OpportunityRoute;
