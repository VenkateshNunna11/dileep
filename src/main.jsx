import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import { createRoutes } from "./routes";

const root = document.getElementById("root");
const year = Number(root.dataset.year) || new Date().getFullYear();
const router = createBrowserRouter(createRoutes(year), {
  basename: import.meta.env.BASE_URL,
});
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
