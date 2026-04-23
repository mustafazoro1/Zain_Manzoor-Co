import { Router, type IRouter } from "express";
import { db, servicesTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import {
  CreateServiceBody,
  UpdateServiceBody,
  GetServiceParams,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

router.get("/services", async (_req, res) => {
  const rows = await db
    .select()
    .from(servicesTable)
    .orderBy(asc(servicesTable.order), asc(servicesTable.id));
  res.json(rows);
});

router.get("/services/:id", async (req, res) => {
  const parsed = GetServiceParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [row] = await db
    .select()
    .from(servicesTable)
    .where(eq(servicesTable.id, parsed.data.id));
  if (!row) {
    res.status(404).json({ error: "Service not found" });
    return;
  }
  res.json(row);
});

router.post("/services", requireAdmin, async (req, res) => {
  const parsed = CreateServiceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const slug = parsed.data.slug?.trim() || slugify(parsed.data.title);
  const [row] = await db
    .insert(servicesTable)
    .values({
      title: parsed.data.title,
      slug,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      icon: parsed.data.icon ?? "",
      image: parsed.data.image,
      features: parsed.data.features ?? [],
      order: parsed.data.order ?? 0,
    })
    .returning();
  res.status(201).json(row);
});

router.patch("/services/:id", requireAdmin, async (req, res) => {
  const idParsed = GetServiceParams.safeParse(req.params);
  if (!idParsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const parsed = UpdateServiceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const slug = parsed.data.slug?.trim() || slugify(parsed.data.title);
  const [row] = await db
    .update(servicesTable)
    .set({
      title: parsed.data.title,
      slug,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      icon: parsed.data.icon ?? "",
      image: parsed.data.image,
      features: parsed.data.features ?? [],
      order: parsed.data.order ?? 0,
    })
    .where(eq(servicesTable.id, idParsed.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Service not found" });
    return;
  }
  res.json(row);
});

router.delete("/services/:id", requireAdmin, async (req, res) => {
  const parsed = GetServiceParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  await db.delete(servicesTable).where(eq(servicesTable.id, parsed.data.id));
  res.status(204).end();
});

export default router;
