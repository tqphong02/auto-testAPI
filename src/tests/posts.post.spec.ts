import { test, expect } from "@playwright/test";
import { createPostsSetup, disposePostsSetup } from "./_postsUtils";

for (let run = 1; run <= 5; run++) {
  test(`Run ${run} - POST /posts creates resource`, async ({ playwright }) => {
    const { postsApi, apiContext, postData } =
      await createPostsSetup(playwright);
    try {
      const sample = postData[0];
      const { response, ms } = await postsApi.create(sample);
      await postsApi.validateStatus(response, 201);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBeTruthy();
      postsApi.validatePostSchema({ ...sample, id: body.id });
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - POST /posts with second data item`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext, postData } =
      await createPostsSetup(playwright);
    try {
      const sample = postData[1];
      const { response, ms } = await postsApi.create(sample);
      await postsApi.validateStatus(response, 201);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBeTruthy();
      expect(body.title).toBe(sample.title);
      expect(body.body).toBe(sample.body);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - POST /posts with missing fields`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const payload = { userId: 99 } as any;
      const { response, ms } = await postsApi.create(payload as any);
      await postsApi.validateStatus(response, 201);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBeTruthy();
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - POST /posts with extra fields`, async ({ playwright }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const payload: any = {
        userId: 5,
        title: "extra test",
        body: "x",
        extra: "shouldRemain",
      };
      const { response, ms } = await postsApi.create(payload);
      await postsApi.validateStatus(response, 201);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBeTruthy();
      if (body.extra !== undefined) expect(body.extra).toBe(payload.extra);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });

  test(`Run ${run} - POST /posts with large payload`, async ({
    playwright,
  }) => {
    const { postsApi, apiContext } = await createPostsSetup(playwright);
    try {
      const long = "x".repeat(5000);
      const payload = { userId: 7, title: long, body: long };
      const { response, ms } = await postsApi.create(payload);
      await postsApi.validateStatus(response, 201);
      postsApi.validateResponseTime(ms, 2000);
      const body = await response.json();
      expect(body.id).toBeTruthy();
      expect(body.title.length).toBeGreaterThan(1000);
    } finally {
      await disposePostsSetup(apiContext);
    }
  });
}
