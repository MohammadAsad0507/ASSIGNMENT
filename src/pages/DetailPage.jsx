import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleBookmark } from '../store/slices/postsSlice'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const postId = parseInt(id, 10)
  const bookmarks = useSelector((s) => s.posts.bookmarks)
  const isBookmarked = bookmarks.includes(postId)

  // Try to find in Redux store first (already loaded)
  const cachedPost = useSelector((s) =>
    s.posts.items.find((p) => p.id === postId)
  )

  const [post, setPost] = useState(cachedPost || null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(!cachedPost)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const [postRes, commentsRes] = await Promise.all([
          cachedPost
            ? Promise.resolve(cachedPost)
            : fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`).then(
                (r) => r.json()
              ),
          fetch(
            `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
          ).then((r) => r.json()),
        ])
        setPost(postRes)
        setComments(commentsRes)
      } catch {
        setError('Failed to load post details.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [postId])

  if (loading) {
    return (
      <div className="text-center text-sm text-gray-400 py-12">Loading...</div>
    )
  }

  if (error || !post) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-red-500 mb-3">{error || 'Post not found'}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-blue-600 hover:underline"
        >
          Go back
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-1"
      >
        ← Back
      </button>

      {/* Post */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-xs text-gray-400">Post #{post.id}</span>
          <button
            onClick={() => dispatch(toggleBookmark(post.id))}
            className={`text-xl ${
              isBookmarked ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            ★
          </button>
        </div>
        <h2 className="text-base font-semibold text-gray-800 capitalize mb-3">
          {post.title}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">{post.body}</p>
      </div>

      {/* Comments */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Comments ({comments.length})
      </h3>
      <div className="flex flex-col gap-3">
        {comments.map((c) => (
          <div
            key={c.id}
            className="bg-white border border-gray-100 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-700">{c.name}</span>
              <span className="text-xs text-gray-400">{c.email}</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
