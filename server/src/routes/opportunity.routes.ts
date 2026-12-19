
import { Router } from "express";

import { protect } from "../middleware/auth.middleware.js";

import {
  createOpportunity,
  getOpportunities,
  getOpportunityById,
  getMyOpportunities,
  updateOpportunity,
  deleteOpportunity,
} from "../controllers/opportunity.controller.js";

const router = Router();

router.use(protect);

// Recruiter routes
router.get("/mine", getMyOpportunities);
router.post("/", createOpportunity);
router.patch("/:id", updateOpportunity);
router.delete("/:id", deleteOpportunity);

// Opportunity discovery routes
router.get("/", getOpportunities);
router.get("/:id", getOpportunityById);

export default router;
