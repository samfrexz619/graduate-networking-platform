
import React from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Target,
  TrendingUp,
} from "lucide-react";

import type {
  SkillGap,
  SkillGapPriority,
} from "../types/career.types";

interface SkillGapAnalysisProps {
  skillGaps: SkillGap[];
}

const priorityStyles: Record<
  SkillGapPriority,
  { label: string; className: string }
> = {
  high: {
    label: "High priority",
    className: "bg-red-50 text-red-700 border-red-200",
  },
  medium: {
    label: "Medium priority",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  low: {
    label: "Low priority",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
};

const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({
  skillGaps,
}) => {
  return (
    <section className="space-y-5">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Skill development plan
          </h3>
        </div>

        <p className="text-sm leading-6 text-gray-500">
          Skills and competencies that could strengthen your suitability
          for this career goal, based on the information in your profile.
        </p>
      </div>

      {skillGaps.length > 0 ? (
        <div className="space-y-4">
          {skillGaps.map((gap, index) => {
            const priority = priorityStyles[gap.priority];

            return (
              <article
                key={`${gap.skill}-${index}`}
                className="rounded-xl border border-gray-200 p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50">
                      <Target className="h-4 w-4 text-purple-600" />
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {gap.skill}
                      </h4>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full border px-3 py-1 text-xs font-medium ${priority.className}`}
                  >
                    {priority.label}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-gray-400" />
                      <h5 className="text-sm font-medium text-gray-800">
                        Why it matters
                      </h5>
                    </div>

                    <p className="pl-6 text-sm leading-6 text-gray-600">
                      {gap.reason}
                    </p>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-gray-400" />
                      <h5 className="text-sm font-medium text-gray-800">
                        Profile evidence
                      </h5>
                    </div>

                    <p className="pl-6 text-sm leading-6 text-gray-600">
                      {gap.profileEvidence}
                    </p>
                  </div>

                  <div className="rounded-lg bg-purple-50/70 p-4">
                    <div className="mb-1.5 flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-purple-600" />
                      <h5 className="text-sm font-medium text-purple-900">
                        Recommended development action
                      </h5>
                    </div>

                    <p className="text-sm leading-6 text-purple-900/80">
                      {gap.developmentAction}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="text-sm leading-6 text-gray-600">
            No specific skill gaps could be established from the
            information currently available in your profile.
            Continue building practical experience and keeping
            your profile up to date.
          </p>
        </div>
      )}
    </section>
  );
};

export default SkillGapAnalysis;
