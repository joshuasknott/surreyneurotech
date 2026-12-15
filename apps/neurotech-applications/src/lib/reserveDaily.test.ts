import { expect, it, vi } from "vitest";
import { reserveDaily } from "./reserveDaily";

it("uses conditional writes and refuses exhausted or unverifiable quotas", async () => {
  const get = vi.fn(async () => ({
    statusCode: 200, blob: { etag: "revision" },
    stream: new Response(JSON.stringify({ day: "1970-01-01", count: 1 })).body,
  }));
  const put = vi.fn(async () => ({}));
  const store = { get, put } as unknown as Parameters<typeof reserveDaily>[3];
  expect(await reserveDaily("mail", "2", "fixture", store, 0)).toBe(true);
  expect(put).toHaveBeenCalledWith("usage-v1/mail.json", expect.any(String),
    expect.objectContaining({ access: "private", ifMatch: "revision" }));
  expect(await reserveDaily("mail", "1", "fixture", store, 0)).toBe(false);
  get.mockRejectedValueOnce(new Error("unavailable"));
  expect(await reserveDaily("mail", "2", "fixture", store, 0)).toBe(false);
  expect(put).toHaveBeenCalledTimes(1);
});
