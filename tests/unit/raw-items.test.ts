import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/raw-items/[id]/route";
import { AppError } from "@/lib/errors";

const { getRawItemBody, requireRouteAccess } = vi.hoisted(() => ({
  getRawItemBody: vi.fn(),
  requireRouteAccess: vi.fn(),
}));
vi.mock("@/repositories/raw-items.repository", () => ({ getRawItemBody }));
vi.mock("@/lib/auth/guard", () => ({ requireRouteAccess }));

const read = (id: string) => GET(new Request(`http://localhost/api/raw-items/${id}`), { params: Promise.resolve({ id }) });

beforeEach(() => vi.resetAllMocks());

it.each(["Could you send an estimate?\n".repeat(10), ""])("returns the body exactly as stored (%j)", async (body) => {
  getRawItemBody.mockResolvedValue(body);
  const response = await read("8");
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ item: { id: 8, body } });
  expect(requireRouteAccess).toHaveBeenCalledWith("directory");
  expect(getRawItemBody).toHaveBeenCalledWith(8);
});

it("returns 404 when the repository has no eligible body", async () => {
  getRawItemBody.mockResolvedValue(null);
  expect((await read("8")).status).toBe(404);
});

it.each(["0", "-1", "1.5", "abc", "9007199254740992"])("rejects invalid id %s before lookup", async (id) => {
  const response = await read(id);
  expect(response.status).toBe(400);
  expect(await response.json()).toHaveProperty("field", "id");
  expect(getRawItemBody).not.toHaveBeenCalled();
});

it.each([401, 403])("requires directory access before lookup (%s)", async (status) => {
  requireRouteAccess.mockRejectedValue(new AppError(status, "Access denied"));
  expect((await read("8")).status).toBe(status);
  expect(getRawItemBody).not.toHaveBeenCalled();
});
