/**
 * Home Page Component (page.tsx)
 * 
 * This is the HOME PAGE of our application (route: /)
 * 
 * KEY CONCEPTS:
 * - This is a SERVER COMPONENT by default (no "use client" directive)
 * - Server Components run ONLY on the server during build/request time
 * - Server Components can NOT use React hooks (useState, useEffect, etc.)
 * - Server Components CAN import and render Client Components
 * 
 * FILE-BASED ROUTING:
 * - app/page.tsx → maps to route: /
 * - The filename 'page.tsx' is special in Next.js App Router
 */

// Import the Counter component (a Client Component)
import Counter from "./components/Counter";

// Import the Image component from Next.js for optimized images
import Image from "next/image";

/**
 * HomePage Component
 * 
 * Demonstrates:
 * 1. Server Component as the default rendering mode
 * 2. How to compose Client Components within Server Components
 * 3. How to use the next/image component for optimized images
 * 
 * @returns JSX for the home page
 */
export default function HomePage() {
  return (
    <div>
      {/* 
        Hero Section
        - This HTML renders on the SERVER
        - No JavaScript is sent to the browser for this static content
      */}
      <section className="hero">
        <h1>Next.js Mini Blog</h1>
        <p>
          Welcome to the Next.js Workshop! This application demonstrates
          core Next.js concepts including file-based routing, layouts,
          Server Components, Client Components, and data fetching.
        </p>
      </section>

      {/* 
        Image Example Section
        - Demonstrates the next/image component
        - Images are automatically optimized by Next.js
        - Supports lazy loading, responsive sizing, and modern formats
      */}
      <section className="card">
        <h2>Image Optimization (next/image)</h2>
        <p>
          Next.js provides an <code>Image</code> component that automatically
          optimizes images for better performance.
        </p>

        {/* 
          next/image Component
          - Automatically serves images in modern formats (WebP, AVIF)
          - Lazy loads images by default
          - Prevents layout shift with required width/height
          - For external URLs, add domain to next.config.ts
        */}
        <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <Image
              src="https://picsum.photos/seed/nextjs/300/200"
              // src="/images/flower.jpg"
              alt="Sample image from Picsum"
              width={300}
              height={200}
              style={{ borderRadius: "8px" }}
            // quality={100}
            // priority
            // loading="eager"
            />
            <p style={{ fontSize: "0.875rem", marginTop: "0.5rem", color: "#6b7280" }}>
              External image (requires config)
            </p>
          </div>
        </div>
      </section>

      {/* 
        Counter Section
        - Counter is a CLIENT COMPONENT (uses "use client")
        - It includes interactive JavaScript (useState, onClick handlers)
        - The Counter component is imported and rendered here
        - This demonstrates: Server Component importing Client Component
      */}
      <section className="card">
        <h2>Interactive Counter (Client Component)</h2>
        <p>
          This counter uses React&apos;s <code>useState</code> hook,
          making it a Client Component. Try clicking the buttons!
        </p>
        <Counter />
      </section>

      {/* 
        Workshop Information
        - Again, static content rendered on the server
      */}
      <section className="card">
        <h2>What You&apos;ll Learn</h2>
        <ul style={{ paddingLeft: "1.5rem", marginTop: "0.5rem" }}>
          <li>App Router and file-based routing</li>
          <li>Creating layouts for shared UI</li>
          <li>Server Components vs Client Components</li>
          <li>Dynamic routes with URL parameters</li>
          <li>Server-side data fetching</li>
          <li>Image optimization with next/image</li>
        </ul>
      </section>
    </div>
  );
}
