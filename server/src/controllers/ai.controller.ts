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

export const getLatestCareerRecommendations = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    }

    const result = await careerService.getLatestRecommendations(req.userId);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "No career recommendations found."
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error("Get career recommendations error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve career recommendations.",
    });
  }
}