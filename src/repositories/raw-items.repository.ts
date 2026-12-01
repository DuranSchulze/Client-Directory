import "server-only";
import { and, eq, exists, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { ext_candidates as candidates } from "@/db/external/candidates";
import { ext_raw_items as rawItems } from "@/db/external/raw-items";

export async function getRawItemBody(id: number): Promise<string | null> {
  const timelineItem = JSON.stringify([{ raw_item_id: id }]);
  const candidate = db.select({ id: candidates.id }).from(candidates).where(and(
    inArray(candidates.reviewState, ["pending", "approved"]),
    sql`${candidates.fields}->'timeline'->'value'->'items' @> ${timelineItem}::jsonb`,
  ));
  const [row] = await db.select({ body: sql<string | null>`${rawItems.payload}->>'body'` })
    .from(rawItems).where(and(eq(rawItems.id, id), exists(candidate)));
  return row?.body ?? null;
}
