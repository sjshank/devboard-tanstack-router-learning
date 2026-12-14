import {createRouter} from "@tanstack/react-router";
import {routeTree} from "../routeTree.gen";
import type {AuthState} from "../auth/auth-context";
import type {QueryClient} from "@tanstack/react-query";
import {queryClient} from "./query-client";

export type RouterContext = {
  auth: AuthState;
  queryClient: QueryClient;
};

// what we are doing here is creating a router instance with the route tree configuration
// this router will be used by the application to handle routing based on the defined routes
export const appRouter = createRouter({
  routeTree, // The tree of routes for the router
  //defaultPreload: "intent", // Preload routes on user intent (e.g., hover)
  scrollRestoration: true, // Enable scroll restoration for route changes.
  caseSensitive: true, // Make route matching case-sensitive
  defaultStaleTime: 1000, //  What does this mean is that after 1000ms, the route's data will be considered outdated and may trigger a refetch if needed.
  defaultPendingComponent: () => {
    return (
      <div className="flex min-h-50 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-8">
        <div className="flex items-center gap-3 text-slate-600">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" aria-hidden="true" />
          <span className="text-sm font-medium">Loading...</span>
        </div>
      </div>
    );
  },
  defaultPendingMs: 300, // Minimum time in milliseconds to show the pending state before showing the next route
  // why context is needed: The context provides a way to pass down global state (like authentication) to all routes without prop drilling.
  context: {
    auth: undefined!,
    queryClient,
  },
  // what defaultPreloadStaleTime means: It specifies the duration (in milliseconds) for which preloaded route data is considered fresh before it becomes stale.
  defaultPreloadStaleTime: 0, // since we have integrated the query client, should decide whether preloaded data is still fresh.
  basepath: "/file-router", // The base path for the application router
});
