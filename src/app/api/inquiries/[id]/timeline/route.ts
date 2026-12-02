import { requireRouteAccess } from "@/lib/auth/guard";
import { handle } from "@/lib/http/handle";
import { getInquiryTimeline } from "@/services/inquiries.service";

type Context = { params: Promise<{ id: string }> };

export const GET = handle(async (request: Request, { params }: Context) => {
  await requireRouteAccess("directory");
  const includeMeta = new URL(request.url).searchParams.get("meta") === "1";
  return Response.json({ item: await getInquiryTimeline((await params).id, includeMeta) });
});
