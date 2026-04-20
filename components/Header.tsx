import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <span className="font-bold text-xl text-gray-900">My Blog</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/posts" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
              Posts
            </Link>
            <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
              Categories
            </Link>
            <Link href="/authors" className="text-sm font-medium text-gray-700 hover:text-accent transition-colors">
              Authors
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}