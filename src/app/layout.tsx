import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.scss";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Yash Dhanaji Parit | AI/ML & Software Developer",
  description:
    "The portfolio of Yash Dhanaji Parit, an AI/ML student and software developer exploring intelligent applications, generative AI, and agentic systems.",
  applicationName: "YashParit Portfolio",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "YashParit Portfolio",
    title: "Yash Dhanaji Parit | AI/ML & Software Developer",
    description:
      "Explore projects and work in artificial intelligence, machine learning, generative AI, and software development.",
  },
  twitter: {
    card: "summary",
    title: "Yash Dhanaji Parit | AI/ML & Software Developer",
    description:
      "AI/ML student and software developer exploring intelligent applications and agentic systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${ibmPlexMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
