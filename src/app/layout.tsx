import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import ClientProviders from "@/components/providers/ClientProviders";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LeadFlow — Micro CRM for Freelancers",
  description:
    "Track leads, manage projects, and visualize revenue — all in one calm, focused workspace built for freelancers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${dmSans.variable} font-dm antialiased`}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}

