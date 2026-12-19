import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import connectionRoutes from "./routes/connection.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import conversationRoutes from "./routes/conversation.routes.js";
import messageRoutes from "./routes/message.routes.js";
import devRoutes from "./routes/dev.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import opportunityRoutes from "./routes/opportunity.routes.js";



const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/connections", connectionRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/conversations", conversationRoutes);
app.use("/api/v1/messages", messageRoutes);
app.use("/api/v1/ai", aiRoutes);
app.use("/api/v1/opportunities", opportunityRoutes);
if (process.env.NODE_ENV !== "production") {
  app.use("/api/v1/dev", devRoutes);
}
app.get("/api/v1/health", (_req, res) => {

  res.status(200).json({
    success: true,
    message: "Server is healthy"
  })
});

export default app;