import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";
// import { Analytics } from "@vercel/analytics/next"; // not rendered at the moment
import Footer from "@/components/footer";
import { MrForkProvider } from "@/components/mr-fork/provider";
import { ProjectModalHost } from "@/components/project-modal-host";
import { HeyStalker } from "@/components/hey-stalker";
import { THEME_INIT_SCRIPT } from "@/lib/theme-init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  title: "Hung",
  openGraph: {
    images: [""],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved dark mode choice before the first paint (lib/theme-init.ts). A plain
            <script> on purpose: next/script's beforeInteractive waits for Next to boot, which is
            after the page has painted light. React logs a dev-only "script tag" warning for this. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} antialiased`}
      >
        <HeyStalker />
        <MrForkProvider>
          <ProjectModalHost>
            {children}
            <Footer />
          </ProjectModalHost>
        </MrForkProvider>
      </body>
    </html>
  );
}