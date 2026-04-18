import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../store/slices/postsSlice'
import PostCard from '../components/PostCard'

const PAGE_SIZE = 10

export default function PostsPage() {
  const dispatch = useDispatch()
  const { items, currentPage, totalCount, loading, error } = useSelector(
    (s) => s.posts
  )

  const totalPages = Math.ceil(totalCount / PAGE_SIZE)
  const hasMore = currentPage < totalPages

  // On mount: if no items loaded yet, fetch page 1
  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchPosts(1))
    }
  }, [])

  function loadMore() {
    if (!loading && hasMore) {
      dispatch(fetchPosts(currentPage + 1))
    }
  }

  function refresh() {
    dispatch(fetchPosts(1))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-gray-800">All Posts</h1>
        <button
          onClick={refresh}
          className="text-xs text-blue-600 hover:underline"
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded p-3 mb-4">
          {error} —{' '}
          <button className="underline" onClick={refresh}>
            Try again
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {items.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {loading && (
        <div className="text-center text-sm text-gray-400 py-6">Loading...</div>
      )}

      {!loading && hasMore && (
        <button
          onClick={loadMore}
          className="w-full mt-4 py-2 text-sm text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Load more
        </button>
      )}

      {!loading && !hasMore && items.length > 0 && (
        <p className="text-center text-xs text-gray-400 mt-6">
          All {totalCount} posts loaded
        </p>
      )}
    </div>
  )
}
