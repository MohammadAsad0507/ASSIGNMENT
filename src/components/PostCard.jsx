import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleBookmark } from '../store/slices/postsSlice'

export default function PostCard({ post }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const bookmarks = useSelector((s) => s.posts.bookmarks)
  const isBookmarked = bookmarks.includes(post.id)

  function handleBookmark(e) {
    e.stopPropagation()
    dispatch(toggleBookmark(post.id))
  }

  return (
    <div
      onClick={() => navigate(`/post/${post.id}`)}
      className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-400 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-400 mb-1">Post #{post.id}</p>
          <h3 className="text-sm font-semibold text-gray-800 capitalize leading-snug line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{post.body}</p>
        </div>
        <button
          onClick={handleBookmark}
          className={`text-lg flex-shrink-0 mt-0.5 ${isBookmarked ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          ★
        </button>
      </div>
    </div>
  )
}
