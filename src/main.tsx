import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./index.css";
import {AuthProvider} from "./auth/auth-context.tsx";
import {App} from "./App";
import {appRouter} from "./config/router-config.tsx";
import {QueryClientProvider} from "@tanstack/react-query";
import {queryClient} from "./config/query-client.ts";
import {CodeRouterApp} from "./CodeRouterApp.tsx";
import {RouterSelection} from "./RouterSelection";
import {codeRouter} from "./code-router";

// Registers the router type globally so Link, useNavigate and similar are fully typed.
declare module "@tanstack/react-router" {
  interface Register {
    // The `router` property specifies the type of router being used, which can be either the appRouter or the codeRouter.
    // This allows TypeScript to understand which router is being used and provide proper type checking and autocompletion for router-related functions and components.
    router: typeof appRouter | typeof codeRouter;
  }
}

const pathname = window.location.pathname;
const showRouterSelection = pathname === "/";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* why we are not using an App component here and directly using the RouterProvider?
        The reason is that with Tanstack Router, the RouterProvider itself can act as the root component
        for handling all the routing logic. This allows us to define our routes and route tree separately
        and have the RouterProvider manage the navigation and rendering of the appropriate components
        based on the current route. Using an App component is not necessary unless we want to wrap
        additional global layout or context providers around the RouterProvider.
      */}
    <AuthProvider>
      <QueryClientProvider client={queryClient}>{pathname.startsWith("/code-router") ? <CodeRouterApp /> : showRouterSelection ? <RouterSelection /> : <App />}</QueryClientProvider>
    </AuthProvider>
  </StrictMode>,
);
