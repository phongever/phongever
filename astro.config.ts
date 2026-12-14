import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://phongever.xyz",
  markdown: {
    shikiConfig: {
      theme: "monokai",
    },
  },
  vite: {
    resolve: {
      alias: {
        "@config": fileURLToPath(new URL("./src/config", import.meta.url)),
      },
    },
  },
});
