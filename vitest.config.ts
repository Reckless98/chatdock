import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  test: {
    coverage: {
      exclude: ["src/app/**", "src/components/**"],
      provider: "v8",
      reporter: ["text", "html"],
    },
    environment: "node",
    globals: false,
  },
});
