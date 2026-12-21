import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Aditya Paul — Backend & Systems Developer";
const siteDescription =
  "Backend-focused developer and 4th-year IT undergrad at Techno Main Salt Lake (Kolkata, India). Interested in cloud infrastructure, Linux internals, low-level system performance, and developer tooling.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Aditya Paul", url: "https://github.com/adityapaul26" }],
  keywords: [
    "Aditya Paul",
    "adityapaul26",
    "Backend Developer",
    "Systems Programming",
    "Linux",
    "Node.js",
    "TypeScript",
    "Portfolio",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
    siteName: "Aditya Paul",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    creator: "@adityapaul26",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0d1117] text-[#cdd6f4] antialiased">
        {children}
      </body>
    </html>
  );
}
