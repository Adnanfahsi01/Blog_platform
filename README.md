# Blog Platform Plus

Blog Platform Plus is a React learning project that demonstrates a complete blog flow with authentication, role-based access, post management, favorites, and profile features.

## Tech Stack

- React 18
- Redux Toolkit + React Redux
- React Router v6
- Bootstrap 5 + Bootstrap Icons
- Create React App (`react-scripts`)

## Features

- Authentication flow (login/register)
- Role-based route protection (`ProtectedRoute`)
- Writers can add posts
- Users can edit their own/allowed posts
- Post listing and post details pages
- Favorite posts page
- User profile page
- Writer profile page
- Local state restore for auth, posts, and UI on app load

## Routes

- `/` — Home
- `/login` — Login
- `/register` — Register
- `/posts` — All posts
- `/posts/:id` — Post details
- `/writer/:id` — Writer profile
- `/add` — Add post (writer only)
- `/edit/:id` — Edit post (protected)
- `/favorites` — Favorites (protected)
- `/profile` — Profile (protected)

## Project Structure

```text
src/
  components/
    CommentList.jsx
    LikeButton.jsx
    Navbar.jsx
    PostCard.jsx
    ProtectedRoute.jsx
    SearchBar.jsx
  data/
    initialPosts.js
  pages/
    AddPost.jsx
    EditPost.jsx
    Favorites.jsx
    Home.jsx
    Login.jsx
    PostDetails.jsx
    Posts.jsx
    Profile.jsx
    Register.jsx
    Writer.jsx
  store/
    authSlice.js
    postsSlice.js
    store.js
    uiSlice.js
  App.jsx
  index.js
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm start
```

Then open: `http://localhost:3000`

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm test
```

## Available Scripts

From `package.json`:

- `npm start` — starts the development server
- `npm run build` — creates a production build
- `npm test` — runs tests
- `npm run eject` — ejects CRA config (irreversible)

## Notes

- App restores persisted auth/posts/UI state on startup via Redux slices.
- Protected pages require authentication, and `/add` requires the `writer` role.
