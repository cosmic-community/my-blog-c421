import Link from 'next/link'
import type { Author } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = author.metadata?.avatar

  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group block bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-lg hover:border-brand-300 transition-all duration-300"
    >
      {avatar ? (
        <img
          src={`${avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
          alt={name}
          width={80}
          height={80}
          className="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-2 ring-gray-100"
        />
      ) : (
        <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center text-3xl mx-auto mb-4">
          👤
        </div>
      )}
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
        {name}
      </h3>
      {bio && <p className="mt-2 text-sm text-gray-500 line-clamp-2">{bio}</p>}
    </Link>
  )
}