import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import morgan from "morgan";
import { env } from "./config/environment.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
);

app.get("/", (request, response) => {
  response.status(200).json({
    name: "Subscription Store BD API",
    version: "v1",
    health: "/api/v1/health",
  });
});

app.use("/api/v1/health", healthRoutes);

app.use((request, response) => {
  response.status(404).json({
    status: "error",
    message: "Route not found",
  });
});

app.use((error, request, response, next) => {
  void next;
  const status = error.status || 500;
  response.status(status).json({
    status: "error",
    message: status === 500 ? "Internal server error" : error.message,
  });
});

export default app;
