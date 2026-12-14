import {Outlet, Link, createRootRouteWithContext} from "@tanstack/react-router";
import {TanStackRouterDevtools} from "@tanstack/react-router-devtools";
import {Header} from "../../components/layout/header";
import {Footer} from "../../components/layout/footer";
import React from "react";
import type {RouterContext} from "../../config/router-config";

/**
 * Root route for the application.
 *
 * This route wraps every page in the TanStack Router hierarchy. It provides the
 * shared application layout and renders the currently matched child route with
 * `<Outlet />`. Its component is the file-based router's root component.
 *
 */
// createRootRoute is used to define the root route of the application, which wraps all other routes and provides the shared layout.
export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => (
    <React.Fragment>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Header />
        <main className="mx-auto min-h-[calc(100vh-100px)] max-w-7xl px-4 py-6">
          <Outlet />
        </main>
        <Footer />

        {/* // TanStackRouterDevtools provides a visual interface for inspecting the router state and debugging route changes. It is useful during development to understand how the router is handling navigation and route matching. */}
        <TanStackRouterDevtools />
      </div>
    </React.Fragment>
    // <React.Fragment>
    //   {/* // we can render shell of the application here, like a header or sidebar, that remains consistent across all child routes */}
    //   <div>Hello "__root"!</div>
    //   {/* what does outlet do? It renders the currently matched child route within the root layout.
    //     This allows the root layout to remain consistent while different child routes are displayed.
    //     In other words, `<Outlet />` acts as a placeholder for the child routes to be rendered. */}
    //   <Outlet />
    // </React.Fragment>
  ),
  // what we can do here is define lifecycle hooks like beforeLoad, which runs before the route is loaded
  //   beforeLoad: async () => {
  //     // Perform any asynchronous operations or checks before the route is loaded
  //     console.log("Before loading the root route");
  //   },
  // errorComponent is used to define a component that will be rendered if an error occurs while loading this route
  errorComponent: ({error}) => (
    <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-semibold text-slate-900">Something went wrong</h1>
      <p className="mt-2 text-sm text-slate-500">{error instanceof Error ? error.message : String(error)}</p>
    </div>
  ),
  // notFoundComponent is used to define a component that will be rendered if the route is not found (404).
  notFoundComponent: () => {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
        <p className="text-7xl font-bold text-slate-200">404</p>
        <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">This route doesn't exist or has moved.</p>
        <Link to="/" className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm text-white">
          Go home
        </Link>
      </div>
    );
  },
  // is it only runs for root route? Yes, the loader defined here will only run for the root route and not for its child routes.
  //   loader: async () => {
  //     // Perform any asynchronous operations or data fetching for the root route
  //     console.log("Loading the root route");
  //   },

  // shellComponent is used to define a consistent layout for the application, such as a header or sidebar, that wraps around the main content.
  // why we are using outlet here? The `<Outlet />` inside the shellComponent ensures that the child routes are rendered within the consistent layout defined by the shell. This allows the header, sidebar, or other layout elements to remain visible while the main content changes based on the current route.
  // Generally, you would use the shellComponent for consistent layout elements like headers, sidebars, or footers that should be present across multiple routes.
  // The main component's `<Outlet />` is still useful for rendering child routes within the root layout, but the shellComponent provides a more structured way to manage the overall layout of the application.
  //   shellComponent: () => {
  //     // Define the shell layout for the application, such as a header or sidebar
  //     return (
  //       <div className="min-h-screen bg-slate-50 text-slate-900">
  //         <Header />
  //         <main className="mx-auto min-h-[calc(100vh-100px)] max-w-7xl px-4 py-6">
  //           <Outlet />
  //         </main>
  //         <Footer />

  //         {/* // TanStackRouterDevtools provides a visual interface for inspecting the router state and debugging route changes. It is useful during development to understand how the router is handling navigation and route matching. */}
  //         <TanStackRouterDevtools />
  //       </div>
  //     );
  //   },
});
