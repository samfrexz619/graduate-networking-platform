
import React from 'react';
import { Sparkles } from "lucide-react";


interface CareerSummaryProps {
  summary: string;
  generatedAt: string;
  cached: boolean;
}



const CareerSummary: React.FC<CareerSummaryProps> = (props) => {

  const { summary, generatedAt, cached } = props;

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(generatedAt));
  return (
    <section className="rounded-xl border bg-white p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-purple-100 p-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">
              Your career overview
            </h2>
            <p className="text-xs text-gray-500">
              Personalised AI career insights
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400">
          Generated {formattedDate}
        </p>
      </div>

      <p className="mt-5 text-sm leading-7 text-gray-600">
        {summary}
      </p>
    </section>
  );
}

export default CareerSummary;
