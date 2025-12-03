import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import Providers from "./Providers";
import Modals from "@/components/_modals/modals";

// ✅ Import fonts
import { Inter } from "next/font/google";

// Inter from Google
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Helvetica as system font (not in Google Fonts, so we map it manually)
const helvetica = {
  variable: "--font-helvetica",
  className: "font-helvetica", // we’ll define in globals.css
};

export const metadata: Metadata = {
  title: "Vidya",
  description:
    "Vidya offers global internship opportunities and curated courses for students and professionals. Explore, learn, and grow with our app-based platform.",
  other: {
    "google-site-verification": "Qe3lRn9lkoGJMAcRyp79m3MJ9C2XSxVBzZoOOI8bK-A",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${helvetica.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KZB8DWQ8');`}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-KZB8DWQ8"
            height="0" 
            width="0" 
            style={{display: 'none', visibility: 'hidden'}}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Providers>
          <main className="flex-1">
            {children}
          </main>
          <Modals />
          {/* <Footer /> */}
        </Providers>
      </body>
    </html>
  );
}
