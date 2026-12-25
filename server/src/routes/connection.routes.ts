import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { acceptConnectionRequest, cancelConnectionRequest, discoverPeople, getConnections, getNetworkingRecommendations, getPendingConnections, rejectConnectionRequest, sendConnectionRequest } from "../controllers/connection.controller.js";



const router = Router();

router.get("/discover", protect, discoverPeople);
router.get("/", protect, getConnections);
router.get("/pending", protect, getPendingConnections);
router.get("/recommendations", protect, getNetworkingRecommendations);

router.post("/:userId", protect, sendConnectionRequest);

router.patch("/:connectionId/accept", protect, acceptConnectionRequest);
router.patch("/:connectionId/reject", protect, rejectConnectionRequest);
router.patch("/:connectionId/cancel", protect, cancelConnectionRequest);


export default router;
