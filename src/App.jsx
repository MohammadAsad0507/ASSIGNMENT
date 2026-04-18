import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import PostsPage from './pages/PostsPage'
import SearchPage from './pages/SearchPage'
import DetailPage from './pages/DetailPage'
import BookmarksPage from './pages/BookmarksPage'

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 text-sm font-medium rounded transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 hover:bg-gray-100'
    }`

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <span className="font-semibold text-gray-800 text-base">Posts App</span>
      <div className="flex gap-1">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/search" className={linkClass}>Search</NavLink>
        <NavLink to="/bookmarks" className={linkClass}>Saved</NavLink>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/post/:id" element={<DetailPage />} />
        </Routes>
      </main>
    </div>
  )
}
