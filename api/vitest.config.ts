import { resolve } from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": resolve(__dirname, "./src"),
      src: resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "node",
    root: ".",
    include: ["src/**/*.spec.ts"],
  },
});
