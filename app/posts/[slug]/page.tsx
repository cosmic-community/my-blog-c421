// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts, getMetafieldValue } from '@/lib/cosmic'
import type { Post } from '@/types'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found — My Blog' }
  }

  return {
    title: `${post.title} — My Blog`,
    description: getMetafieldValue(post.metadata?.content).slice(0, 160),
    other: {
      'cosmic-context': JSON.stringify({ object_id: post.id, object_type: 'posts' }),
    },
  }
}

function renderTags(tags: unknown): string[] {
  const value = getMetafieldValue(tags)
  if (!value) return []
  return value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post: Post | null = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category
  const tags = renderTags(post.metadata?.tags)
  const content = getMetafieldValue(post.metadata?.content)

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/posts" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back to posts
      </Link>

      <header className="mt-6">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-wide text-brand-600 hover:text-brand-700 mb-3"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
          {post.title}
        </h1>

        {author && (
          <Link href={`/authors/${author.slug}`} className="mt-6 flex items-center gap-3 group">
            {author.metadata?.avatar ? (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={author.title}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-xl">
                👤
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </p>
              <p className="text-xs text-gray-400">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </Link>
        )}
      </header>

      {featuredImage && (
        <div className="mt-8 rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full object-cover"
          />
        </div>
      )}

      {content && (
        <div
          className="prose prose-lg max-w-none mt-10 prose-headings:font-bold prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {tags.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}