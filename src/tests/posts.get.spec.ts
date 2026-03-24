import { test, expect } from "@playwright/test";
import { createPostsSetup, disposePostsSetup } from "./_postsUtils";

for (let run = 1; run <= 5; run++) {
  test(`Run ${run} - GET /posts returns array`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.getAll();
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(Array.isArray(body)).toBeTruthy();
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - GET /posts/1 returns id 1`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.getById(1);
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBe(1);
      postsApi.validatePostSchema(body);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - GET /posts/9999 returns 404`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.getById(9999);
      await postsApi.validateStatus(response, 404);
      postsApi.validateResponseTime(ms, 2000);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - GET /posts content-type and schema for first item`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.getAll();
      await postsApi.validateStatus(response, 200);
      postsApi.validateResponseTime(ms, 2000);
      const contentType = response.headers()["content-type"] || "";
      expect(contentType).toContain("application/json");
      const body = await response.json();
      expect(Array.isArray(body)).toBeTruthy();
      if (body.length > 0) postsApi.validatePostSchema(body[0]);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - GET /posts/abc returns 404`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const { response, ms } = await postsApi.getById(
        "abc" as unknown as number,
      );
      await postsApi.validateStatus(response, 404);
      postsApi.validateResponseTime(ms, 2000);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });
}
