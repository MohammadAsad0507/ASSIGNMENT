import React, { useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../store/slices/postsSlice'
import PostCard from '../components/PostCard'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const dispatch = useDispatch()
  const { items, loading } = useSelector((s) => s.posts)

  // Search is done client-side across already-loaded posts
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
    )
  }, [query, items])

  // If user has no posts loaded yet, trigger a full load first
  const needsLoad = items.length === 0

  function handleLoad() {
    dispatch(fetchPosts(1))
  }

  return (
    <div>
      <h1 className="text-lg font-semibold text-gray-800 mb-4">Search Posts</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title or content..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 mb-4"
      />

      {needsLoad && !loading && (
        <div className="text-center py-8">
          <p className="text-sm text-gray-500 mb-3">No posts loaded yet.</p>
          <button
            onClick={handleLoad}
            className="text-sm text-blue-600 border border-blue-300 px-4 py-2 rounded-lg hover:bg-blue-50"
          >
            Load posts first
          </button>
        </div>
      )}

      {loading && (
        <p className="text-center text-sm text-gray-400 py-6">Loading...</p>
      )}

      {!loading && query && results.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-6">
          No results for "{query}"
        </p>
      )}

      {!query && !needsLoad && (
        <p className="text-sm text-gray-400 text-center py-6">
          Type something to search across {items.length} loaded posts
        </p>
      )}

      <div className="flex flex-col gap-3">
        {results.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {results.length > 0 && (
        <p className="text-xs text-gray-400 text-center mt-4">
          {results.length} result{results.length !== 1 ? 's' : ''} found
        </p>
      )}
    </div>
  )
}
