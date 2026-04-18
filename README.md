# Posts App — React Native Fresher Assignment

A simple, production-ready web app built with **React + Vite + JavaScript + Tailwind CSS**.

## App Functionality

| Screen | What it does |
|--------|-------------|
| **Home** | Lists posts from JSONPlaceholder API with pagination ("Load more") |
| **Search** | Searches loaded posts by title or body (client-side, instant) |
| **Saved** | Shows bookmarked posts (persisted across sessions) |
| **Detail** | Full post view with comments, bookmark toggle |

## How to Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Key Technical Decisions

### State Management — Redux Toolkit
Redux manages all posts, pagination state, search query, and bookmarks centrally. Using Redux Toolkit's `createSlice` + `createAsyncThunk` keeps the async logic clean.

### Persistence — localStorage
On every store change, the full state is serialized to `localStorage`. On app startup, this state is rehydrated as `preloadedState`. This means bookmarks and loaded posts survive a page refresh.

### Pagination
"Load more" button appends the next page of 10 posts to the existing list. Duplicate prevention is done via a `Set` of existing IDs before merging.

### Search
Client-side filtering using `useMemo` — runs instantly with zero network calls once posts are loaded. Avoids API rate-limiting and gives immediate feedback.

### API — JSONPlaceholder
Uses `/posts?_page=X&_limit=10` for paginated posts and `/comments?postId=X` for detail view. The `x-total-count` header is used to know when all posts are loaded.

### No Third-Party UI Libraries
All UI is built with Tailwind utility classes + core React. No component libraries.

## Improvements With More Time

- **Infinite scroll** — use `IntersectionObserver` instead of "Load more" button
- **Debounced search input** — add ~300ms debounce to avoid re-renders on every keystroke
- **Optimistic UI** — show skeleton loaders instead of plain "Loading..."
- **Error retry logic** — exponential backoff on failed API calls
- **Unit tests** — Jest + React Testing Library for slices and components
- **React Query** — replace manual fetch logic with React Query for caching, stale-while-revalidate
