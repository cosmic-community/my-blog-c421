import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryCard from '@/components/CategoryCard'
import type { Post, Category } from '@/types'

export default async function HomePage() {
  const posts: Post[] = await getAllPosts()
  const categories: Category[] = await getAllCategories()

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Stories, ideas & creativity
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-brand-100">
            Welcome to My Blog — a curated collection of posts from talented authors across every category.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/posts"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white text-brand-700 font-semibold hover:bg-brand-50 transition-colors"
            >
              Browse Posts
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center px-6 py-3 rounded-full border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured post */}
        {featuredPost && (
          <section className="mb-16">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-600 mb-6">
              Featured
            </h2>
            <Link
              href={`/posts/${featuredPost.slug}`}
              className="group grid md:grid-cols-2 gap-8 items-center bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] md:aspect-auto md:h-full overflow-hidden bg-gray-100">
                {featuredPost.metadata?.featured_image ? (
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl text-gray-300">
                    📝
                  </div>
                )}
              </div>
              <div className="p-8">
                {featuredPost.metadata?.category && (
                  <span className="inline-block text-xs font-semibold uppercase tracking-wide text-brand-600 mb-3">
                    {featuredPost.metadata.category.metadata?.name || featuredPost.metadata.category.title}
                  </span>
                )}
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {featuredPost.title}
                </h3>
                {featuredPost.metadata?.author && (
                  <p className="mt-4 text-sm text-gray-500">
                    By {featuredPost.metadata.author.metadata?.name || featuredPost.metadata.author.title}
                  </p>
                )}
              </div>
            </Link>
          </section>
        )}

        {/* Latest posts */}
        {otherPosts.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
              <Link href="/posts" className="text-sm font-medium text-brand-600 hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherPosts.slice(0, 6).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-4xl mb-4">📝</p>
            <p>No posts yet. Check back soon!</p>
          </div>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Categories</h2>
              <Link href="/categories" className="text-sm font-medium text-brand-600 hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(0, 6).map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}