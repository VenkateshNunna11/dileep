import { germanPhoneNumber } from "../pages";

const configured = import.meta.env.VITE_SITE_URL;
export const site = configured
  ? new URL(import.meta.env.BASE_URL, configured)
  : null;
const absolute = (path) => (site ? new URL(path, site).href : undefined);
const company = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EuroStep Germany",
  url: absolute(""),
  logo: absolute("media/logo.png"),
  email: "infoeurostepgermany@gmail.com",
  telephone: [germanPhoneNumber, "+916305452339"],
  sameAs: ["https://www.instagram.com/euro_step_germany"],
};

export default function PageHead({ page }) {
  const title = page.title + " | EuroStep Germany";
  const url = !page.noindex && absolute(page.slug ? page.slug + "/" : "");
  const image = absolute("media/eurostep-germany.jpg");
  return (
    <>
      <title>{title}</title>
      {page.noindex && <meta name="robots" content="noindex" />}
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
