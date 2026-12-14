# DevBoard

DevBoard is a React and TypeScript learning project for exploring TanStack Router and TanStack Query. It provides two routing implementations in one application:

- **File-based routing**: routes are generated from files under `src/file-routes/routes`.
- **Code-based routing**: routes are declared directly in `src/code-router/index.tsx`.

The project also demonstrates typed route context, authentication guards, URL search state, loaders, nested layouts, route error states, and server-state caching with mock in-memory data.

## Features

### Routing demos

- Router selection landing page
- File-based route tree with automatic route generation
- Code-based route tree with nested routes
- Shared authentication and query-client context
- Scroll restoration, route pending states, 404 handling, and route error boundaries
- Dynamic and optional route parameters
- Catch-all documentation route
- TanStack Router and Vite development tools

### Authentication

- Demo login and admin-login actions
- Member and admin roles
- Protected Books and Issues routes
- Admin-only access to the new-issue route
- Redirect back to the originally requested URL after login

Authentication is client-side demo state from `AuthProvider`; it does not use a backend or persist across page reloads.

### Issues

- Search issues by title
- Filter by all, open, or closed status
- URL-driven newest or oldest sorting
- Paginate 10 issues per page
- View issue details
- Create an issue through an admin-only form
- Simulated loading delays and not-found handling

Issue data is stored in `src/data/issues.ts`.

### Books

- Browse a mock book collection
- View individual book details
- Filter the collection to books marked as mine
- Authentication guard for the Books route

Book data is stored in `src/data/books.ts`.

### Other routes

- Home and about pages
- Contact page
- Settings profile page
- Catch-all docs page
- Shared header and footer layout

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [TanStack Router](https://tanstack.com/router/latest)
- [TanStack Query](https://tanstack.com/query/latest)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)
- [pnpm](https://pnpm.io/)

## Prerequisites

- Node.js version supported by Vite 8
- pnpm

To enable pnpm with Corepack:

```bash
corepack enable
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sjshank/devboard-tanstack-router-learning.git
cd devboard-tanstack-router-learning
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the development server:

```bash
pnpm dev
```

4. Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

At `/`, choose either **File Based Routing** or **Code Based Routing**.

## Available Routes

| Area | URL |
| --- | --- |
| Router selection | `/` |
| File-based application | `/file-router` |
| Code-based application | `/code-router` |
| Issues | `/file-router/issues` |
| New issue | `/file-router/issues/new` |
| Books | `/file-router/books` |
| Settings | `/file-router/settings/profile` |
| About | `/file-router/about` |
| Contact | `/file-router/contact` |
| Login | `/file-router/login` |
| Docs catch-all | `/file-router/docs/<path>` |

The Issues, Books, and New Issue routes require the demo authentication state. Use **Admin Login** to access the admin-only New Issue page.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Type-check the project and create a production build |
| `pnpm lint` | Run ESLint |
| `pnpm preview` | Preview the production build locally |

Example:

```bash
pnpm lint
pnpm build
```

## Project Structure

```text
src/
├── App.tsx                    # File-based router provider
├── CodeRouterApp.tsx          # Code-based router provider
├── RouterSelection.tsx        # Routing demo selection screen
├── auth/                      # Demo authentication context
├── code-router/               # Code-based route definitions
├── components/layout/         # Shared application layout components
├── config/                    # Router and TanStack Query configuration
├── data/                      # Mock issue and book data
├── file-routes/routes/        # File-based route tree
├── hooks/                     # TanStack Query options
├── routeTree.gen.ts           # Generated file-based route tree
└── index.css                  # Tailwind CSS entry and global styles
```

## Development Notes

- The TanStack Router plugin uses `src/file-routes/routes` as the routes directory.
- Generated file-based route changes are written to `src/routeTree.gen.ts`.
- The Query Client is shared across both routing implementations.
- Demo data and authentication are in-memory; no database or API server is configured.
