import { bigserial, jsonb, pgTable } from "drizzle-orm/pg-core";

// Read-only Scraper declaration; outside the schema path used by drizzle-kit.
export const ext_raw_items = pgTable("raw_items", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  payload: jsonb("payload"),
});
