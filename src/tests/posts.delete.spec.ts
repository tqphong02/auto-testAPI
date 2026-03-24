import { test, expect } from "@playwright/test";
import { createPostsSetup, disposePostsSetup } from "./_postsUtils";

for (let run = 1; run <= 5; run++) {
  test(`Run ${run} - DELETE /posts/1 returns 200`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.remove(1);
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - DELETE /posts/9999 (non-existing)`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.remove(9999);
      expect([200, 204, 404]).toContain(response.status());
      postsApi.validateResponseTime(ms, 2000);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });
}
