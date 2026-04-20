// app/posts/[slug]/page.tsx
import { getPost, getPosts } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const tags = post.metadata?.tags ? post.metadata.tags.split(',').map(t => t.trim()).filter(Boolean) : []

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Category */}
      {post.metadata?.category && (
        <Link
          href={`/categories/${post.metadata.category.slug}`}
          className="inline-block px-3 py-1 bg-indigo-100 text-accent text-xs font-semibold rounded-full mb-6 hover:bg-indigo-200 transition-colors"
        >
          {post.metadata.category.title}
        </Link>
      )}

      {/* Title */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        {post.title}
      </h1>

      {/* Excerpt */}
      {post.metadata?.excerpt && (
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          {post.metadata.excerpt}
        </p>
      )}

      {/* Author */}
      {post.metadata?.author && (
        <Link
          href={`/authors/${post.metadata.author.slug}`}
          className="flex items-center gap-3 mb-10 group"
        >
          {post.metadata.author.metadata?.avatar && (
            <img
              src={`${post.metadata.author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
              alt={post.metadata.author.title}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover"
            />
          )}
          <div>
            <p className="font-semibold text-gray-900 group-hover:text-accent transition-colors">
              {post.metadata.author.title}
            </p>
            <p className="text-sm text-gray-500">
              {new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </Link>
      )}

      {/* Featured Image */}
      {post.metadata?.featured_image && (
        <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 mb-10">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      {post.metadata?.content && (
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-accent prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: post.metadata.content }}
        />
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}