"use client";

import React from 'react';
import { AlertCircle, RefreshCw, Sparkles } from 'lucide-react';

import { Button } from "@/components/ui/button";
import { ApiError } from "@/features/auth/utils/ApiError";

import { useCareerRecommendations } from "../hooks/useCareerRecommendations";
import { useGenerateCareerRecommendations } from "../hooks/useGenerateCareerRecommendations";
import CareerRecommendationsEmpty from './CareerRecommendationsEmpty';
import CareerSummary from './CareerSummary';
import CareerGoalCard from './CareerGoalCard';



const CareerRecommendationsPage: React.FC = () => {

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useCareerRecommendations();

  const generateMutation = useGenerateCareerRecommendations();

  const handleGenerate = () => {
    generateMutation.mutate();
  }

  // Initial loading state
  if (isPending) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-purple-600" />
          <p className="mt-4 text-sm text-gray-500">
            Loading your career recommendations...
          </p>
        </div>
      </div>
    );
  }

  // No recommendations have been generated yet
  if (isError && error instanceof ApiError && error.status === 404) {
    return (
      <CareerRecommendationsEmpty
        onGenerate={handleGenerate}
        isGenerating={generateMutation.isPending}
      />
    );
  }

  // Other retrieval errors
  if (isError) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-red-500" />

        <h2 className="mt-4 font-semibold text-gray-900">
          Unable to load career recommendations
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Something went wrong while retrieving your recommendations.
          Please try again.
        </p>

        <Button
          onClick={() => refetch()}
          disabled={isFetching}
          variant="outline"
          className="mt-5"
        >
          Try again
        </Button>
      </div>
    );
  }

  const recommendationData = data?.data;

  if (!recommendationData) {
    return null;
  }

  const { recommendations, generatedAt, cached } = recommendationData;

  return (
    <div className="space-y-6 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-purple-600">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">
              AI-powered career insights
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Career recommendations
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Discover career opportunities and practical steps to
            achieve your professional goals.
          </p>
        </div>

        <Button
          onClick={handleGenerate}
          disabled={generateMutation.isPending}
          className="bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
        >
          {generateMutation.isPending ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Analysing your profile...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Regenerate recommendations
            </>
          )}
        </Button>
      </div>

      {/* Generation error */}
      {generateMutation.isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">
            {generateMutation.error instanceof Error
              ? generateMutation.error.message
              : "Unable to generate recommendations. Please try again."}
          </p>
        </div>
      )}

      {/* Career summary */}
      <CareerSummary
        summary={recommendations.careerSummary}
        generatedAt={generatedAt}
        cached={cached}
      />

      {/*Individual career goals */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Your career goals
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            An individual assessment of each career direction.
          </p>
        </div>

        {recommendations.goalRecommendations.map((recommendation) => (
          <CareerGoalCard
            key={recommendation.targetRole}
            recommendation={recommendation}
          />
        ))}
      </section>

      {/* Overall recommendations */}
      {recommendations.overallRecommendations.length > 0 && (
        <section className="rounded-xl border bg-white p-6">
          <h2 className="font-semibold text-gray-900">
            Additional career guidance
          </h2>

          <ul className="mt-4 space-y-3">
            {recommendations.overallRecommendations.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex gap-3 text-sm leading-6 text-gray-600"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default CareerRecommendationsPage;
