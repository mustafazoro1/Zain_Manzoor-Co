import express, { type Express } from "express";
import cors from "cors";
import session from "express-session";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();
const isProduction = process.env["NODE_ENV"] === "production";
const frontendOrigin = process.env["FRONTEND_ORIGIN"]?.trim();
const cookieSameSite =
  (process.env["SESSION_COOKIE_SAMESITE"] as "lax" | "strict" | "none" | undefined) ??
  (frontendOrigin ? "none" : "lax");
const cookieSecure = process.env["SESSION_COOKIE_SECURE"]
  ? process.env["SESSION_COOKIE_SECURE"] === "true"
  : cookieSameSite === "none" || isProduction;

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(
  cors({
    origin: frontendOrigin || true,
    credentials: true,
  }),
);
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

app.set("trust proxy", 1);
app.use(
  session({
    name: "zmc.sid",
    secret: process.env["SESSION_SECRET"] ?? "zmc-dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: cookieSameSite,
      secure: cookieSecure,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

app.use("/api", router);

export default app;
