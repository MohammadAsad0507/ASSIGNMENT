import { configureStore } from '@reduxjs/toolkit'
import postsReducer from './slices/postsSlice'

// Load persisted state from localStorage
function loadState() {
  try {
    const serialized = localStorage.getItem('postsAppState')
    return serialized ? JSON.parse(serialized) : undefined
  } catch {
    return undefined
  }
}

// Save state to localStorage on every change
function saveState(state) {
  try {
    localStorage.setItem('postsAppState', JSON.stringify(state))
  } catch {
    // ignore write errors
  }
}

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
  preloadedState: loadState(),
})

// Subscribe to store changes and persist
store.subscribe(() => {
  saveState(store.getState())
})
