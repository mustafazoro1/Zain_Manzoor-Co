import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  CreateProjectBody,
  UpdateProjectBody,
  GetProjectParams,
  ListProjectsQueryParams,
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

router.get("/projects", async (req, res) => {
  const parsed = ListProjectsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query" });
    return;
  }
  const rows = parsed.data.category
    ? await db
        .select()
        .from(projectsTable)
        .where(eq(projectsTable.category, parsed.data.category))
        .orderBy(desc(projectsTable.createdAt))
    : await db
        .select()
        .from(projectsTable)
        .orderBy(desc(projectsTable.createdAt));
  res.json(rows);
});

router.get("/projects/summary", async (_req, res) => {
  const rows = await db.select().from(projectsTable);
  let completed = 0;
  let inProgress = 0;
  let upcoming = 0;
  for (const r of rows) {
    if (r.category === "completed") completed++;
    else if (r.category === "in_progress") inProgress++;
    else if (r.category === "upcoming") upcoming++;
  }
  res.json({
    completed,
    inProgress,
    upcoming,
    total: rows.length,
  });
});

router.get("/projects/:id", async (req, res) => {
  const parsed = GetProjectParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [row] = await db
    .select()
    .from(projectsTable)
    .where(eq(projectsTable.id, parsed.data.id));
  if (!row) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.json(row);
});

router.post("/projects", requireAdmin, async (req, res) => {
  const parsed = CreateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const slug = parsed.data.slug?.trim() || slugify(parsed.data.title);
  const [row] = await db
    .insert(projectsTable)
    .values({
      title: parsed.data.title,
      slug,
      category: parsed.data.category,
      location: parsed.data.location ?? "",
      client: parsed.data.client ?? "",
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      coverImage: parsed.data.coverImage,
      gallery: parsed.data.gallery ?? [],
      scope: parsed.data.scope ?? [],
      startDate: parsed.data.startDate ?? "",
      endDate: parsed.data.endDate ?? "",
      progress: parsed.data.progress ?? 0,
      value: parsed.data.value ?? "",
    })
    .returning();
  res.status(201).json(row);
});

router.patch("/projects/:id", requireAdmin, async (req, res) => {
  const idParsed = GetProjectParams.safeParse(req.params);
  if (!idParsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const parsed = UpdateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const slug = parsed.data.slug?.trim() || slugify(parsed.data.title);
  const [row] = await db
    .update(projectsTable)
    .set({
      title: parsed.data.title,
      slug,
      category: parsed.data.category,
      location: parsed.data.location ?? "",
      client: parsed.data.client ?? "",
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      coverImage: parsed.data.coverImage,
      gallery: parsed.data.gallery ?? [],
      scope: parsed.data.scope ?? [],
      startDate: parsed.data.startDate ?? "",
      endDate: parsed.data.endDate ?? "",
      progress: parsed.data.progress ?? 0,
      value: parsed.data.value ?? "",
    })
    .where(eq(projectsTable.id, idParsed.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.json(row);
});

router.delete("/projects/:id", requireAdmin, async (req, res) => {
  const parsed = GetProjectParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  await db.delete(projectsTable).where(eq(projectsTable.id, parsed.data.id));
  res.status(204).end();
});

export default router;
