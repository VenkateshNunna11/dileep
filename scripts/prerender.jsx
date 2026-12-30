import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
import { createRoutes, pageRoutes } from "../src/routes";
import { site } from "../src/components/PageHead";

const template = await readFile("dist/index.html", "utf8");
const year = new Date().getFullYear();
const basename = import.meta.env.BASE_URL;
const handler = createStaticHandler(createRoutes(year), { basename });
const urls = [];

for (const {
  handle: { page },
} of pageRoutes) {
  const path = page.slug ? page.slug + "/" : "";
  const url = new URL(path, site || new URL(basename, "http://localhost"));
  if (site) urls.push(url.href);
  const context = await handler.query(new Request(url));
  if (
    context instanceof Response ||
    context.statusCode !== 200 ||
    context.errors
  )
    throw new Error("Failed to match " + url.pathname);
  const router = createStaticRouter(handler.dataRoutes, context);
  const markup = renderToString(
    <div id="root" data-year={year}>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </div>,
  );
  // React 19 hoists page metadata and image preload links ahead of the root.
  const start = markup.indexOf('<div id="root"');
  if (
    start < 0 ||
    !markup.includes("<h1") ||
    !markup.slice(0, start).includes("<title>")
  )
    throw new Error("Incomplete page for " + url.pathname);
  const html = template
    .replace("</head>", () => markup.slice(0, start) + "</head>")
    .replace('<div id="root"></div>', () => markup.slice(start));
  await mkdir("dist/" + path, { recursive: true });
  await writeFile("dist/" + path + "index.html", html);
}

let robots = "User-agent: *\nAllow: /\n";
if (site) {
  const entries = urls
    .map(
      (url) => "  <url><loc>" + url.replaceAll("&", "&amp;") + "</loc></url>",
    )
    .join("\n");
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      entries +
      "\n</urlset>\n",
  );
  robots += "Sitemap: " + new URL("sitemap.xml", site).href + "\n";
  if (site.pathname !== "/")
    console.warn(
      "Serve robots.txt at the domain root when deploying in a subdirectory.",
    );
} else {
  console.warn(
    "Set VITE_SITE_URL for canonical URLs, absolute social images and sitemap.xml.",
  );
}
await writeFile("dist/robots.txt", robots);
console.log("Pre-rendered " + pageRoutes.length + " pages.");
