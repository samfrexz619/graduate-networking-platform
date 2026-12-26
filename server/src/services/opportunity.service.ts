import { Opportunity } from "../models/Opportunity.js";

import type {
  CreateOpportunityInput,
  UpdateOpportunityInput,
  OpportunityFilters,
} from "../types/opportunity.types.js";


const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export class OpportunityService {
  // Create a new opportunity for an authenticated recruiter.
  async createOpportunity(
    recruiterId: string,
    data: CreateOpportunityInput
  ) {
    return Opportunity.create({
      ...data,
      createdBy: recruiterId
    });
  }

  // Browse published opportunities.
  async getPublishedOpportunities(filters: OpportunityFilters) {
    const {
      search,
      type,
      industry,
      location,
      workMode,
      page = 1,
      limit = 10,
    } = filters;

    const safePage = Math.max(1, page);
    const safeLimit = Math.min(50, Math.max(1, limit));
    const skip = (safePage - 1) * safeLimit;

    const query: Record<string, unknown> = {
      status: "published",
      $or: [
        { applicationDeadline: null },
        { applicationDeadline: { $gt: new Date() } }
      ]
    };

    if (type) query.type = type;
    if (industry) query.industry = new RegExp(escapeRegex(industry), "i");
    if (location) query.location = new RegExp(escapeRegex(location), "i");
    if (workMode) query.workMode = workMode;

    if (search?.trim()) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), "i");

      query.$and = [
        {
          $or: [
            { title: searchRegex },
            { companyName: searchRegex },
            { description: searchRegex },
            { industry: searchRegex },
            { requiredSkills: searchRegex },
            { preferredSkills: searchRegex },
          ]
        }
      ]
    }

    const [opportunities, totalOpportunities] = await Promise.all([
      Opportunity.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(safeLimit)
        .lean(),

      Opportunity.countDocuments(query),
    ]);

    const totalPages = Math.ceil(totalOpportunities / safeLimit);

    return {
      opportunities,
      pagination: {
        currentPage: safePage,
        limit: safeLimit,
        totalOpportunities,
        totalPages,
        hasNextPage: safePage < totalPages,
        hasPreviousPage: safePage > 1,
      },
    }
  }

  // Retrieve one published opportunity.
  async getPublishedOpportunityById(opportunityId: string) {
    return Opportunity.findOne({
      _id: opportunityId,
      status: "published",
      $or: [
        { applicationDeadline: null },
        { applicationDeadline: { $gt: new Date() } },
      ]
    }).lean();
  }

  // Retrieve all listings owned by a recruiter, including drafts.
  async getMyOpportunities(recruiterId: string) {
    return Opportunity.find({
      createdBy: recruiterId
    })
      .sort({ createdAt: - 1 })
      .lean();
  }

  // Update only an opportunity belonging to the recruiter.
  async updateOpportunity(
    opportunityId: string,
    recruiterId: string,
    updates: UpdateOpportunityInput
  ) {
    return Opportunity.findOneAndUpdate(
      {
        _id: opportunityId,
        createdBy: recruiterId,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    )
  }

  // Delete only an opportunity belonging to the recruiter.
  async deleteOpportunity(
    opportunityId: string,
    recruiterId: string
  ) {
    return Opportunity.findOneAndDelete({
      _id: opportunityId,
      createdBy: recruiterId
    })
  }
}

export const opportunityService = new OpportunityService();