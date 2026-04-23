import { pgTable, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const contentTable = pgTable("content_blocks", {
  key: text("key").primaryKey(),
  data: jsonb("data").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ContentRow = typeof contentTable.$inferSelect;
