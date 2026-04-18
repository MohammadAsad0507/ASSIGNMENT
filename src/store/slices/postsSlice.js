import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const PAGE_SIZE = 10

// Fetch posts from JSONPlaceholder
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (page, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${PAGE_SIZE}`
      )
      if (!res.ok) throw new Error('Network response was not ok')
      const data = await res.json()
      const total = parseInt(res.headers.get('x-total-count') || '100', 10)
      return { data, total, page }
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],          // all loaded posts
    currentPage: 1,
    totalCount: 0,
    loading: false,
    error: null,
    searchQuery: '',
    bookmarks: [],      // bookmarked post ids (persisted)
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    toggleBookmark(state, action) {
      const id = action.payload
      if (state.bookmarks.includes(id)) {
        state.bookmarks = state.bookmarks.filter((b) => b !== id)
      } else {
        state.bookmarks.push(id)
      }
    },
    resetPosts(state) {
      state.items = []
      state.currentPage = 1
      state.totalCount = 0
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        const { data, total, page } = action.payload
        if (page === 1) {
          state.items = data
        } else {
          // Avoid duplicates on re-fetch
          const existingIds = new Set(state.items.map((p) => p.id))
          const newItems = data.filter((p) => !existingIds.has(p.id))
          state.items = [...state.items, ...newItems]
        }
        state.totalCount = total
        state.currentPage = page
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export const { setSearchQuery, toggleBookmark, resetPosts } = postsSlice.actions
export default postsSlice.reducer
