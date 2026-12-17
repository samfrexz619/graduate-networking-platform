import { Router } from "express";

import { protect } from "../middleware/auth.middleware.js";
import { generateCareerRecommendations } from "../controllers/ai.controller.js";


const router = Router();

router.post("/career/recommendations", protect, generateCareerRecommendations);

export default router;