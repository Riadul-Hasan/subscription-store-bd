import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (request, response) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  const databaseStatus = states[mongoose.connection.readyState] || "unknown";

  response.status(200).json({
    serverStatus: "running",
    apiStatus: "ok",
    environment: process.env.NODE_ENV || "development",
    databaseStatus,
    timestamp: new Date().toISOString(),
  });
});

export default router;
