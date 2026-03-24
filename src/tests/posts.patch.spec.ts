import { test, expect } from "@playwright/test";
import { createPostsSetup, disposePostsSetup } from "./_postsUtils";

for (let run = 1; run <= 5; run++) {
  test(`Run ${run} - PATCH /posts/1 partially updates title`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const update = { title: "patched title" };
      const { response, ms } = await postsApi.patchById(1, update as any);
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.title).toBe("patched title");
    } finally {
      await disposePostsSetup(apiContext);
    }
  });
}
