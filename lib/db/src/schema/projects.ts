import { pgTable, serial, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  category: text("category").notNull(),
  location: text("location").default(""),
  client: text("client").default(""),
  shortDescription: text("short_description").notNull(),
  description: text("description").notNull(),
  coverImage: text("cover_image").notNull(),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  scope: jsonb("scope").$type<string[]>().notNull().default([]),
  startDate: text("start_date").default(""),
  endDate: text("end_date").default(""),
  progress: integer("progress").default(0),
  value: text("value").default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ProjectRow = typeof projectsTable.$inferSelect;
