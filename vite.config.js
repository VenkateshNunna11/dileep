import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode, isSsrBuild, isPreview }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd());
  let base = "/";
  if (VITE_SITE_URL) {
    const url = new URL(VITE_SITE_URL);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      throw new Error(
        "VITE_SITE_URL must be a public HTTP(S) URL without credentials, query or fragment.",
      );
    }
    base = url.pathname.replace(/\/?$/, "/");
  }
  return {
    base,
    plugins: [react()],
    appType: isPreview ? "mpa" : "spa",
    build: { copyPublicDir: !isSsrBuild },
  };
});
