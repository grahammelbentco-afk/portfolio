import type { Metadata } from "next";
import Profile from "@/components/graham/Profile";
import { links, meta } from "@/content/graham";
import { site } from "@/content/homepage";

const shareImage = { url: "/og-portfolio.jpg", width: 1598, height: 2560, alt: "Webleta web development portfolio by Graham Orprecio" };

/** Graham's portfolio. Its own title, description and share card replace the agency homepage's. */
export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  authors: [{ name: "Graham Orprecio" }],
  alternates: { canonical: "/graham/" },
  openGraph: { type: "website", locale: "en_PH", url: "/graham/", siteName: site.name, title: meta.title, description: meta.description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [shareImage.url] },
};

const page = `${site.url}/graham/`;

/** Tells Google who this page is about. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${page}#webpage`,
      url: page,
      name: meta.title,
      description: meta.description,
      about: { "@id": `${page}#person` },
      inLanguage: "en-PH",
    },
    {
      "@type": "Person",
      "@id": `${page}#person`,
      name: "Graham Orprecio",
      url: page,
      image: `${site.url}/icon-512.png`,
      jobTitle: "Web developer and designer",
      worksFor: { "@type": "Organization", name: site.name, url: `${site.url}/` },
      sameAs: [links.upwork, links.instagram, links.facebook],
    },
  ],
};

export default function GrahamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Profile />
    </>
  );
}
