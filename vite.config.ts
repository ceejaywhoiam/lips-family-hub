import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  plugins: [cloudflare({ viteEnvironment: { name: "ssr" } })],
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
  },
});
