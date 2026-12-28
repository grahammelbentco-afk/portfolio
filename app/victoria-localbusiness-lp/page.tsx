import type { Metadata } from "next";
import About from "@/components/local-lp/About";
import Clients from "@/components/local-lp/Clients";
import Faq from "@/components/local-lp/Faq";
import Featured from "@/components/local-lp/Featured";
import FinalCta from "@/components/local-lp/FinalCta";
import Hero from "@/components/local-lp/Hero";
import LpFooter from "@/components/local-lp/LpFooter";
import SiteMotion from "@/components/SiteMotion";
import PreviewDialog from "@/components/local-lp/PreviewDialog";
import Pricing from "@/components/local-lp/Pricing";
import Problems from "@/components/local-lp/Problems";
import Steps from "@/components/local-lp/Steps";
import TopBar from "@/components/local-lp/TopBar";
import Work from "@/components/local-lp/Work";
import { s } from "@/components/local-lp/styles";
import { site } from "@/content/homepage";
import { lp } from "@/content/victoria-localbusiness-lp";

const shareImage = "/images/local-lp/og-victoria.jpg";

export const metadata: Metadata = {
  title: lp.title,
  description: lp.description,
  alternates: { canonical: lp.path },
  robots: lp.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: lp.path,
    siteName: site.name,
    title: lp.title,
    description: lp.description,
    images: [{ url: shareImage, width: 1200, height: 630, alt: "Webleta: see your new website free, before you pay a cent" }],
  },
  twitter: { card: "summary_large_image", title: lp.title, description: lp.description, images: [shareImage] },
};

/** Landing page for local businesses in Victoria. No site menu: every link leads to the form or a call. */
export default function Page() {
  return (
    <div className={s.page}>
      <TopBar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Clients />
        <Featured />
        <Problems />
        <Work />
        <Steps />
        <Pricing />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <LpFooter />
      <PreviewDialog />
      <SiteMotion />
    </div>
  );
}
