import Link from 'next/link'
import { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="h-full flex flex-col">
        {post.metadata?.featured_image && (
          <div className="aspect-[16/10] overflow-hidden rounded-xl bg-gray-100 mb-4">
            <img
              src={`${post.metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="flex-1">
          {post.metadata?.category && (
            <span className="inline-block px-2 py-1 bg-indigo-100 text-accent text-xs font-semibold rounded-full mb-3">
              {post.metadata.category.title}
            </span>
          )}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors line-clamp-2">
            {post.title}
          </h3>
          {post.metadata?.excerpt && (
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
              {post.metadata.excerpt}
            </p>
          )}
          {post.metadata?.author && (
            <div className="flex items-center gap-2 mt-auto pt-2">
              {post.metadata.author.metadata?.avatar && (
                <img
                  src={`${post.metadata.author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={post.metadata.author.title}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover"
                />
              )}
              <span className="text-sm text-gray-700 font-medium">
                {post.metadata.author.title}
              </span>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}