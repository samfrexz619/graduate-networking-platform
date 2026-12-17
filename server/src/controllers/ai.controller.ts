import type { Response } from "express";
import type { AuthRequest } from "../types/auth.types.js";

import { careerService } from "../services/ai/career.service.js";
import { CareerContextError } from "../services/ai/career-context.service.js";


export const generateCareerRecommendations = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    }

    const recommendations = await careerService.generateRecommendations(req.userId);

    res.status(200).json({
      success: true,
      data: recommendations
    })
  } catch (error) {
    console.error("Career recommendation error:", error);

    if (error instanceof CareerContextError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Unable to generate career recommendations. Please try again.",
    });
  }
}