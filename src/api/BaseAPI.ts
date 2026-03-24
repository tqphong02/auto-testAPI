import { APIRequestContext, APIResponse } from "@playwright/test";
import Ajv, { Schema } from "ajv";
import { logger } from "../utils/logger";

// BaseAPI contains shared methods for HTTP verbs, logging and validation
export class BaseAPI {
  protected readonly request: APIRequestContext;
  protected readonly baseURL: string;
  private readonly ajv: Ajv;

  constructor(request: APIRequestContext, baseURL: string) {
    this.request = request;
    this.baseURL = baseURL;
    this.ajv = new Ajv({ allErrors: true });
  }

  // Generic GET
  protected async get(path: string, headers?: Record<string, string>) {
    const url = `${this.baseURL.replace(/\/$/, "")}${path}`;
    const start = Date.now();
    logger.info(`GET ${url}`);
    const response = await this.request.get(path, { headers });
    const ms = Date.now() - start;
    await this.logResponse(response, ms);
    return { response, ms };
  }

  // Generic POST
  protected async post(
    path: string,
    data: any,
    headers?: Record<string, string>,
  ) {
    const url = `${this.baseURL.replace(/\/$/, "")}${path}`;
    const start = Date.now();
    logger.info(`POST ${url} - payload: ${JSON.stringify(data)}`);
    const response = await this.request.post(path, {
      data: JSON.stringify(data),
      headers,
    });
    const ms = Date.now() - start;
    await this.logResponse(response, ms);
    return { response, ms };
  }

  // Generic PUT
  protected async put(
    path: string,
    data: any,
    headers?: Record<string, string>,
  ) {
    const url = `${this.baseURL.replace(/\/$/, "")}${path}`;
    const start = Date.now();
    logger.info(`PUT ${url} - payload: ${JSON.stringify(data)}`);
    const response = await this.request.put(path, {
      data: JSON.stringify(data),
      headers,
    });
    const ms = Date.now() - start;
    await this.logResponse(response, ms);
    return { response, ms };
  }

  // Generic PATCH
  protected async patch(
    path: string,
    data: any,
    headers?: Record<string, string>,
  ) {
    const url = `${this.baseURL.replace(/\/$/, "")}${path}`;
    const start = Date.now();
    logger.info(`PATCH ${url} - payload: ${JSON.stringify(data)}`);
    const response = await this.request.patch(path, {
      data: JSON.stringify(data),
      headers,
    });
    const ms = Date.now() - start;
    await this.logResponse(response, ms);
    return { response, ms };
  }

  // Generic DELETE
  protected async delete(path: string, headers?: Record<string, string>) {
    const url = `${this.baseURL.replace(/\/$/, "")}${path}`;
    const start = Date.now();
    logger.info(`DELETE ${url}`);
    const response = await this.request.delete(path, { headers });
    const ms = Date.now() - start;
    await this.logResponse(response, ms);
    return { response, ms };
  }

  // Log response details
  private async logResponse(response: APIResponse, ms: number) {
    const status = response.status();
    const text = await response.text().catch(() => "<non-text body>");
    logger.info(`Response: status=${status}, time=${ms}ms, body=${text}`);
  }

  // Validate status code
  public async validateStatus(response: APIResponse, expected: number) {
    const status = response.status();
    if (status !== expected) {
      throw new Error(`Expected status ${expected} but got ${status}`);
    }
    return true;
  }

  // Validate response time in ms
  public validateResponseTime(ms: number, limit = 2000) {
    if (ms > limit) {
      throw new Error(`Response time ${ms}ms exceeds limit ${limit}ms`);
    }
    return true;
  }

  // Validate JSON schema using ajv
  public validateSchema(body: any, schema: Schema) {
    const validate = this.ajv.compile(schema as object);
    const valid = validate(body);
    if (!valid) {
      // include errors in thrown message
      const err = this.ajv.errorsText(validate.errors);
      throw new Error(`Schema validation failed: ${err}`);
    }
    return true;
  }
}
