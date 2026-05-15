"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getPosts } from "@/lib/api";
import { Post } from "@/types/post";
import PostCard from "@/components/PostCard";

export default function UserPostsPage() {
  const params = useParams();
  const userId = params.id as string;

  const [posts, setPosts] = useState<Post[]>([]);
  const [apiIsLoading, setApiIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      setApiIsLoading(true);

      try {
        const data = await getPosts(userId);
        setPosts(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setApiIsLoading(false);
      }
    }

    fetchPosts();
  }, [userId]);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">User Posts</h1>

      {apiIsLoading && <p>Loading posts...</p>}
      {error && <p>{error}</p>}

      {!apiIsLoading && !error && (
        <div className="grid gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}