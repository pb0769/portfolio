import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { createContactHandler } from "./server/contact.ts";
import { headers } from "./server/headers.ts";

function configure(server: ViteDevServer | PreviewServer) {
  const env = loadEnv(server.config.mode, server.config.root, ["RESEND_API_KEY", "CONTACT_FROM"]);
  server.middlewares.use("/api/contact", createContactHandler(env));
}

export default defineConfig({
  build: { assetsInlineLimit: 0 },
  plugins: [
    tailwindcss(),
    { name: "pit-radio", configureServer: configure, configurePreviewServer: configure },
  ],
  preview: { headers },
});
