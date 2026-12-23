import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "CampusMart | Student Marketplace",
  description: "Browse and discover products with CampusMart.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-7 text-sm text-slate-500">
            CampusMart · Advanced Web Technologies Assignment 2
          </div>
        </footer>
      </body>
    </html>
  );
}
