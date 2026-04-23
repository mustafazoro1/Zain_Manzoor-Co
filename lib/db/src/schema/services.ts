import { pgTable, serial, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

export const servicesTable = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  shortDescription: text("short_description").notNull(),
  description: text("description").notNull(),
  icon: text("icon").default(""),
  image: text("image").notNull(),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  order: integer("order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ServiceRow = typeof servicesTable.$inferSelect;
