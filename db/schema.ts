import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const availability = sqliteTable("availability", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  personName: text("person_name").notNull(),
  availableDate: text("available_date").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("availability_person_date_idx").on(table.personName, table.availableDate)]);

export const assignments = sqliteTable("assignments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  availabilityId: integer("availability_id").notNull(),
  personName: text("person_name").notNull(),
  assignedDate: text("assigned_date").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("assignments_availability_idx").on(table.availabilityId)]);
