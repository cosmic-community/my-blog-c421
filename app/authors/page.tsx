import { getAllAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'
import type { Author } from '@/types'

export const metadata = {
  title: 'Authors — My Blog',
  description: 'Meet the writers behind My Blog.',
}

export default async function AuthorsPage() {
  const authors: Author[] = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Authors</h1>
        <p className="mt-3 text-gray-500">Meet the talented writers behind My Blog.</p>
      </div>

      {authors.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-4xl mb-4">👤</p>
          <p>No authors found.</p>
        </div>
      )}
    </div>
  )
}