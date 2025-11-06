import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Market Intelligence Dashboard | IT/BPS Analytics",
  description:
    "Comprehensive market intelligence dashboard for IT & BPS sector analysis, providing actionable insights for leadership and sales teams.",
  keywords: [
    "market intelligence",
    "IT services",
    "BPS",
    "analytics",
    "competitive analysis",
    "NTT DATA",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-muted">
          <header className="bg-white border-b border-muted-dark shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold gradient-text">
                    Market Intelligence Dashboard
                  </h1>
                  <p className="text-sm text-text-light mt-1">
                    IT & BPS Sector Analysis
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-text-light hidden sm:inline">
                    NTT DATA Research & GTM Analytics
                  </span>
                </div>
              </div>
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>

          <footer className="bg-white border-t border-muted-dark mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <p className="text-sm text-text-light text-center">
                © {new Date().getFullYear()} NTT DATA. Built with Next.js,
                TypeScript, and Tailwind CSS.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
