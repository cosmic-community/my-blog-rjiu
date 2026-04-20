// app/authors/[slug]/page.tsx
import { getAuthor, getPostsByAuthor, getAuthors } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Author Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        {author.metadata?.avatar && (
          <img
            src={`${author.metadata.avatar.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
            alt={author.title}
            width={160}
            height={160}
            className="w-40 h-40 rounded-full object-cover mx-auto mb-6"
          />
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {author.title}
        </h1>
        {author.metadata?.bio && (
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            {author.metadata.bio}
          </p>
        )}
        <div className="flex items-center justify-center gap-4">
          {author.metadata?.twitter && (
            <a
              href={`https://twitter.com/${author.metadata.twitter.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-accent transition-colors"
            >
              Twitter
            </a>
          )}
          {author.metadata?.website && (
            <a
              href={author.metadata.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-accent transition-colors"
            >
              Website
            </a>
          )}
        </div>
      </div>

      {/* Posts by Author */}
      {posts.length > 0 && (
        <div className="border-t border-gray-200 pt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Posts by {author.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const authors = await getAuthors()
  return authors.map((author) => ({
    slug: author.slug,
  }))
}