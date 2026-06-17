import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Post } from '@/types'

export const metadata = {
  title: 'All Posts — My Blog',
  description: 'Browse all blog posts.',
}

export default async function PostsPage() {
  const posts: Post[] = await getAllPosts()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">All Posts</h1>
        <p className="mt-3 text-gray-500">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} to explore.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-4xl mb-4">📝</p>
          <p>No posts found.</p>
        </div>
      )}
    </div>
  )
}