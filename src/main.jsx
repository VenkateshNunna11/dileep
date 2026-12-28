import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "../styles.css";
import App from "./App";
import { guides } from "./guides";

const root = document.getElementById("root");
const slug = location.pathname
  .slice(import.meta.env.BASE_URL.length)
  .replace(/\/?(?:index\.html)?$/, "");
const guide = guides.find((page) => page.slug === slug);
const year = Number(root.dataset.year) || new Date().getFullYear();
const app = (
  <StrictMode>
    <App slug={slug} year={year} />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  if (guide) {
    document.title = guide.title + " | EuroStep Germany";
    document.querySelector('meta[name="description"]').content =
      guide.description;
  }
  createRoot(root).render(app);
}
