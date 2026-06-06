# React Modular App — Vite + TypeScript + React Router v6

A production-ready scaffold with modular file structure, typed routing, context state, and CSS Modules.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Type-check without building
npm run type-check

# 4. Lint
npm run lint

# 5. Production build → ./dist
npm run build

# 6. Preview production build locally
npm run preview
```

---

## Folder Structure

```
react-modular-app/
├── index.html                  # Vite HTML entry point
├── vite.config.ts              # Vite config with path alias (@/)
├── tsconfig.json               # TypeScript config (strict)
├── tsconfig.node.json          # TypeScript config for vite.config.ts
├── package.json
├── .eslintrc.cjs
└── src/
    ├── main.tsx                # ReactDOM.createRoot + providers
    ├── App.tsx                 # Shell layout (NavBar, <main>, Footer)
    │
    ├── routes/
    │   ├── index.tsx           # All <Route> declarations
    │   └── ProtectedRoute.tsx  # Auth guard using <Outlet>
    │
    ├── pages/
    │   ├── Home.tsx
    │   ├── About.tsx
    │   ├── Notes.tsx           # Protected page
    │   └── NotFound.tsx        # 404 catch-all
    │
    ├── components/
    │   ├── NavBar.tsx
    │   ├── Footer.tsx
    │   ├── NoteCard.tsx
    │   ├── NoteList.tsx
    │   └── NoteForm.tsx
    │
    ├── context/
    │   └── NotesContext.tsx    # Notes state + Provider + useNotes hook
    │
    ├── hooks/
    │   ├── useAuth.ts          # Auth stub — swap with real auth
    │   └── useLocalStorage.ts  # localStorage-backed useState
    │
    ├── utils/
    │   └── formatDate.ts       # formatDate(), truncate()
    │
    └── styles/
        ├── global.css          # CSS custom properties + reset
        ├── App.module.css
        ├── NavBar.module.css
        ├── Footer.module.css
        ├── Home.module.css
        ├── About.module.css
        ├── Notes.module.css
        ├── NoteCard.module.css
        ├── NoteForm.module.css
        ├── NoteList.module.css
        └── NotFound.module.css
```

---

## Adding a New Page

1. **Create** `src/pages/MyPage.tsx`
2. **Register** in `src/routes/index.tsx`:
   ```tsx
   import MyPage from "../pages/MyPage";
   // inside <Routes>:
   <Route path="/my-page" element={<MyPage />} />
   ```
3. **Link** in `src/components/NavBar.tsx` (optional):
   ```tsx
   { to: "/my-page", label: "My Page" }
   ```

## Adding a Protected Page

Wrap the route inside the existing `<ProtectedRoute>` group:
```tsx
<Route element={<ProtectedRoute />}>
  <Route path="/notes"   element={<Notes />} />
  <Route path="/my-page" element={<MyPage />} />   {/* ← add here */}
</Route>
```

## Adding a Context

1. Create `src/context/MyContext.tsx` following the `NotesContext` pattern
2. Wrap `<App />` in `src/main.tsx` with your new `<MyProvider>`
3. Export and use the custom hook anywhere in the tree

## Path Alias

`@/` maps to `src/` so you can write:
```ts
import { useNotes } from "@/context/NotesContext";
```
instead of relative `../../context/NotesContext`.

---

## Auth

`src/hooks/useAuth.ts` is a stub that returns `isAuthenticated: true`.  
Replace it with your real auth implementation (JWT, Supabase, Auth0, etc.) — the `ProtectedRoute` and `NavBar` components will automatically react to changes in `isAuthenticated`.
