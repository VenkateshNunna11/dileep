import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "../src/App";
import { guides } from "../src/guides";

const template = await readFile("dist/index.html", "utf8");
const year = new Date().getFullYear();
const configured = import.meta.env.VITE_SITE_URL;
const site = configured ? new URL(import.meta.env.BASE_URL, configured) : null;
const absolute = (path) => (site ? new URL(path, site).href : undefined);
const company = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EuroStep Germany",
  url: absolute(""),
  logo: absolute("media/logo.png"),
  email: "infoeurostepgermany@gmail.com",
  telephone: ["+4915510866832", "+916305452339"],
  sameAs: ["https://www.instagram.com/euro_step_germany"],
};

const titleTag = /<title>([^<]+)<\/title>/;
const descriptionTag = /<meta\s+name="description"\s+content="([^"]+)"\s*\/?>/;
const home = {
  slug: "",
  title: template.match(titleTag)[1].trim(),
  description: template.match(descriptionTag)[1],
};

function Head({ page, url }) {
  const title = page.slug ? page.title + " | EuroStep Germany" : page.title;
  const image = absolute("media/eurostep-germany.jpg");
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta
        name="twitter:card"
        content={image ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      {url && (
        <>
          <link rel="canonical" href={url} />
          <meta property="og:url" content={url} />
          <meta property="og:image" content={image} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="Students walking on a German university campus"
          />
          <meta name="twitter:image" content={image} />
        </>
      )}
      {!page.slug && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(company).replaceAll("<", "\\u003c"),
          }}
        />
      )}
    </>
  );
}

const urls = [];
for (const page of [home, ...guides]) {
  const path = page.slug ? page.slug + "/" : "";
  const url = absolute(path);
  if (url) urls.push(url);
  const head = renderToStaticMarkup(<Head page={page} url={url} />);
  const markup = renderToString(<App slug={page.slug} year={year} />);
  // React emits image preload hints before the app markup.
  const preload = markup.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? "";
  const html = template
    .replace(descriptionTag, "")
    .replace(titleTag, () => head + preload)
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root" data-year="' +
        year +
        '">' +
        markup.slice(preload.length) +
        "</div>",
    );
  if (!html.includes("<h1") || !html.includes("data-year="))
    throw new Error("Failed to render " + path);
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
  robots += "Sitemap: " + absolute("sitemap.xml") + "\n";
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
console.log("Pre-rendered " + (guides.length + 1) + " pages.");
