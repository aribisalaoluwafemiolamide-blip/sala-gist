import type { Metadata } from "next";
import { Merriweather, Poppins } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap"
});

const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-merriweather",
  weight: ["400", "700", "900"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Nigerian Education News`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Nigerian education news",
    "JAMB updates",
    "WAEC updates",
    "NECO news",
    "Post UTME",
    "Scholarships in Nigeria",
    "Admission lists"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Nigerian Education News`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/sala-logo.png" }]
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Nigerian Education News`,
    description: SITE_DESCRIPTION,
    images: ["/sala-logo.png"]
  },
  icons: {
    icon: "/sala-logo.png",
    shortcut: "/sala-logo.png",
    apple: "/sala-logo.png"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${merriweather.variable} font-sans`}>
        <ThemeProvider>
          <Header />
          <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-4 py-6 md:px-6">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
