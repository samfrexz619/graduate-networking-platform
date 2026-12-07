import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getNotifications, getUnreadNotificationCount, markAllNotificationsAsRead, markNotificationAsRead } from "../controllers/notification.controller.js";


const router = Router();

// Put static/specific routes before parameterized routes.

router.get("/", protect, getNotifications);
router.get("/unread-count", protect, getUnreadNotificationCount);

router.patch("/read-all", protect, markAllNotificationsAsRead);
router.patch("/:notificationId/read", protect, markNotificationAsRead);

export default router;

/* 
GET /notifications	First 10 notifications
GET /notifications?page=2	Next 10 notifications
GET /notifications?limit=5	First 5 notifications
GET /notifications?category=connections	Connection notifications only
GET /notifications?category=career	Career notifications only
GET /notifications?category=all	All categories
GET /notifications?page=1&limit=5&category=events	First 5 event notifications
*/