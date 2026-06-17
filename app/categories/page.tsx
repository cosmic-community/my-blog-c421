import { getAllCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'
import type { Category } from '@/types'

export const metadata = {
  title: 'Categories — My Blog',
  description: 'Browse posts by category.',
}

export default async function CategoriesPage() {
  const categories: Category[] = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Categories</h1>
        <p className="mt-3 text-gray-500">Explore posts organized by topic.</p>
      </div>

      {categories.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-4xl mb-4">🏷️</p>
          <p>No categories found.</p>
        </div>
      )}
    </div>
  )
}