import { getCategories } from '@/lib/cosmic'
import Link from 'next/link'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Categories</h1>
        <p className="text-lg text-gray-600">Explore posts by topic</p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No categories available yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group bg-white p-8 rounded-2xl border border-gray-200 hover:border-accent hover:shadow-xl transition-all"
            >
              <h2 className="text-2xl font-bold text-gray-900 group-hover:text-accent transition-colors mb-3">
                {category.title}
              </h2>
              {category.metadata?.description && (
                <p className="text-gray-600">{category.metadata.description}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}