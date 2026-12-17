import { Router } from "express";

import { protect } from "../middleware/auth.middleware.js";
import { generateCareerRecommendations, getLatestCareerRecommendations } from "../controllers/ai.controller.js";


const router = Router();

router.use(protect);

router.get("/career/recommendations", getLatestCareerRecommendations);
router.post("/career/recommendations", generateCareerRecommendations);

export default router;