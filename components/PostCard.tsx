import { Post } from "@/types/post";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="border rounded-xl p-4 shadow-sm">
      <h2 className="font-semibold mb-2">{post.title}</h2>
      <p className="text-gray-600">{post.body}</p>
    </div>
  );
}