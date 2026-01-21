/**
 * Root Layout Component (layout.tsx)
 * 
 * This is the ROOT LAYOUT for the entire application.
 * It wraps ALL pages and persists across route navigation.
 * 
 * KEY CONCEPTS:
 * - Layouts in Next.js are shared UI that persist across routes
 * - The {children} prop renders the current page content
 * - This file MUST export an <html> and <body> tag for the root layout
 * - Navigation placed here appears on EVERY page
 */

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

/**
 * Metadata object for SEO optimization
 * Next.js automatically adds this to the <head> of all pages
 */
export const metadata: Metadata = {
  title: "Mini Blog - Next.js Workshop",
  description: "A minimal blog app to learn Next.js core concepts",
};

/**
 * Root Layout Component
 * 
 * @param children - The page content that will be rendered inside this layout
 * @returns The complete HTML structure with navigation and main content
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* 
          Navigation Component
          - Uses next/link for client-side navigation (no full page reload)
          - Links persist across all pages because they're in the layout
        */}
        <nav>
          <ul>
            {/* 
              Link component from next/link
              - Enables client-side navigation
              - Prefetches linked pages automatically
              - Prevents full page reloads
            */}
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </nav>

        {/* 
          Main Content Area
          - {children} is replaced with the current page content
          - When you navigate to /, page.tsx content appears here
          - When you navigate to /blog, blog/page.tsx content appears here
        */}
        <main>{children}</main>
      </body>
    </html>
  );
}
