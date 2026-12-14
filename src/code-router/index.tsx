import {HeadContent, Link, createRoute, createRouter, Outlet, createRootRouteWithContext} from "@tanstack/react-router";
import type {RouterContext} from "../config/router-config";
import {queryClient} from "../config/query-client";

// what is rootRoute? It's the root route for the code router, providing the main layout and navigation for all nested routes.
// createRootRouteWithContext is a function from @tanstack/react-router that creates the root route with the specified context type.
// does it act as layout? Yes, it provides the main layout and navigation for all nested routes under the code router.
export const rootRoute = createRootRouteWithContext<RouterContext>()({
  beforeLoad: () => {},
  component: () => (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <HeadContent />
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3" aria-label="Code router navigation">
          <Link to="/" activeOptions={{exact: true}} activeProps={{className: "bg-slate-200 text-slate-950"}} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950">
            Home
          </Link>
          <Link to="/books" activeOptions={{exact: true}} activeProps={{className: "bg-slate-200 text-slate-950"}} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950">
            Books
          </Link>
          <Link to="/books/new" activeOptions={{exact: true}} activeProps={{className: "bg-slate-200 text-slate-950"}} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950">
            New book
          </Link>
        </nav>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </div>
    </main>
  ),
  // The `head` property can be used to specify metadata for the route, such as the page title and meta tags.
  head: () => {
    return {
      meta: [{title: "Code Router"}, {name: "description", content: "Code Router is a code-based routing solution for React applications."}],
    };
  },
  //headers can be specified for this route, similar to the `head` property, to define HTTP headers for the route's response if needed.
  headers: () => {
    return {
      "Cache-Control": "max-age=60",
      "X-Code-Router-Header": "coder-router-books",
    };
  },
});

export const indexRoute = createRoute({
  // Implementation for creating the index route
  getParentRoute: () => rootRoute,

  // the full URL for this route will be "/code-router/". This serves as the home page for the code router.
  path: "/",
  component: () => (
    <section>
      <header className="mb-6 border-b border-slate-200 pb-5">
        <p className="text-sm font-medium text-slate-500">Code-based routing</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Code Router Home</h1>
      </header>

      <Link to="/books" className="inline-flex h-10 items-center rounded-md bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700">
        Browse books
      </Link>
    </section>
  ),
  // The `id` is a unique identifier for this route, used internally by the router.
  // path & id together cannot be use
  //   id: "code-router-books",
  // The `gcTime` specifies the time in milliseconds after which the route can be garbage collected if not used. What does it mean garbage collected? It means that the route and its associated resources can be removed from memory to free up space if it is not being used.
  gcTime: 0,
  // The `onCatch` function is called when an error occurs while rendering this route. It allows you to handle errors gracefully.
  onCatch: (error) => {
    // how to handle the error can be implemented here, for example, logging it or showing a user-friendly message. implement them
    console.error("Route caught an error:", error);
    alert("An error occurred while rendering this route. Please try again.");
  },
  onEnter: ({staticData}) => {
    // This function is called when the route is entered.
    // You can perform actions such as logging or initializing data here.
    console.log("Entering the route", staticData);
  },
  // The `preload` option specifies whether the route's resources should be preloaded.
  // what resources here ?
  // The resources that can be preloaded include the component for this route, any data fetching required for the route, and any other assets needed to render the route efficiently.
  // default is false, meaning the route's resources will not be preloaded unless explicitly set to true.
  preload: true,
  staticData: {
    // Any static data required for this route can be defined here.
    // This data will be available immediately when the route is rendered.
    exampleData: "This is some static data for the route.",
  },
  // shouldReload specifies whether the route should be reloaded when navigating to it.
  // It can be a boolean or a function that returns a boolean based on the current route state.
  shouldReload: false,
  // wrapInSuspense specifies whether the route's component should be wrapped in a React Suspense boundary.
  // This can be useful for handling asynchronous loading of the component or its data.
  wrapInSuspense: true,
});

export const codeRouterBooksIndex = createRoute({
  getParentRoute: () => rootRoute,
  path: "books",
  component: () => (
    <section>
      <header className="mb-6 flex items-end justify-between border-b border-slate-200 pb-5">
        <div>
          <p className="text-sm font-medium text-slate-500">Code Router</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Books Index</h1>
        </div>
        <Link to="/books/new" className="h-10 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
          New book
        </Link>
      </header>
      <Outlet />
    </section>
  ),
});

// what is createRoute? It's a function from @tanstack/react-router that creates a route with the specified path, parent route, and component.
// The `getParentRoute` function specifies the parent route for this route.
// The `path` is the URL path segment for this route.
// The `component` is the React component to render when this route is active.
export const codeRouterBooksNew = createRoute({
  getParentRoute: () => codeRouterBooksIndex,
  path: "new",
  component: () => (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-950">New Book</h2>
      <p className="mt-2 text-sm text-slate-500">Create a book from the code-based route.</p>
    </div>
  ),
});

// what is routeTree? It's the hierarchical structure of all routes in the code router, starting from the root route and including all nested routes.
export const routeTree = rootRoute.addChildren([indexRoute, codeRouterBooksIndex.addChildren([codeRouterBooksNew])]);

// what is createRouter? It's a function from @tanstack/react-router that creates a router instance with the specified route tree, base path, and context.
// The `routeTree` is the hierarchical structure of all routes in the router.
// The `basepath` is the base URL path for all routes in this router.
// The `context` provides additional information, such as authentication and query client, to the router and its routes.
export const codeRouter = createRouter({
  routeTree,
  // The base path for the code router is set to "/code-router"
  basepath: "/code-router",
  context: {
    auth: undefined!, // or provide the actual auth context if available
    queryClient: queryClient, // or provide the actual query client if available
  },
});
