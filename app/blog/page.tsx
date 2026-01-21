/**
 * Blog Listing Page (blog/page.tsx)
 * 
 * This page displays a list of blog posts (route: /blog)
 * 
 * KEY CONCEPTS:
 * - This is a SERVER COMPONENT (no "use client" directive)
 * - Server Components can fetch data directly using async/await
 * - Data fetching happens on the SERVER (not in the browser)
 * - The fetched data is rendered into HTML before sending to browser
 * 
 * FILE-BASED ROUTING:
 * - app/blog/page.tsx → maps to route: /blog
 * - The folder name 'blog' becomes part of the URL
 */

import Link from "next/link";

/**
 * TypeScript Interface for Blog Post
 * Defines the shape of data we expect from DummyJSON API
 */
interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
}

/**
 * API Response Interface
 * DummyJSON wraps posts in a 'posts' array
 */
interface PostsResponse {
    posts: Post[];
    total: number;
    skip: number;
    limit: number;
}

/**
 * Fetch posts from DummyJSON API
 * 
 * This is a server-side function that fetches data.
 * - Runs on the server during build/request
 * - Never exposes API calls to the browser
 * - Keeps sensitive logic secure on the server
 * 
 * NOTE: We use DummyJSON instead of JSONPlaceholder because
 * it provides real English content instead of Latin placeholder text!
 * 
 * @returns Array of blog posts
 */
async function getPosts(): Promise<Post[]> {
    // Fetch data from DummyJSON (provides real English content!)
    const response = await fetch(
        "https://dummyjson.com/posts?limit=10",
        {
            // Cache configuration for Next.js
            // 'no-store' means fetch fresh data on every request
            cache: "no-store",
        }
    );

    // Check if the request was successful
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    // Parse the JSON response
    const data: PostsResponse = await response.json();

    // DummyJSON returns { posts: [...] }, so we extract the posts array
    return data.posts;
}

/**
 * BlogPage Component
 * 
 * Demonstrates:
 * 1. Async Server Component for data fetching
 * 2. Rendering a list of items
 * 3. Linking to dynamic routes using next/link
 * 
 * @returns JSX for the blog listing page
 */
export default async function BlogPage() {
    // Fetch posts on the SERVER (this is await in a Server Component!)
    const posts = await getPosts();

    return (
        <div>
            {/* Page Header */}
            <h1>Blog Posts</h1>
            <p>
                These posts are fetched from <strong>DummyJSON API</strong> on the
                server. The data is already rendered into HTML when it reaches your browser!
            </p>

            {/* 
        Blog Posts List
        - Map over the posts array to render each post
        - Each post links to its dynamic detail page
      */}
            <div className="blog-list" style={{ marginTop: "2rem" }}>
                {posts.map((post) => (
                    <article key={post.id} className="blog-post">
                        {/* 
              Post Title with Link
              - Link component enables client-side navigation
              - href="/blog/[id]" creates dynamic route URL
            */}
                        <h3>
                            <Link href={`/blog/${post.id}`}>{post.title}</Link>
                        </h3>

                        {/* 
              Post Preview
              - Show first 100 characters of the body
              - Ellipsis (...) indicates more content available
            */}
                        <p>{post.body.substring(0, 100)}...</p>

                        {/* Read More Link */}
                        <Link href={`/blog/${post.id}`} className="text-link">
                            Read more →
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
