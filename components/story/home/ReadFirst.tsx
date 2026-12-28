import Link from "next/link";
import { posts } from "@/data/posts";

/** A quiet list of posts for people who would rather read first. */
export function ReadFirst() {
  return (
    <div className="read">
      <h3>Rather read first?</h3>
      <ul>
        {posts.slice(0, 4).map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
        <li>
          <Link href="/blog">All posts</Link>
        </li>
        <li>
          <Link href="/vs">How Appfox compares</Link>
        </li>
      </ul>
    </div>
  );
}
