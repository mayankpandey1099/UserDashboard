# 📊 User Dashboard Application

A professional React + TypeScript dashboard application built with modern frontend architecture.  
The application displays a **comments dashboard** with custom pagination, searching, sorting, and persistent UI state, along with a **read-only user profile page**.

This project focuses on clean architecture, custom logic implementation, and real-world dashboard UX, without relying on table or pagination libraries.

## 📸 Application Overview

### Screens Included

#### Comments Dashboard

- Paginated comments grid
- Search and sorting controls
- Persistent filters on refresh

#### Profile Page

- User details (read-only)
- User avatar using initials
- Back navigation to dashboard

## 🚀 Features

### 🧾 Comments Dashboard

- Fetches 500 comments from a dummy API
- Custom pagination logic (no external libraries)
- Page size options: **10 / 50 / 100**
- Case-insensitive partial search on:
  - Name
  - Email
- Sorting with toggle cycle: _No sort → Ascending → Descending → No sort_
- Sorting allowed on:
  - Post ID
  - Name
  - Email
- Only one active sort column at a time
- Persistent UI state on refresh:
  - Search text
  - Sort column & order
  - Page number
  - Page size
- Clean, responsive table UI

### 👤 Profile Page

- Fetches user data from dummy API
- Uses first user record
- Read-only profile (no editing)
- User avatar generated from initials
- Styled profile card matching dashboard UI
- Back navigation to dashboard

## 🧱 Tech Stack

- React 18
- TypeScript
- Redux Toolkit
- React Router v6
- Axios
- Tailwind CSS
- Vite
- Lucide React Icons

## 🔗 APIs Used

- **Users API**: [https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)
- **Comments API**: [https://jsonplaceholder.typicode.com/comments](https://jsonplaceholder.typicode.com/comments)

## 🛠️ Installation & Setup

1. **Clone the Repository**

   ```bash
   git clone <repository-url>
   cd UserDashboard
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Start the Development Server**

   ```bash
   npm run dev
   ```

4. **Open in Browser**  
   [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure (Explained)

```
src/
├── app/
│   ├── App.tsx            # Root application component
│   ├── routes.tsx         # Centralized routing configuration
│   ├── store.ts           # Redux store setup
│   └── hooks.ts           # Typed Redux hooks
│
├── layouts/
│   └── MainLayout.tsx     # Common layout (header + footer)
│
├── pages/
│   ├── DashboardPage.tsx  # Comments dashboard UI & logic
│   └── ProfilePage.tsx    # User profile page
│
├── features/
│   ├── comments/
│   │   └── commentsSlice.ts  # Redux slice for comments & UI state
│   └── profile/
│       └── profileSlice.ts   # Redux slice for profile data
│
├── services/
│   ├── axiosInstance.ts   # Centralized Axios configuration
│   ├── apiEndpoints.ts    # API endpoint constants
│   ├── users.service.ts   # Users API service
│   └── comments.service.ts # Comments API service
│
├── index.css              # Global styles & Tailwind imports
└── main.tsx               # Application entry point
```

## 🧠 Architecture & Design Decisions

### Why Redux Toolkit?

- Dashboard has multiple interdependent states: pagination, sorting, searching, persistence
- Redux provides a single source of truth
- Simplifies state persistence across refresh

### Why Custom Pagination & Sorting?

- Assignment explicitly required no table libraries
- Demonstrates understanding of data slicing, state-driven UI, and sorting algorithms

### Why Persist Only UI State?

- **Persisted**: Page, page size, search text, sort key, sort order
- **Not persisted**: API data, loading states
- Avoids stale data issues and keeps APIs as the source of truth

## 💾 State Persistence

- UI state is persisted using localStorage
- Automatically restored on refresh

## 🎨 UI & UX Considerations

- Responsive layout
- Visual feedback for sorting (icons)
- Disabled states for pagination buttons
- Empty state handling
- Consistent theme across pages
- Header with company branding and user info


## 🧪 Edge Cases Handled

- ✅ Empty search results
- ✅ Pagination reset on filter change
- ✅ Sorting toggle cycle
- ✅ Single active sort column
- ✅ Refresh-safe UI state
- ✅ Read-only profile

## 📦 Scripts Available

- `npm run dev` # Start development server
- `npm run build` # Build for production
- `npm run preview` # Preview production build

## 👨‍💻 Author

**Mayank Pandey**  
Frontend Developer
