
import { getPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default async function HomePage() {
  const allPosts = await getPosts();

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-12">Artículos Recientes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allPosts.map(post => <PostCard key={post.slug} post={post} />)}
      </div>
    </div>
  );
}
