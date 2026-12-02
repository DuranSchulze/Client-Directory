import "server-only";
import { and, eq, exists, inArray, sql } from "drizzle-orm";
import { db, type Executor } from "@/db";
import { ext_candidates as candidates } from "@/db/external/candidates";
import { ext_raw_items as rawItems } from "@/db/external/raw-items";
import type { EmailDirection } from "@/lib/candidate-types";

export type RawItemMeta = {
  id: number;
  direction: EmailDirection | null;
  from: string | null;
  to: string | null;
  cc: string | null;
  subject: string | null;
  threadId: string | null;
};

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

export async function listRawItemMeta(ids: number[], ex: Executor = db): Promise<Map<number, RawItemMeta>> {
  const unique = [...new Set(ids.filter((n) => Number.isInteger(n) && n > 0))];
  if (unique.length === 0) return new Map();
  const rows = await ex.select({
    id: rawItems.id,
    direction: sql<string | null>`${rawItems.payload}->>'direction'`,
    from: sql<string | null>`${rawItems.payload}->'headers'->>'from'`,
    to: sql<string | null>`${rawItems.payload}->'headers'->>'to'`,
    cc: sql<string | null>`${rawItems.payload}->'headers'->>'cc'`,
    subject: sql<string | null>`${rawItems.payload}->'headers'->>'subject'`,
    threadId: sql<string | null>`${rawItems.payload}->>'thread_id'`,
  }).from(rawItems).where(inArray(rawItems.id, unique));
  const map = new Map<number, RawItemMeta>();
  for (const row of rows) {
    const dir = row.direction === "in" || row.direction === "out" ? row.direction : null;
    map.set(row.id, {
      id: row.id,
      direction: dir,
      from: row.from?.trim() || null,
      to: row.to?.trim() || null,
      cc: row.cc?.trim() || null,
      subject: row.subject?.trim() || null,
      threadId: row.threadId?.trim() || null,
    });
  }
  return map;
}
