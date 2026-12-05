import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f6f9fe",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "KTUSPOT — Your KTU Journey, A Little Less Complicated",
  description:
    "KTUSPOT is a student-driven academic resource platform for APJ Abdul Kalam Technological University (KTU), Kerala. Find previous-year question papers, official syllabus (2019 & 2024 schemes), and Activity Points guides in one place.",
  applicationName: "KTUSPOT",
  authors: [{ name: "KTUSPOT" }],
  keywords: [
    "KTUSPOT",
    "KTU question papers",
    "KTU syllabus",
    "KTU 2024 scheme",
    "KTU 2019 scheme",
    "KTU activity points",
    "APJ Abdul Kalam Technological University",
    "Kerala engineering resources",
  ],
  openGraph: {
    title: "KTUSPOT — Everything KTU. One Place to Find It.",
    description:
      "Free KTU previous-year question papers, official syllabus, and Activity Points reference across 2019 and 2024 schemes. Built by students, for students.",
    url: "https://www.ktuspot.in",
    siteName: "KTUSPOT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@ktuspot",
    creator: "@ktuspot",
    title: "KTUSPOT — Your KTU Journey, A Little Less Complicated",
    description:
      "Find KTU question papers, official syllabus, and activity points information in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-[#f6f9fe] text-[#09172e] antialiased selection:bg-[#5da3f5]/30 selection:text-[#09172e]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
