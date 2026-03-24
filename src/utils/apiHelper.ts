import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

// Load environment files
export function loadEnv() {
  dotenv.config();
  const env = process.env.ENV || "dev";
  const envFile = `.env.${env}`;
  if (fs.existsSync(envFile)) {
    dotenv.config({ path: envFile });
  }
}

// Read JSON test data from file
export function readJson<T>(relativePath: string): T {
  const absolute = path.resolve(process.cwd(), relativePath);
  const raw = fs.readFileSync(absolute, "utf8");
  return JSON.parse(raw) as T;
}
