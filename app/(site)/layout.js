import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/modules/components/layout/Header";
import Footer from "@/modules/components/layout/Footer";
import ScrollProgress from "@/modules/components/layout/ScrollProgress";
import CustomScripts from "@/modules/scripts/CustomScripts";
import site from "@/content/global.json";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: {
    default: site.seo.defaultTitle,
    template: site.seo.titleTemplate || "%s",
  },
  description: site.seo.description,
  applicationName: site.seo.siteName,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B3A6B",
};

export default function SiteLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        data-mobile-nav-style="full-screen-menu"
        data-mobile-nav-bg-color=""
        className={`${inter.className} ${inter.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
        {site.whatsapp.show && site.whatsapp.link ? (
          <a
            href={site.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={site.whatsapp.ariaLabel || "Chat with us on WhatsApp"}
            className="btn btn-rounded rounded-full btn-box-shadow jak-whatsapp"
            style={{
              position: "fixed",
              right: "20px",
              bottom: "20px",
              zIndex: 9999,
              backgroundColor: "#25D366",
              color: "#ffffff",
              border: "1px solid #1faa52",
              padding: "10px",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
          </a>
        ) : null}
        <ScrollProgress />
        <CustomScripts />
      </body>
    </html>
  );
}
