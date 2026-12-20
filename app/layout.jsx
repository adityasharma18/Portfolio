import { ToastContainer } from "react-toastify";
import "../public/main.scss";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/data/site";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

const siteTitle = "Aditya Sharma - AI/ML Engineer";
const siteDescription =
  "AI/ML Engineer building computer vision solutions for defence drone systems. YOLO, OpenCV, Python, FastAPI.";

// Shared metadata: link previews (LinkedIn, WhatsApp, X) for every page.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Aditya Sharma" }],
  openGraph: {
    type: "website",
    siteName: "Aditya Sharma",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Aditya Sharma - AI/ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og-image.jpg`],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Roboto+Slab:wght@400;500;700&display=swap"
        />

        {/* Google Analytics: only loads when NEXT_PUBLIC_GOOGLE_ANALYTICS is set */}
        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}
        <Analytics />
        <SpeedInsights />
      </head>
      <body className="">
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        {children}
      </body>
    </html>
  );
}
