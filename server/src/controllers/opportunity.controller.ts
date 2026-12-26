import type { Response } from "express";
import mongoose from "mongoose";

import type { AuthRequest } from "../types/auth.types.js";
import { User } from "../models/User.js";
import { opportunityService } from "../services/opportunity.service.js";

import type {
  CreateOpportunityInput,
  UpdateOpportunityInput,
  OpportunityFilters,
} from "../types/opportunity.types.js";
import { opportunityMatchingService } from "../services/opportunityMatching.service.js";


const isRecruiter = async (userId: string) => {
  const user = await User.findById(userId).select("role");
  return user?.role === "recruiter";
}

const isValidOpportunityInput = (
  data: Record<string, unknown>,
  partial = false
): string | null => {
  const requiredFields = [
    "title",
    "companyName",
    "description",
    "type",
    "industry",
    "location",
    "workMode",
    "experienceLevel",
    "applicationUrl",
  ];

  if (!partial) {
    for (const field of requiredFields) {
      if (typeof data[field] !== "string" || !(data[field] as string).trim()) {
        return `${field} is required`;
      }
    }
  }

  if (
    data.type !== undefined &&
    ![
      "graduate_job",
      "internship",
      "graduate_scheme",
      "placement",
      "apprenticeship",
      "full_time",
      "part_time",
    ].includes(data.type as string)
  ) {
    return "Invalid opportunity type."
  }

  if (
    data.workMode !== undefined &&
    !["onsite", "remote", "hybrid"].includes(data.workMode as string)
  ) {
    return "Invalid work mode.";
  }

  if (
    data.status !== undefined &&
    !["draft", "published", "closed"].includes(data.status as string)
  ) {
    return "Invalid opportunity status.";
  }

  if (data.applicationUrl !== undefined) {
    const applicationUrl = (data.applicationUrl as string).trim();

    try {
      const url = new URL(applicationUrl);

      if (
        !["http:", "https:"].includes(url.protocol) ||
        !url.hostname
      ) {
        return "Application URL must use HTTP or HTTPS.";
      }
    } catch {
      return "Please provide a valid application URL.";
    }
  }

  if (data.applicationDeadline !== undefined) {
    const deadline = new Date(data.applicationDeadline as string);

    if (Number.isNaN(deadline.getTime())) {
      return "Please provide a valid application deadline.";
    }

    if (deadline <= new Date()) {
      return "Application deadline must be in the future.";
    }
  }

  if (data.salary !== undefined) {
    if (
      typeof data.salary !== "object" ||
      data.salary === null ||
      Array.isArray(data.salary)
    ) {
      return "Invalid salary information.";
    }

    const salary = data.salary as Record<string, unknown>;
    const minimum = salary.minimum;
    const maximum = salary.maximum;

    if (
      (minimum !== undefined &&
        (typeof minimum !== "number" || minimum < 0)) ||
      (maximum !== undefined &&
        (typeof maximum !== "number" || maximum < 0))
    ) {
      return "Salary values must be non-negative numbers.";
    }

    if (
      typeof minimum === "number" &&
      typeof maximum === "number" &&
      minimum > maximum
    ) {
      return "Minimum salary cannot exceed maximum salary.";
    }
  }

  return null;
}

// Only allow recognised opportunity fields through to the service.
const allowedFields = [
  "title",
  "companyName",
  "description",
  "type",
  "industry",
  "location",
  "workMode",
  "requiredSkills",
  "preferredSkills",
  "experienceLevel",
  "salary",
  "applicationUrl",
  "applicationDeadline",
  "status",
] as const;

const pickOpportunityFields = (
  body: Record<string, unknown>
) => {
  return Object.fromEntries(
    allowedFields
      .filter(field => field in body)
      .map(field => [field, body[field]])
  )
};

export const createOpportunity = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
      return;
    }

    if (!(await isRecruiter(req.userId))) {
      res.status(403).json({
        success: false,
        message: "Only recruiters can create opportunities."
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const validationError = isValidOpportunityInput(body);

    if (validationError) {
      res.status(400).json({
        success: false,
        message: validationError,
      });
      return;
    }
    const opportunityData: CreateOpportunityInput = {
      title: body.title as string,
      companyName: body.companyName as string,
      description: body.description as string,
      type: body.type as CreateOpportunityInput["type"],
      industry: body.industry as string,
      location: body.location as string,
      workMode: body.workMode as CreateOpportunityInput["workMode"],
      experienceLevel: body.experienceLevel as string,
      applicationUrl: body.applicationUrl as string,

      ...(Array.isArray(body.requiredSkills) && {
        requiredSkills: body.requiredSkills as string[],
      }),

      ...(Array.isArray(body.preferredSkills) && {
        preferredSkills: body.preferredSkills as string[],
      }),

      ...(body.salary !== undefined && {
        salary: body.salary as NonNullable<
          CreateOpportunityInput["salary"]
        >,
      }),

      ...(body.applicationDeadline !== undefined && {
        applicationDeadline: new Date(body.applicationDeadline as string),
      }),

      ...(body.status !== undefined && {
        status: body.status as NonNullable<
          CreateOpportunityInput["status"]
        >,
      }),

      // ...(body.status !== undefined && {
      //   status: body.status as CreateOpportunityInput["status"],
      // }),
    };

    const opportunity = await opportunityService.createOpportunity(
      req.userId,
      opportunityData
    );

    res.status(201).json({
      success: true,
      message: "Opportunity created successfully.",
      data: opportunity,
    });
  } catch (error) {
    console.error("Create opportunity error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create opportunity.",
    });
  }
}

// GET /api/v1/opportunities
export const getOpportunities = async (
  req: AuthRequest,
  res: Response
) => {
  try {

    const filters: OpportunityFilters = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
    };

    if (typeof req.query.search === "string") {
      filters.search = req.query.search;
    }

    if (typeof req.query.type === "string") {
      filters.type = req.query.type as NonNullable<
        OpportunityFilters["type"]
      >;
    }

    if (typeof req.query.industry === "string") {
      filters.industry = req.query.industry;
    }

    if (typeof req.query.location === "string") {
      filters.location = req.query.location;
    }

    if (typeof req.query.workMode === "string") {
      filters.workMode = req.query.workMode as NonNullable<
        OpportunityFilters["workMode"]
      >;
    }

    const result =
      await opportunityService.getPublishedOpportunities(filters);

    res.status(200).json({
      success: true,
      data: result.opportunities,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("Get opportunities error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve opportunities.",
    });
  }
}

// GET /api/v1/opportunities/:id
export const getOpportunityById = async (
  req: AuthRequest,
  res: Response
) => {
  try {

    const id = req.params.id;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid opportunity ID.",
      });
      return;
    }

    const opportunity =
      await opportunityService.getPublishedOpportunityById(id);

    if (!opportunity) {
      res.status(404).json({
        success: false,
        message: "Opportunity not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: opportunity,
    });
  } catch (error) {
    console.error("Get opportunity error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve opportunity.",
    });
  }
}

// GET /api/v1/opportunities/mine
export const getMyOpportunities = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
      return;
    }

    if (!(await isRecruiter(req.userId))) {
      res.status(403).json({
        success: false,
        message: "Only recruiters can view their listings.",
      });
      return;
    }

    const opportunities =
      await opportunityService.getMyOpportunities(req.userId);

    res.status(200).json({
      success: true,
      data: opportunities,
    });
  } catch (error) {
    console.error("Get recruiter opportunities error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve your opportunities.",
    });
  }
}

// PATCH /api/v1/opportunities/:id
export const updateOpportunity = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
      return;
    }

    if (!(await isRecruiter(req.userId))) {
      res.status(403).json({
        success: false,
        message: "Only recruiters can update opportunities.",
      });
      return;
    }

    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid opportunity ID.",
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const updates = pickOpportunityFields(body);

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        success: false,
        message: "Provide at least one field to update.",
      });
      return;
    }

    const validationError = isValidOpportunityInput(updates, true);

    if (validationError) {
      res.status(400).json({
        success: false,
        message: validationError,
      });
      return;
    }

    const opportunity = await opportunityService.updateOpportunity(
      id,
      req.userId,
      updates as UpdateOpportunityInput
    );

    if (!opportunity) {
      res.status(404).json({
        success: false,
        message: "Opportunity not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Opportunity updated successfully.",
      data: opportunity,
    });
  } catch (error) {
    console.error("Update opportunity error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update opportunity.",
    });
  }
}

// DELETE /api/v1/opportunities/:id
export const deleteOpportunity = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
      return;
    }

    if (!(await isRecruiter(req.userId))) {
      res.status(403).json({
        success: false,
        message: "Only recruiters can delete opportunities.",
      });
      return;
    }

    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid opportunity ID.",
      });
      return;
    }

    const opportunity = await opportunityService.deleteOpportunity(
      id,
      req.userId
    );

    if (!opportunity) {
      res.status(404).json({
        success: false,
        message: "Opportunity not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Opportunity deleted successfully.",
    });
  } catch (error) {
    console.error("Delete opportunity error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete opportunity.",
    });
  }
}


// GET /api/v1/opportunities/recommendations
export const getOpportunityRecommendations = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized.",
      });
      return;
    }

    const requestedLimit = Number(req.query.limit);
    const limit = Number.isFinite(requestedLimit)
      ? requestedLimit
      : 10;

    const result =
      await opportunityMatchingService.getRecommendations(
        req.userId,
        limit
      );

    res.status(200).json({
      success: true,
      data: result.recommendations,
      total: result.total,
      message: result.message,
    });
  } catch (error) {
    console.error("Get opportunity recommendations error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve opportunity recommendations.",
    });
  }
};
