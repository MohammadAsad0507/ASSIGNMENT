import React from 'react'
import { useSelector } from 'react-redux'
import PostCard from '../components/PostCard'

export default function BookmarksPage() {
  const { items, bookmarks } = useSelector((s) => s.posts)

  const bookmarkedPosts = items.filter((p) => bookmarks.includes(p.id))

  return (
    <div>
      <h1 className="text-lg font-semibold text-gray-800 mb-4">
        Saved Posts
      </h1>

      {bookmarkedPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-3xl mb-3">☆</p>
          <p className="text-sm text-gray-400">No saved posts yet.</p>
          <p className="text-xs text-gray-400 mt-1">
            Tap the star on any post to save it.
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-400 mb-3">
            {bookmarkedPosts.length} saved post{bookmarkedPosts.length !== 1 ? 's' : ''}
          </p>
          <div className="flex flex-col gap-3">
            {bookmarkedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
