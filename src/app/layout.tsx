import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NepTrip | Nepal Travel Planner",
    template: "%s | NepTrip",
  },
  description:
    "Plan your Nepal trip with season guidance, destination insights, and practical daily cost estimates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        dmSans.variable,
        playfair.variable,
        "font-sans",
      )}
    >
      <body className="min-h-full bg-background text-foreground">
        <a href="#main" className="sr-only focus-visible:not-sr-only">
          Skip to main content
        </a>
        <div id="wrapper" className="wrapper w-full relative overflow-clip">
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </div>
        <a href="#wrapper" className="sr-only focus-visible:not-sr-only">
          Skip to content
        </a>
      </body>
    </html>
  );
}
