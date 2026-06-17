// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getPostsByCategory, getAllCategories, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Category, Post } from '@/types'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Category Not Found — My Blog' }
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title
  return {
    title: `${name} — My Blog`,
    description: getMetafieldValue(category.metadata?.description),
    other: {
      'cosmic-context': JSON.stringify({ object_id: category.id, object_type: 'categories' }),
    },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category: Category | null = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts: Post[] = await getPostsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/categories" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back to categories
      </Link>

      <div className="mt-6 mb-10">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🏷️</span>
          <h1 className="text-4xl font-extrabold text-gray-900">{name}</h1>
        </div>
        {description && <p className="mt-3 text-gray-500 max-w-2xl">{description}</p>}
        <p className="mt-2 text-sm text-gray-400">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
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
          <p>No posts in this category yet.</p>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((category) => ({ slug: category.slug }))
}