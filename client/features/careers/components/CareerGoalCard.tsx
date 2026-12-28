
import React from 'react';
import { BriefcaseBusiness, Target } from "lucide-react";

import type {
  CareerGoalRecommendation,
} from "../types/career.types";

import CareerSkills from "./CareerSkills";
import CareerNextSteps from "./CareerNextSteps";
import {
  getSuitabilityLabel,
} from "../utils/career.utils";
import { cn } from 'cn';
import SkillGapAnalysis from './SkillGapAnalysis';


interface CareerGoalCardProps {
  recommendation: CareerGoalRecommendation;
}


const suitabilityStyles = {
  strong: "bg-green-100 text-green-700",
  moderate: "bg-amber-100 text-amber-700",
  developing: "bg-purple-100 text-purple-700",
};


const CareerGoalCard: React.FC<CareerGoalCardProps> = ({ recommendation }) => {

  // const { targetRole, suitability } = recommendation;
  const {
    targetRole,
    suitability,
    matchingSkills,
    skillsToDevelop,
    skillGapAnalysis,
    suggestedOpportunityTypes,
    recommendedNextSteps,
  } = recommendation;

  return (
    <section className="space-y-5 rounded-xl border bg-white p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-600">
            <BriefcaseBusiness className="h-4 w-4" />
            Career goal
          </div>

          <h2 className="text-xl font-semibold text-gray-900">
            {targetRole}
          </h2>
        </div>

        <span className={cn("w-fit rounded-full px-3 py-1.5 text-xs font-semibold", suitabilityStyles[suitability])}>
          {getSuitabilityLabel(suitability)}
        </span>
      </div>

      <p className="text-sm leading-7 text-gray-600">
        {recommendation.assessment}
      </p>

      <CareerSkills
        matchingSkills={recommendation.matchingSkills}
        skillsToDevelop={recommendation.skillsToDevelop}
      />

      <SkillGapAnalysis skillGaps={skillGapAnalysis ?? []} />

      <div>
        <div className="mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Suggested opportunity types
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {suggestedOpportunityTypes.map((type) => (
            <span
              key={type}
              className="rounded-md border px-3 py-2 text-xs text-gray-600"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      <CareerNextSteps
        steps={recommendedNextSteps}
      />
    </section>
  );
}

export default CareerGoalCard;
