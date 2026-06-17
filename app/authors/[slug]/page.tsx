// app/authors/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Author, Post } from '@/types'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return { title: 'Author Not Found — My Blog' }
  }

  const name = getMetafieldValue(author.metadata?.name) || author.title
  return {
    title: `${name} — My Blog`,
    description: getMetafieldValue(author.metadata?.bio),
    other: {
      'cosmic-context': JSON.stringify({ object_id: author.id, object_type: 'authors' }),
    },
  }
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author: Author | null = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts: Post[] = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const email = getMetafieldValue(author.metadata?.email)
  const avatar = author.metadata?.avatar

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/authors" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back to authors
      </Link>

      <div className="mt-6 mb-12 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        {avatar ? (
          <img
            src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
            alt={name}
            width={120}
            height={120}
            className="w-28 h-28 rounded-full object-cover ring-4 ring-gray-100"
          />
        ) : (
          <div className="w-28 h-28 rounded-full bg-brand-100 flex items-center justify-center text-4xl">
            👤
          </div>
        )}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">{name}</h1>
          {bio && <p className="mt-3 text-gray-500 max-w-2xl">{bio}</p>}
          {email && (
            <a
              href={`mailto:${email}`}
              className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              {email}
            </a>
          )}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Posts by {name}
        <span className="ml-2 text-base font-normal text-gray-400">({posts.length})</span>
      </h2>

      {posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-500">
          <p className="text-4xl mb-4">📝</p>
          <p>No posts by this author yet.</p>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}