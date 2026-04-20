import { getAuthors } from '@/lib/cosmic'
import Link from 'next/link'

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Authors</h1>
        <p className="text-lg text-gray-600">Meet the talented writers behind our stories</p>
      </div>

      {authors.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No authors available yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group bg-white p-8 rounded-2xl border border-gray-200 hover:border-accent hover:shadow-xl transition-all text-center"
            >
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                  alt={author.title}
                  width={120}
                  height={120}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 group-hover:scale-105 transition-transform"
                />
              )}
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-accent transition-colors mb-2">
                {author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="text-gray-600 text-sm line-clamp-3">
                  {author.metadata.bio}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}