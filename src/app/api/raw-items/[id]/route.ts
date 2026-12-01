import type { RawItemBody } from "@/lib/api-types";
import { requireRouteAccess } from "@/lib/auth/guard";
import { AppError } from "@/lib/errors";
import { handle } from "@/lib/http/handle";
import { getRawItemBody } from "@/repositories/raw-items.repository";
import { id } from "@/services/validation.service";

type Context = { params: Promise<{ id: string }> };

export const GET = handle(async (_request: Request, { params }: Context) => {
  await requireRouteAccess("directory");
  const rawItemId = id((await params).id);
  const body = await getRawItemBody(rawItemId);
  if (body === null) throw new AppError(404, "Raw item not found");
  const item: RawItemBody = { id: rawItemId, body };
  return Response.json({ item });
});
