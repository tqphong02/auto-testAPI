import { PlaywrightTestConfig } from "@playwright/test";
import * as dotenv from "dotenv";
import * as fs from "fs";

// load .env (default) then override with env-specific file if ENV is set
dotenv.config();
const env = process.env.ENV || "dev";
const envFile = `.env.${env}`;
if (fs.existsSync(envFile)) {
  dotenv.config({ path: envFile });
}

const config: PlaywrightTestConfig = {
  timeout: 30_000,
  retries: 2, // retry on failure
  reporter: [["html", { open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL || "https://jsonplaceholder.typicode.com/",
    extraHTTPHeaders: {
      "content-type": process.env.DEFAULT_CONTENT_TYPE || "application/json",
    },
  },
  // testDir is relative to this config file (src/), so use './tests'
  testDir: "./tests",
};

export default config;
