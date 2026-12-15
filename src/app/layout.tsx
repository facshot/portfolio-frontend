import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facundo Amado · Frontend developer",
  description:
    "Frontend developer from Argentina. React, Next.js, TypeScript and Tailwind. Live demos of dashboards, stores, booking flows and interactive 3D.",
  openGraph: {
    title: "Facundo Amado · Frontend developer",
    description:
      "Live demos of dashboards, stores, booking flows and interactive 3D.",
    images: ["/work/despiece.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
