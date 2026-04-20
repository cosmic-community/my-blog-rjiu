// app/categories/[slug]/page.tsx
import { getCategory, getPostsByCategory, getCategories } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <span className="inline-block px-3 py-1 bg-indigo-100 text-accent text-xs font-semibold rounded-full mb-4">
          Category
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {category.title}
        </h1>
        {category.metadata?.description && (
          <p className="text-lg text-gray-600 max-w-2xl">
            {category.metadata.description}
          </p>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No posts in this category yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((category) => ({
    slug: category.slug,
  }))
}