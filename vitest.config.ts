import { configDefaults, defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    globals: true,
    css: false,
    exclude: [...configDefaults.exclude, ".worktrees/**", ".superpowers/**", ".next/**", "out/**"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./") },
  },
})
