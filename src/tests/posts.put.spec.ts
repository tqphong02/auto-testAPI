import { test, expect } from "@playwright/test";
import { createPostsSetup, disposePostsSetup } from "./_postsUtils";

for (let run = 1; run <= 5; run++) {
  test(`Run ${run} - PUT /posts/1 updates title`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const update = { title: "updated title" };
      const { response, ms } = await postsApi.update(1, update as any);
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.title).toBe("updated title");
      if (body.userId !== undefined && body.body !== undefined) {
        postsApi.validatePostSchema({
          userId: body.userId,
          id: body.id,
          title: body.title,
          body: body.body,
        });
      }
    } finally {
      await disposePostsSetup(apiContext);
    }
  });
}
