import { apiRequest } from "@/lib/api";
import type {
  CareerRecommendationApiResponse,
} from "../types/career.types";


export const getCareerRecommendations = () => {
  return apiRequest<CareerRecommendationApiResponse>(
    "/ai/career/recommendations"
  );
}

export const generateCareerRecommendations = () => {
  return apiRequest<CareerRecommendationApiResponse>(
    "/ai/career/recommendations",
    {
      method: "POST"
    }
  )
}