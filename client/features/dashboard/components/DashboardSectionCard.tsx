
import React from 'react';


interface DashboardSectionCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}


const DashboardSectionCard: React.FC<DashboardSectionCardProps> = (props) => {
  const {
    title,
    description,
    icon,
    children
  } = props;
  return (
    <section className="rounded-xl border border-border bg-white p-5 space-y-4">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="rounded-lg bg-main p-2 text-primary">
            {icon}
          </div>
        )}

        <div className="space-y-1">
          <h2 className="font-semibold text-foreground">
            {title}
          </h2>

          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default DashboardSectionCard;
