import type { Metadata } from "next";
import { Fraunces, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SITE } from "@/lib/content";

// Display serif — high-contrast editorial, variable with italic for kinetic type.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body / UI grotesque.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Labels, eyebrows, oversized section numbers.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "HHWS Horizon — From Evidence to Action | Data Storytelling for Education Policy in Qatar",
    template: "%s | HHWS Horizon",
  },
  description: SITE.tagline,
  applicationName: "HHWS Horizon",
  keywords: [
    "Hamad Bin Khalifa University",
    "HBKU",
    "data storytelling",
    "education policy",
    "Qatar",
    "inclusive education",
    "sustainable education",
    "governance",
  ],
  openGraph: {
    title: "HHWS Horizon — From Evidence to Action",
    description: SITE.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-bone-text">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
