
import React from 'react';
import { ArrowRight, ListChecks } from "lucide-react";

interface CareerNextStepsProps {
  steps: string[];
}



const CareerNextSteps: React.FC<CareerNextStepsProps> = ({ steps }) => {
  return (
    <section className="rounded-xl border bg-white p-6">
      <div className="mb-5 flex items-center gap-2">
        <ListChecks className="h-5 w-5 text-purple-600" />
        <h3 className="font-semibold text-gray-900">
          Recommended next steps
        </h3>
      </div>

      {steps.length ? (
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={`${index}-${step}`} className="flex gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-semibold text-purple-700">
                {index + 1}
              </div>

              <p className="text-sm leading-6 text-gray-600">
                {step}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">
          No next steps available.
        </p>
      )}
    </section>
  );
}

export default CareerNextSteps;
