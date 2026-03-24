import { APIRequestContext } from "@playwright/test";
import { BaseAPI } from "./BaseAPI";
import { Post } from "../models/PostModel";
import { postSchema } from "../schemas/post.schema";

// PostsAPI implements service object model for /posts endpoints
export class PostsAPI extends BaseAPI {
  public readonly endpoint = "/posts";
  public readonly headers = { "Content-Type": "application/json" };

  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  // GET /posts
  public async getAll() {
    return await this.get(this.endpoint, this.headers);
  }

  // GET /posts/:id
  public async getById(id: number) {
    return await this.get(`${this.endpoint}/${id}`, this.headers);
  }

  // POST /posts
  public async create(post: Post) {
    return await this.post(this.endpoint, post, this.headers);
  }

  // PUT /posts/:id
  public async update(id: number, post: Partial<Post>) {
    return await this.put(`${this.endpoint}/${id}`, post, this.headers);
  }

  // PATCH /posts/:id
  public async patchById(id: number, post: Partial<Post>) {
    return await super.patch(`${this.endpoint}/${id}`, post, this.headers);
  }

  // DELETE /posts/:id
  public async remove(id: number) {
    return await this.delete(`${this.endpoint}/${id}`, this.headers);
  }

  // Helper to validate a post object against schema
  public validatePostSchema(body: any) {
    return this.validateSchema(body, postSchema);
  }
}
