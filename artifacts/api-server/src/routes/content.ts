import { Router, type IRouter } from "express";
import { db, contentTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpsertContentBody, GetContentParams } from "@workspace/api-zod";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();

router.get("/content/:key", async (req, res) => {
  const parsed = GetContentParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid key" });
    return;
  }
  const [row] = await db
    .select()
    .from(contentTable)
    .where(eq(contentTable.key, parsed.data.key));
  if (!row) {
    res.json({ key: parsed.data.key, data: {}, updatedAt: new Date().toISOString() });
    return;
  }
  res.json(row);
});

router.put("/content/:key", requireAdmin, async (req, res) => {
  const keyParsed = GetContentParams.safeParse(req.params);
  if (!keyParsed.success) {
    res.status(400).json({ error: "Invalid key" });
    return;
  }
  const parsed = UpsertContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const data = parsed.data.data ?? {};
  const [row] = await db
    .insert(contentTable)
    .values({ key: keyParsed.data.key, data, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: contentTable.key,
      set: { data, updatedAt: new Date() },
    })
    .returning();
  res.json(row);
});

export default router;
