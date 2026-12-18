"use client";

import React from 'react';
import { Sparkles, BriefcaseBusiness } from "lucide-react";
import { Button } from "@/components/ui/button";


interface CareerRecommendationsEmptyProps {
  onGenerate: () => void;
  isGenerating: boolean;
}


const CareerRecommendationsEmpty: React.FC<CareerRecommendationsEmptyProps> = (props) => {
  const { onGenerate, isGenerating } = props;
  return (
    <div className="flex min-h-105 flex-col items-center justify-center rounded-xl border border-dashed bg-white px-6 py-12 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100">
        <Sparkles className="h-8 w-8 text-purple-600" />
      </div>

      <h2 className="text-xl font-semibold text-gray-900">
        Discover your career potential
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
        Get personalised career recommendations based on your
        professional profile, skills, education, experience and
        career goals.
      </p>

      <Button onClick={onGenerate} disabled={isGenerating} className="mt-6 bg-purple-600 hover:bg-purple-700 text-white cursor-pointer">
        {isGenerating ? (
          "Analysing your profile..."
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate career recommendations
          </>
        )}
      </Button>

      <div className="mt-8 flex items-center gap-2 text-xs text-gray-400">
        <BriefcaseBusiness className="h-4 w-4" />
        Recommendations tailored to your career goals
      </div>
    </div>
  );
}

export default CareerRecommendationsEmpty;
