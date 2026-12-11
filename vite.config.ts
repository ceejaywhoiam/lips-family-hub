import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  plugins: [cloudflare({ viteEnvironment: { name: "ssr" } })],
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            minSize: 20000,
            maxSize: 250000,
            groups: [
              {
                name: "react-vendor",
                test: /node_modules[\\/](react|react-dom)/,
                priority: 25,
              },
              {
                name: "tanstack-vendor",
                test: /node_modules[\\/]@tanstack/,
                priority: 20,
              },
              {
                name: "ui-vendor",
                test: /node_modules[\\/]@radix-ui/,
                priority: 15,
              },
              {
                name: "vendor",
                test: /node_modules/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
  },
});
