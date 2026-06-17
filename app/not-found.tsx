import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <p className="text-6xl mb-6">🔍</p>
      <h1 className="text-3xl font-extrabold text-gray-900">Page not found</h1>
      <p className="mt-3 text-gray-500">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center px-6 py-3 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}