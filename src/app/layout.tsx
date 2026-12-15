import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ArtBackground } from "@/components/art-background";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://facundo-amado.vercel.app"),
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
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          // Activa las animaciones de entrada solo cuando hay JavaScript.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-full">
        <ArtBackground />
        {children}
      </body>
    </html>
  );
}
