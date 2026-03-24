import { APIRequestContext } from "@playwright/test";
import { PostsAPI } from "../api/PostsAPI";
import { Post } from "../models/PostModel";
import { readJson, loadEnv } from "../utils/apiHelper";

// Shared helper to create/dispose API client used across smaller spec files
export type PostsSetup = {
  postsApi: PostsAPI;
  apiContext: APIRequestContext;
  postData: Post[];
};

export async function createPostsSetup(playwright: any): Promise<PostsSetup> {
  loadEnv();
  const postData = readJson<Post[]>("src/data/postData.json");
  const apiContext = await playwright.request.newContext({
    baseURL: process.env.BASE_URL,
  });
  const postsApi = new PostsAPI(
    apiContext,
    process.env.BASE_URL || "https://jsonplaceholder.typicode.com/",
  );
  return { postsApi, apiContext, postData };
}

export async function disposePostsSetup(apiContext?: APIRequestContext) {
  if (apiContext) await apiContext.dispose();
}
