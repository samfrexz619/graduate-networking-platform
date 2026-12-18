
import React from 'react';
import { CheckCircle2, TrendingUp } from "lucide-react";


interface CareerSkillsProps {
  matchingSkills: string[];
  skillsToDevelop: string[];
}



const CareerSkills: React.FC<CareerSkillsProps> = (props) => {
  const { matchingSkills, skillsToDevelop } = props;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section className="rounded-xl border bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-gray-900">
            Your matching skills
          </h3>
        </div>

        {
          matchingSkills.length ? (
            <div className="flex flex-wrap gap-2">
              {matchingSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No matching skills identified yet.
            </p>
          )
        }
      </section>

      <section className="rounded-xl border bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">
            Skills to develop
          </h3>
        </div>

        {skillsToDevelop.length ? (
          <div className="flex flex-wrap gap-2">
            {skillsToDevelop.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No additional skills identified.
          </p>
        )}
      </section>
    </div>
  );
}

export default CareerSkills;
