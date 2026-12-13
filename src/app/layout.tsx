import type { Metadata, Viewport } from "next";
import { Raleway, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import BackToTop from "@/components/BackToTop";
import ScrollProgress from "@/components/ScrollProgress";
import Smoother from "@/components/Smoother";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";
import "./globals.css";

const display = Raleway({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Prime Media: Interactive Experiences for Event Teams in Gujarat & Maharashtra",
    template: "%s | Prime Media",
  },
  description:
    "Interactive floor projection, MagixPix photo booth, gobo lens projection, 3D fan and projection mapping for event management teams. Brought, set up and run by Prime Media across Gujarat and Maharashtra.",
  openGraph: {
    type: "website",
    siteName: "Prime Media",
    images: ["/logo.png"],
  },
  icons: { icon: "/logo-sm.png" },
};

export const viewport: Viewport = {
  themeColor: "#150033",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Prime Media",
  description: "Interactive floor projection, MagixPix photo booth, gobo lens projection, 3D fan and projection mapping for event teams across Gujarat and Maharashtra.",
  telephone: site.phones.map((p) => p.tel),
  email: site.email,
  url: site.url,
  address: { "@type": "PostalAddress", streetAddress: `${site.address.line1}, Halar Road`, addressLocality: "Valsad", postalCode: "396001", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: ["Gujarat", "Maharashtra"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <ScrollProgress />
        <Header />
        <Smoother>
          <main id="main">{children}</main>
          <Footer />
        </Smoother>
        <BackToTop />
        <WhatsAppButton />
        <MobileBar />
      </body>
    </html>
  );
}
