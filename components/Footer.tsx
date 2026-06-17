import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
            <span className="text-xl">📝</span>
            <span>My Blog</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="/posts" className="hover:text-brand-600 transition-colors">Posts</Link>
            <Link href="/categories" className="hover:text-brand-600 transition-colors">Categories</Link>
            <Link href="/authors" className="hover:text-brand-600 transition-colors">Authors</Link>
          </nav>
        </div>
        <p className="mt-6 text-center sm:text-left text-xs text-gray-400">
          © {year} My Blog. Powered by Cosmic.
        </p>
      </div>
    </footer>
  )
}