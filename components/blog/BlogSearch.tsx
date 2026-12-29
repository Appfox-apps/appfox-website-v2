"use client";

import { useState } from "react";
import Link from "next/link";
import i from "@/components/storefront/inner.module.css";

export type BlogSearchPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  formattedDate: string;
  readingMinutes: number;
};

function normalizeSearchText(value: string) {
  return value.trim().toLocaleLowerCase("en");
}

export function BlogSearch({ posts }: { posts: BlogSearchPost[] }) {
  const [search, setSearch] = useState("");
  const query = normalizeSearchText(search);
  const terms = query.split(/\s+/).filter(Boolean);
  const filteredPosts = terms.length
    ? posts.filter((post) => {
        const searchableText = normalizeSearchText(
          [post.title, post.excerpt, post.category, post.formattedDate, post.date].join(" "),
        );
        return terms.every((term) => searchableText.includes(term));
      })
    : posts;

  const resultLabel = query
    ? `${filteredPosts.length} ${filteredPosts.length === 1 ? "result" : "results"} for “${search.trim()}”`
    : `${posts.length} articles`;

  return (
    <div>
      <div className={i.search}>
        <div>
          <label htmlFor="blog-search" className="sr-only">Search blog articles</label>
          <input
            id="blog-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search articles, topics, or dates"
            autoComplete="off"
          />
        </div>
        <p role="status" aria-live="polite" className={i.meta}>{resultLabel}</p>
        {search ? (
          <button type="button" onClick={() => setSearch("")}>Clear search</button>
        ) : null}
      </div>

      {filteredPosts.length > 0 ? (
        <ul className={i.posts}>
          {filteredPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className={i.meta}>{post.category} · {post.readingMinutes} min read</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span className={i.meta}>Published {post.formattedDate}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className={i.empty}>
          <h2>No articles found</h2>
          <p>Try a broader topic, product name, or publication date.</p>
          <button type="button" onClick={() => setSearch("")}>Clear search</button>
        </div>
      )}
    </div>
  );
}
