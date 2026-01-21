/**
 * Blog Detail Page (blog/[slug]/page.tsx)
 * 
 * This is a DYNAMIC ROUTE page (route: /blog/:slug)
 * 
 * KEY CONCEPTS:
 * - [slug] folder creates a DYNAMIC SEGMENT in the URL
 * - Any value in the URL (e.g., /blog/1, /blog/42) matches this route
 * - The URL parameter is available via the 'params' prop
 * - This is still a Server Component - fetches data on server
 * 
 * DYNAMIC ROUTING:
 * - app/blog/[slug]/page.tsx → matches /blog/1, /blog/hello, /blog/anything
 * - The square brackets [slug] indicate a dynamic segment
 * - 'slug' is the param name (you can name it anything)
 */

import Link from "next/link";

/**
 * TypeScript Interface for Blog Post
 * Defines the complete structure of a single post from DummyJSON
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
 * Page Props Interface
 * Defines the props that Next.js passes to dynamic route pages
 */
interface PageProps {
    params: Promise<{
        slug: string; // The dynamic segment from the URL
    }>;
}

/**
 * Fetch a single post by ID from DummyJSON
 * 
 * @param id - The post ID from the URL parameter
 * @returns The post data or null if not found
 */
async function getPost(id: string): Promise<Post | null> {
    try {
        // Fetch from DummyJSON API (provides real English content!)
        const response = await fetch(
            `https://dummyjson.com/posts/${id}`,
            {
                cache: "no-store",
            }
        );

        // Handle post not found
        if (!response.ok) {
            return null;
        }

        return response.json();
    } catch (error) {
        console.error("Error fetching post:", error);
        return null;
    }
}

/**
 * BlogPostPage Component
 * 
 * Demonstrates:
 * 1. Dynamic routing with URL parameters
 * 2. Reading params from the URL
 * 3. Fetching specific data based on route parameter
 * 4. Handling "not found" cases
 * 
 * @param params - Contains the dynamic route parameter (slug)
 * @returns JSX for the individual blog post page
 */
export default async function BlogPostPage({ params }: PageProps) {
    /**
     * Access the URL Parameter
     * - 'slug' comes from the folder name [slug]
     * - In URL /blog/5, slug = "5"
     * - In URL /blog/hello, slug = "hello"
     */
    const { slug } = await params;

    // Fetch the specific post using the slug (post ID)
    const post = await getPost(slug);

    // Handle case where post is not found
    if (!post) {
        return (
            <div className="card" style={{ textAlign: "center" }}>
                <h1>Post Not Found</h1>
                <p>Sorry, we couldn&apos;t find a post with ID: {slug}</p>
                <Link href="/blog" className="text-link">
                    ← Back to Blog List
                </Link>
            </div>
        );
    }

    return (
        <div>
            {/* Back Navigation Link */}
            <Link href="/blog" className="text-link" style={{ display: "inline-block", marginBottom: "1.5rem" }}>
                ← Back to Blog List
            </Link>

            {/* 
        Post Content
        - Displays the full post fetched from the API
        - Data was fetched on the SERVER using the slug parameter
      */}
            <article className="card">
                {/* Post Title */}
                <h1 style={{ marginBottom: "1rem" }}>{post.title}</h1>

                {/* Post Metadata */}
                <p style={{ color: "#718096", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                    <strong>Post ID:</strong> {post.id} | <strong>Author ID:</strong> {post.userId}
                </p>

                {/* Divider */}
                <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1rem 0" }} />

                {/* Post Body - Full Content */}
                <p style={{ lineHeight: "1.8", fontSize: "1.1rem" }}>{post.body}</p>
            </article>

            {/* 
        Dynamic Route Explanation Card
        - Educational content explaining what just happened
      */}
            <div className="card" style={{ marginTop: "1.5rem", background: "#f9fafb" }}>
                <h3>🎯 Dynamic Route in Action!</h3>
                <p style={{ marginBottom: "0.5rem" }}>
                    This page demonstrates <strong>dynamic routing</strong> in Next.js:
                </p>
                <ul style={{ paddingLeft: "1.5rem" }}>
                    <li>
                        The folder <code>[slug]</code> creates a dynamic segment
                    </li>
                    <li>
                        Current URL parameter: <code>slug = &quot;{slug}&quot;</code>
                    </li>
                    <li>
                        The parameter was used to fetch post #{post.id} from the API
                    </li>
                    <li>
                        Try changing the URL to <code>/blog/1</code>, <code>/blog/5</code>, etc.
                    </li>
                </ul>
            </div>
        </div>
    );
}
