import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recoverpay.app"),
  title: "RecoverPay — Stop Losing Revenue to Failed Payments",
  description:
    "SaaS companies lose 5-10% of MRR from failed payments. RecoverPay recovers 60%+ automatically with smart retry logic and dunning emails. Join the waitlist.",
  keywords: [
    "failed payments",
    "payment recovery",
    "SaaS",
    "MRR",
    "dunning",
    "Stripe",
    "subscription billing",
    "churn",
    "revenue recovery",
  ],
  openGraph: {
    title: "RecoverPay — Stop Losing Revenue to Failed Payments",
    description:
      "SaaS companies lose 5-10% of MRR from failed payments. RecoverPay recovers 60%+ automatically with smart retry logic and dunning emails.",
    type: "website",
    siteName: "RecoverPay",
  },
  twitter: {
    card: "summary_large_image",
    title: "RecoverPay — Stop Losing Revenue to Failed Payments",
    description:
      "Recover 60%+ of failed subscription payments automatically. Smart retry logic tailored to each failure reason.",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white">{children}</body>
    </html>
  );
}
