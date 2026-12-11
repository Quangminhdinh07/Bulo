import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

export default defineConfig({
  test: {
    // Load .env into process.env for tests (in CI there's no .env; real env vars are used)
    env: loadEnv("", process.cwd(), ""),
    // Runs before every test file: resets the tables, closes the pool at the end
    setupFiles: ["./test/setup.ts"],
    // All test files share one database, so run them one at a time
    fileParallelism: false,
  },
});