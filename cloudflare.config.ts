import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "tanstack-start-ts",
    compatibilityDate: "2026-12-03",
    compatibilityFlags: ["nodejs_compat"],
    observability: { enabled: true },
    entrypoint: "@tanstack/react-start/server-entry",
  },
} satisfies CloudflareConfig;
