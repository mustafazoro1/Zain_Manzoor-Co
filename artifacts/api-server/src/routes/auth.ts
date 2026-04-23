import { Router, type IRouter } from "express";
import { LoginBody } from "@workspace/api-zod";
import { ADMIN_PASSWORD } from "../lib/auth";

const router: IRouter = Router();

router.post("/auth/login", (req, res) => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }
  if (parsed.data.password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }
  req.session.isAdmin = true;
  res.json({ isAdmin: true });
});

router.post("/auth/logout", (req, res) => {
  req.session.isAdmin = false;
  req.session.destroy(() => {
    res.json({ isAdmin: false });
  });
});

router.get("/auth/me", (req, res) => {
  res.json({ isAdmin: !!req.session?.isAdmin });
});

export default router;
